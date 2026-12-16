import * as THREE from 'three';
import { SoundEngine } from './audio.js';
import {
  createHighwayBillboard,
  createHighwayOverpass,
  createObstacle,
  createPlayerCar,
  createPoliceCar,
  createRealisticBuilding,
  createRealisticPalmTree,
  createStreetLamp
} from './models.js';
import {
  createBuildingFacadeTextures,
  createConcreteTexture,
  createRealisticSkyTexture,
  createRoadPBRMaps,
  createSidewalkTexture,
  createSignTexture,
  createUrbanGroundTexture
} from './textures.js';

const LANES = [-4.65, -1.55, 1.55, 4.65];
const ROAD_HALF_WIDTH = 6.10;
const OBSTACLE_TYPES = ['cone', 'trash', 'low_stoplight', 'barricade', 'barrel'];
const OBSTACLE_WEIGHTS = [0.26, 0.24, 0.27, 0.13, 0.10];

function pickWeightedObstacleType() {
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < OBSTACLE_TYPES.length; i++) {
    acc += OBSTACLE_WEIGHTS[i];
    if (r <= acc) return OBSTACLE_TYPES[i];
  }
  return 'cone';
}

export class HighwayGame {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks;

    this.sound = new SoundEngine();
    this.state = 'title'; // 'title' | 'playing' | 'busting' | 'gameover'

    // Input state
    this.keys = {
      left: false,
      right: false,
      up: false,
      down: false,
      nitro: false
    };

    // Core simulation metrics
    this.baseSpeed = 35;
    this.speed = 35;
    this.distance = 0;
    this.score = 0;
    this.bestScore = 0;
    try {
      this.bestScore = Number(localStorage.getItem('highway_pursuit_best') || 0);
    } catch {
      this.bestScore = 0;
    }
    this.combo = 1;
    this.comboTimer = 0;
    this.nearMissCount = 0;
    this.topSpeedMph = 0;

    this.nitro = 100;
    this.nitroActive = false;

    // Player kinematics & suspension dynamics
    this.playerX = LANES[1];
    this.playerVX = 0;
    this.playerRoll = 0;
    this.playerPitch = 0;
    this.playerYaw = 0;
    this.playerSpinVel = 0;

    // Police pursuit state (copDistance in meters: 0 = busted, 30 = max lead)
    this.copDistance = 16;
    this.sirenClock = 0;

    // Crash / Busted sequence
    this.bustTimer = 0;
    this.bustedReason = '';
    this.shakeIntensity = 0;

    // Entity collections
    this.obstacles = [];
    this.scenery = [];
    this.particles = [];
    this.smokeTimer = 0;
    this.spawnCooldown = 1.1;

    this._initRenderer();
    this._initScene();
    this._initWorld();
    this._initVehicles();

    this.clock = new THREE.Clock();
    this._boundResize = () => this._onResize();
    window.addEventListener('resize', this._boundResize);

    this._loop = () => {
      this._animId = requestAnimationFrame(this._loop);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this._update(dt);
      this._render();
    };
    this._loop();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
  }

  _initScene() {
    this.scene = new THREE.Scene();

    // Realistic Golden-Hour / Dusk Equirectangular Sky + PMREM Environment Reflections
    const skyTex = createRealisticSkyTexture();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(skyTex);
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 1.35;
    pmrem.dispose();

    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(290, 32, 24),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    skyDome.rotation.y = Math.PI / 2;
    this.scene.add(skyDome);

    // Atmospheric urban dusk haze
    this.scene.fog = new THREE.FogExp2(0x3a3242, 0.0062);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 380);
    this.camera.position.set(0, 4.55, 13.0);

    // Physically balanced dusk city lighting
    const hemiLight = new THREE.HemisphereLight(0x9ab8e8, 0x3b2c2a, 1.08);
    this.scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffb574, 2.35);
    sunLight.position.set(-14, 20, -85);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 160;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 24;
    sunLight.shadow.camera.bottom = -24;
    sunLight.shadow.bias = -0.0006;
    this.scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7ca2d6, 0.72);
    rimLight.position.set(16, 14, 34);
    this.scene.add(rimLight);
  }

  _initWorld() {
    // --- Dense Urban Paved City Blocks Ground (NO open grass/dirt plains!) ---
    this.urbanGroundTex = createUrbanGroundTexture();
    const urbanGroundMat = new THREE.MeshStandardMaterial({
      map: this.urbanGroundTex,
      roughness: 0.88,
      metalness: 0.08
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(460, 460), urbanGroundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.05, -125);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // --- Concrete Urban Sidewalks immediately outside the highway barriers ---
    this.sidewalkTex = createSidewalkTexture();
    const sidewalkMat = new THREE.MeshStandardMaterial({
      map: this.sidewalkTex,
      roughness: 0.84,
      metalness: 0.06
    });
    for (const side of [-1, 1]) {
      const sidewalk = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 360), sidewalkMat);
      sidewalk.rotation.x = -Math.PI / 2;
      sidewalk.position.set(side * 10.6, 0.04, -125);
      sidewalk.receiveShadow = true;
      this.scene.add(sidewalk);
    }

    // --- Hyper-Realistic PBR 4-Lane Weathered Asphalt Highway ---
    this.roadMaps = createRoadPBRMaps();
    const roadMat = new THREE.MeshStandardMaterial({
      map: this.roadMaps.map,
      bumpMap: this.roadMaps.bumpMap,
      bumpScale: 0.08,
      roughnessMap: this.roadMaps.roughnessMap,
      roughness: 0.92,
      metalness: 0.14
    });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(14.8, 360), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -125);
    road.receiveShadow = true;
    this.scene.add(road);

    // --- Concrete Highway Jersey Barriers along both shoulders ---
    const concreteTex = createConcreteTexture();
    const concreteMat = new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.88,
      metalness: 0.05
    });

    const jerseyShape = new THREE.Shape();
    jerseyShape.moveTo(-0.34, 0);
    jerseyShape.lineTo(0.34, 0);
    jerseyShape.lineTo(0.24, 0.34);
    jerseyShape.lineTo(0.14, 0.94);
    jerseyShape.lineTo(-0.14, 0.94);
    jerseyShape.lineTo(-0.24, 0.34);
    jerseyShape.closePath();

    const jerseyGeo = new THREE.ExtrudeGeometry(jerseyShape, {
      depth: 360,
      bevelEnabled: false
    });
    jerseyGeo.translate(0, 0, -305);

    for (const side of [-1, 1]) {
      const barrier = new THREE.Mesh(jerseyGeo, concreteMat);
      barrier.position.set(side * 7.72, 0, 0);
      barrier.receiveShadow = true;
      barrier.castShadow = true;
      this.scene.add(barrier);
    }

    const facadeTexs = createBuildingFacadeTextures();
    const reflectorMat = new THREE.MeshBasicMaterial({ color: 0xffc83d });
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x4b4f58, roughness: 0.88 });

    // --- Massive Continuous Downtown Horizon Skyline Wall (100% City Horizon, NO plains!) ---
    for (let i = 0; i < 28; i++) {
      const sx = -210 + i * 15.5 + (Math.random() - 0.5) * 4;
      // Leave the narrow highway corridor visually opening into a grand downtown skyscraper canyon
      const isCenterCorridor = Math.abs(sx) < 12;
      const sz = isCenterCorridor ? -258 - Math.random() * 14 : -224 - Math.random() * 34;
      const texIdx = Math.floor(Math.random() * facadeTexs.length);
      const isGlass = texIdx < 2;
      const w = 13 + Math.random() * 9;
      const h = 36 + Math.random() * 54;
      const d = 14 + Math.random() * 10;

      const skylineTower = createRealisticBuilding(facadeTexs[texIdx], isGlass, w, h, d);
      skylineTower.position.set(sx, -0.05, sz);
      this.scene.add(skylineTower);
    }

    // --- Dense 3-Layer Metropolitan City Corridor on BOTH Sides of the Expressway ---
    const signTexts = [
      ['CAUTION', 'LOW STOPLIGHTS AHEAD', '#b36b00'],
      ['DOWNTOWN EXPWY', 'HIGHWAY PATROL ENFORCED', '#0c5231'],
      ['EXIT 42', 'FINANCIAL DISTRICT', '#0c5231']
    ];

    let billboardIdx = 0;
    for (let z = 30; z >= -230; z -= 18) {
      for (const side of [-1, 1]) {
        // Gooseneck highway streetlamp casting warm pools onto the asphalt
        const lamp = createStreetLamp(side);
        lamp.position.set(side * 8.45, 0, z);
        this.scene.add(lamp);
        this.scenery.push(lamp);

        // Reflective yellow Jersey barrier tabs
        const reflector = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.14), reflectorMat);
        reflector.position.set(side * 7.56, 0.82, z);
        this.scene.add(reflector);
        this.scenery.push(reflector);

        // Occasional urban palm tree in a concrete sidewalk planter box
        if (Math.abs(z) % 36 === 18) {
          const planterGroup = new THREE.Group();
          const planter = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.55, 1.8), planterMat);
          planter.position.y = 0.28;
          planterGroup.add(planter);
          const palm = createRealisticPalmTree(9.5 + Math.random() * 3.0);
          palm.position.y = 0.45;
          planterGroup.add(palm);
          planterGroup.position.set(side * 10.9, 0, z + 5);
          this.scene.add(planterGroup);
          this.scenery.push(planterGroup);
        }

        // LAYER 1 (Front Streetwall — wall-to-wall buildings directly along the avenue!)
        const t1 = Math.floor(Math.random() * facadeTexs.length);
        const g1 = t1 < 2;
        const w1 = 10.5 + Math.random() * 4.5;
        const h1 = g1 ? 18 + Math.random() * 24 : 12 + Math.random() * 14;
        const d1 = 13.5 + Math.random() * 3.5; // packed tightly along Z (spacing = 18 -> narrow city cross-alleys!)
        const bldg1 = createRealisticBuilding(facadeTexs[t1], g1, w1, h1, d1);
        bldg1.position.set(side * (13.4 + w1 * 0.5), -0.04, z);
        this.scene.add(bldg1);
        this.scenery.push(bldg1);

        // LAYER 2 (Second City Block — towering skyscrapers directly behind Row 1!)
        const t2 = Math.floor(Math.random() * facadeTexs.length);
        const g2 = t2 < 2;
        const w2 = 12 + Math.random() * 7;
        const h2 = 28 + Math.random() * 34;
        const d2 = 14 + Math.random() * 4;
        const bldg2 = createRealisticBuilding(facadeTexs[t2], g2, w2, h2, d2);
        bldg2.position.set(side * (29 + w2 * 0.5 + Math.random() * 4), -0.05, z + (Math.random() - 0.5) * 4);
        this.scene.add(bldg2);
        this.scenery.push(bldg2);

        // LAYER 3 (Deep Skyline Towers — eliminates any hint of empty plains in periphery!)
        if (Math.abs(z) % 36 === 0) {
          const t3 = Math.floor(Math.random() * 2); // reflective glass supertalls
          const w3 = 16 + Math.random() * 10;
          const h3 = 44 + Math.random() * 42;
          const d3 = 20 + Math.random() * 8;
          const bldg3 = createRealisticBuilding(facadeTexs[t3], true, w3, h3, d3);
          bldg3.position.set(side * (50 + w3 * 0.5 + Math.random() * 8), -0.05, z);
          this.scene.add(bldg3);
          this.scenery.push(bldg3);
        }
      }

      // Illuminated Highway Billboards overlooking the urban expressway
      if (Math.abs(z) % 54 === 12) {
        const bSide = billboardIdx % 2 === 0 ? 1 : -1;
        const billboard = createHighwayBillboard(billboardIdx, bSide);
        billboard.position.set(bSide * 12.2, 0, z);
        this.scene.add(billboard);
        this.scenery.push(billboard);
        billboardIdx++;
      }

      // Towering Concrete & Steel Urban Highway Overpass Bridges
      if (z === -60 || z === -186) {
        const overpass = createHighwayOverpass(concreteMat);
        overpass.position.set(0, 0, z);
        this.scene.add(overpass);
        this.scenery.push(overpass);
      } else if (Math.abs(z) % 72 === 12) {
        const [l1, l2, bg] = signTexts[Math.floor(Math.random() * signTexts.length)];
        const gantry = this._createOverheadHighwaySign(l1, l2, bg);
        gantry.position.set(0, 0, z);
        this.scene.add(gantry);
        this.scenery.push(gantry);
      }
    }
  }

  _createOverheadHighwaySign(line1, line2, bgColor) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x5d6778, roughness: 0.38, metalness: 0.78 });

    for (const sx of [-8.4, 8.4]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 7.8, 10), steelMat);
      pillar.position.set(sx, 3.9, 0);
      group.add(pillar);
    }

    const trussTop = new THREE.Mesh(new THREE.BoxGeometry(17.4, 0.24, 0.24), steelMat);
    trussTop.position.set(0, 7.55, 0);
    group.add(trussTop);

    const trussBot = new THREE.Mesh(new THREE.BoxGeometry(17.4, 0.24, 0.24), steelMat);
    trussBot.position.set(0, 6.75, 0);
    group.add(trussBot);

    const signTex = createSignTexture(line1, line2, bgColor);
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 2.35, 0.18),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35, metalness: 0.12 })
    );
    signBoard.position.set(0, 7.1, 0.24);
    group.add(signBoard);

    return group;
  }

  _initVehicles() {
    this.playerCar = createPlayerCar();
    this.playerCar.position.set(this.playerX, 0, 0);
    this.scene.add(this.playerCar);

    this.copLead = createPoliceCar(true);
    this.copLead.position.set(this.playerX - 1.3, 0, 6.2);
    this.scene.add(this.copLead);

    this.copWing = createPoliceCar(false);
    this.copWing.position.set(this.playerX + 2.4, 0, 8.6);
    this.scene.add(this.copWing);
  }

  setInput(action, pressed) {
    if (action in this.keys) {
      this.keys[action] = pressed;
    }
  }

  toggleSound() {
    this.sound.init();
    const next = !this.sound.enabled;
    this.sound.setEnabled(next);
    return next;
  }

  startGame() {
    this.sound.init();

    for (const obs of this.obstacles) {
      this.scene.remove(obs);
    }
    this.obstacles = [];

    for (const p of this.particles) {
      this.scene.remove(p.mesh);
    }
    this.particles = [];

    this.state = 'playing';
    this.baseSpeed = 35;
    this.speed = 35;
    this.distance = 0;
    this.score = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.nearMissCount = 0;
    this.topSpeedMph = 0;
    this.nitro = 100;
    this.nitroActive = false;

    this.playerX = LANES[1];
    this.playerVX = 0;
    this.playerRoll = 0;
    this.playerPitch = 0;
    this.playerYaw = 0;
    this.playerSpinVel = 0;
    this.playerCar.position.set(this.playerX, 0, 0);
    this.playerCar.rotation.set(0, 0, 0);

    this.copDistance = 17;
    this.copLead.position.set(this.playerX - 1.4, 0, 6.2);
    this.copLead.rotation.set(0, 0, 0);
    this.copWing.position.set(this.playerX + 2.4, 0, 8.8);
    this.copWing.rotation.set(0, 0, 0);

    this.bustTimer = 0;
    this.bustedReason = '';
    this.shakeIntensity = 0;
    this.spawnCooldown = 0.7;

    this._spawnObstacleWave(-86, 1, 'cone');
    this._spawnObstacleWave(-126, 1, 'low_stoplight');
    this._spawnObstacleWave(-164, 1, 'trash');

    if (this.callbacks.onStateChange) {
      this.callbacks.onStateChange('playing');
    }
  }

  _spawnObstacleWave(zPos = -172, forcedCount = null, forcedType = null) {
    const difficulty = Math.min(1, this.distance / 2600);
    let count = forcedCount;
    if (count === null) {
      const r = Math.random();
      if (difficulty < 0.25) {
        count = r < 0.65 ? 1 : 2;
      } else if (difficulty < 0.65) {
        count = r < 0.30 ? 1 : r < 0.84 ? 2 : 3;
      } else {
        count = r < 0.18 ? 1 : r < 0.65 ? 2 : 3;
      }
    }

    const laneIndices = [0, 1, 2, 3];
    for (let i = laneIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [laneIndices[i], laneIndices[j]] = [laneIndices[j], laneIndices[i]];
    }

    const chosen = laneIndices.slice(0, Math.min(count, 3));
    for (let i = 0; i < chosen.length; i++) {
      const laneIdx = chosen[i];
      const type = forcedType && i === 0 ? forcedType : pickWeightedObstacleType();
      const obs = createObstacle(type);
      const zJitter = i === 0 ? 0 : (Math.random() - 0.5) * 3.5;
      obs.position.set(LANES[laneIdx], 0, zPos + zJitter);
      this.scene.add(obs);
      this.obstacles.push(obs);
    }
  }

  _spawnSparks(x, y, z, count = 42) {
    const colors = [0xffc43d, 0xff5a00, 0xffffff, 0xff2a4b];
    const geo = new THREE.BoxGeometry(0.11, 0.11, 0.24);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x + (Math.random() - 0.5) * 1.2, y + Math.random() * 0.6, z + (Math.random() - 0.5) * 0.8);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        kind: 'spark',
        vx: (Math.random() - 0.5) * 19,
        vy: 4 + Math.random() * 11,
        vz: (Math.random() - 0.5) * 14 + 6,
        life: 0.65 + Math.random() * 0.65
      });
    }
  }

  _spawnTireSmoke(x, z) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xcfd6e4,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 7, 7), mat);
    mesh.position.set(x, 0.16, z);
    this.scene.add(mesh);
    this.particles.push({
      mesh,
      kind: 'smoke',
      vx: (Math.random() - 0.5) * 1.6,
      vy: 0.7 + Math.random() * 0.6,
      vz: this.speed * 0.32,
      life: 0.42
    });
  }

  _triggerBust(reason, hitObstacle = null) {
    if (this.state !== 'playing') return;
    this.state = 'busting';
    this.bustTimer = 0;
    this.bustedReason = reason;
    this.shakeIntensity = 0.85;
    this.nitroActive = false;
    this.playerSpinVel = (Math.random() > 0.5 ? 1 : -1) * 4.2;

    this.sound.playCrashAndBusted();
    this._spawnSparks(this.playerX, 0.8, -1.2, 48);

    if (hitObstacle) {
      hitObstacle.userData.hit = true;
      hitObstacle.userData.vx = (hitObstacle.position.x >= this.playerX ? 1 : -1) * (8 + Math.random() * 7);
      hitObstacle.userData.vy = 9 + Math.random() * 5;
      hitObstacle.userData.vz = -18 - Math.random() * 10;
      hitObstacle.userData.rx = (Math.random() - 0.5) * 14;
      hitObstacle.userData.ry = (Math.random() - 0.5) * 14;
      hitObstacle.userData.rz = (Math.random() - 0.5) * 14;
    }

    if (this.callbacks.onCallout) {
      this.callbacks.onCallout('CRASH! COPS CLOSING IN!', 'danger');
    }
  }

  _update(dt) {
    this.sirenClock += dt;
    this._updatePoliceLights();

    if (this.state === 'title') {
      this._updateTitlePreview(dt);
      return;
    }

    if (this.state === 'playing') {
      this._updatePlaying(dt);
    } else if (this.state === 'busting') {
      this._updateBusting(dt);
    } else if (this.state === 'gameover') {
      this._updateGameOver(dt);
    }

    this._updateParticles(dt);
    this._updateCamera(dt);
  }

  _updateTitlePreview(dt) {
    const cruiseSpeed = 24;
    this._scrollWorld(cruiseSpeed, dt);
    this._spinWheels(this.playerCar, cruiseSpeed, dt);
    this._spinWheels(this.copLead, cruiseSpeed, dt);
    this._spinWheels(this.copWing, cruiseSpeed, dt);

    this.playerX = Math.sin(this.sirenClock * 0.55) * 2.5;
    this.playerCar.position.set(this.playerX, 0, 0);
    this.playerCar.rotation.set(0, Math.cos(this.sirenClock * 0.55) * -0.05, Math.cos(this.sirenClock * 0.55) * -0.035);

    this.copLead.position.set(this.playerX - 1.5, 0, 6.0);
    this.copWing.position.set(this.playerX + 2.3, 0, 8.2);

    const angle = Math.sin(this.sirenClock * 0.30) * 0.24;
    this.camera.position.set(this.playerX * 0.4 + Math.sin(angle) * 4.2, 4.1, 12.6);
    this.camera.lookAt(this.playerX * 0.5, 1.0, -12);

    this.sound.update(dt, { active: false, speedRatio: 0, copCloseness: 0, steerIntensity: 0, nitroActive: false, busted: false });
  }

  _updatePlaying(dt) {
    const progression = Math.min(1, this.distance / 3200);
    this.baseSpeed = 35 + progression * 29;

    const wantsNitro = this.keys.nitro && this.nitro > 4;
    this.nitroActive = wantsNitro;

    let targetSpeed = this.baseSpeed;
    if (this.nitroActive) {
      targetSpeed *= 1.38;
      this.nitro = Math.max(0, this.nitro - 36 * dt);
    } else {
      this.nitro = Math.min(100, this.nitro + 8.5 * dt);
      if (this.keys.up) targetSpeed += 6.5;
      if (this.keys.down) targetSpeed = Math.max(16, targetSpeed - 18);
    }

    this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 5.5);

    // Brake lights & nitro flames
    this.playerCar.userData.tailMat.emissiveIntensity = this.keys.down ? 8.5 : 3.4;
    for (const flame of this.playerCar.userData.nitroFlames) {
      flame.visible = this.nitroActive;
      if (this.nitroActive) {
        flame.scale.set(1, 1, 0.8 + Math.random() * 0.55);
      }
    }

    // Steering & lateral physics
    const steerInput = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
    const maxLatSpeed = 14.5 + progression * 3.5;
    const targetVX = steerInput * maxLatSpeed;
    const accel = steerInput !== 0 ? 15.0 : 12.0;
    this.playerVX += (targetVX - this.playerVX) * Math.min(1, dt * accel);
    this.playerX += this.playerVX * dt;

    let scrapingRail = false;
    if (this.playerX < -ROAD_HALF_WIDTH) {
      this.playerX = -ROAD_HALF_WIDTH;
      this.playerVX = Math.max(0, this.playerVX);
      scrapingRail = true;
    } else if (this.playerX > ROAD_HALF_WIDTH) {
      this.playerX = ROAD_HALF_WIDTH;
      this.playerVX = Math.min(0, this.playerVX);
      scrapingRail = true;
    }
    if (scrapingRail) {
      this.speed = Math.max(20, this.speed - 22 * dt);
      this.copDistance = Math.max(1.5, this.copDistance - 6 * dt);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.14);
      if (Math.random() < 0.35) {
        this._spawnSparks(this.playerX < 0 ? -7.2 : 7.2, 0.55, 0.2, 3);
      }
    }

    // Realistic body roll, yaw, braking nose-dive & nitro squat pitch
    const steerRatio = this.playerVX / maxLatSpeed;
    this.playerRoll += (-steerRatio * 0.07 - this.playerRoll) * Math.min(1, dt * 10);
    this.playerYaw += (-steerRatio * 0.10 - this.playerYaw) * Math.min(1, dt * 10);
    const targetPitch = this.nitroActive ? 0.028 : this.keys.down ? -0.032 : 0;
    this.playerPitch += (targetPitch - this.playerPitch) * Math.min(1, dt * 7);

    const suspBounce = Math.sin(this.sirenClock * 36) * 0.008 * (this.speed / 45);
    this.playerCar.position.set(this.playerX, suspBounce, 0);
    this.playerCar.rotation.set(this.playerPitch, this.playerYaw, this.playerRoll);

    // Emit rear tire smoke on sharp swerves or heavy braking
    this.smokeTimer -= dt;
    if ((Math.abs(steerRatio) > 0.72 || this.keys.down) && this.smokeTimer <= 0) {
      this._spawnTireSmoke(this.playerX - 0.85, 1.45);
      this._spawnTireSmoke(this.playerX + 0.85, 1.45);
      this.smokeTimer = 0.045;
    }

    this._spinWheels(this.playerCar, this.speed, dt);
    this._scrollWorld(this.speed, dt);

    const distDelta = this.speed * dt;
    this.distance += distDelta;
    this.score += distDelta * 2.2 * this.combo * (this.nitroActive ? 1.5 : 1);
    const mph = Math.round(this.speed * 2.24);
    if (mph > this.topSpeedMph) this.topSpeedMph = mph;

    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 1;
    }

    // Police chase pressure
    if (this.nitroActive) {
      this.copDistance = Math.min(28, this.copDistance + 6.5 * dt);
    } else if (this.keys.down) {
      this.copDistance = Math.max(0, this.copDistance - 11.0 * dt);
    } else {
      const desiredCopDist = Math.max(6.5, 16 - progression * 5.5);
      this.copDistance += (desiredCopDist - this.copDistance) * dt * 0.45;
    }

    if (this.copDistance <= 0.25) {
      this._triggerBust('You slowed down too much and the cops boxed you in!');
      return;
    }

    this._updatePursuingCops(dt);

    // Obstacle Spawning, Collision & Near-Miss
    this.spawnCooldown -= dt;
    if (this.spawnCooldown <= 0) {
      this._spawnObstacleWave(-172);
      const spacingUnits = Math.max(30, 44 - progression * 11);
      this.spawnCooldown = spacingUnits / Math.max(this.speed, 26);
    }

    const playerHalfW = 0.88;
    const playerHalfD = 1.98;

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.position.z += this.speed * dt;

      for (const fp of obs.userData.flashParts) {
        const pulse = fp.kind === 'red'
          ? 0.55 + 0.45 * Math.sin(this.sirenClock * 11 + i)
          : 0.5 + 0.5 * Math.sin(this.sirenClock * 8 + i);
        fp.mat.emissiveIntensity = 1.8 + pulse * 4.8;
        fp.sprite.material.opacity = 0.35 + pulse * 0.65;
      }

      const dx = Math.abs(obs.position.x - this.playerX);
      const dz = Math.abs(obs.position.z);
      const hitW = playerHalfW + obs.userData.halfWidth;
      const hitD = playerHalfD + obs.userData.halfDepth;

      if (dx < hitW && dz < hitD) {
        this._triggerBust(`You hit ${obs.userData.label} and the cops caught you!`, obs);
        return;
      }

      if (!obs.userData.nearMissed && obs.position.z > 2.4 && obs.position.z < 9.0) {
        if (dx < hitW + 1.15) {
          obs.userData.nearMissed = true;
          this.nearMissCount += 1;
          this.combo = Math.min(8, this.combo + 1);
          this.comboTimer = 4.5;
          this.nitro = Math.min(100, this.nitro + 22);
          const bonus = 250 * this.combo;
          this.score += bonus;
          this.sound.playNearMiss(this.combo);
          if (this.callbacks.onCallout) {
            this.callbacks.onCallout(`NEAR MISS! +${bonus} (x${this.combo})`, 'nearmiss');
          }
        }
      }

      if (obs.position.z > 26) {
        this.scene.remove(obs);
        this.obstacles.splice(i, 1);
      }
    }

    const copCloseness = THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1);
    this.sound.update(dt, {
      active: true,
      speedRatio: THREE.MathUtils.clamp((this.speed - 20) / 65, 0, 1),
      copCloseness,
      steerIntensity: Math.abs(steerRatio),
      nitroActive: this.nitroActive,
      busted: false
    });

    this._emitHudUpdate(mph, copCloseness);
  }

  _updatePursuingCops(dt) {
    const t = THREE.MathUtils.clamp(this.copDistance / 28, 0, 1);
    const leadTargetZ = 4.6 + t * 3.8;
    const wingTargetZ = 6.3 + t * 4.2;

    let leadTargetX = this.playerX + Math.sin(this.sirenClock * 1.4) * 0.9;
    let wingTargetX = this.playerX + (this.playerX > 0 ? -2.8 : 2.8);

    for (const obs of this.obstacles) {
      if (obs.position.z > -4 && obs.position.z < leadTargetZ + 2) {
        if (Math.abs(obs.position.x - leadTargetX) < 2.2) {
          leadTargetX += obs.position.x > leadTargetX ? -2.4 : 2.4;
        }
        if (Math.abs(obs.position.x - wingTargetX) < 2.2) {
          wingTargetX += obs.position.x > wingTargetX ? -2.4 : 2.4;
        }
      }
    }

    leadTargetX = THREE.MathUtils.clamp(leadTargetX, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH);
    wingTargetX = THREE.MathUtils.clamp(wingTargetX, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH);

    const prevLeadX = this.copLead.position.x;
    this.copLead.position.x += (leadTargetX - this.copLead.position.x) * Math.min(1, dt * 4.8);
    this.copLead.position.z += (leadTargetZ - this.copLead.position.z) * Math.min(1, dt * 3.5);
    this.copLead.rotation.y = -(this.copLead.position.x - prevLeadX) * 0.35;

    const prevWingX = this.copWing.position.x;
    this.copWing.position.x += (wingTargetX - this.copWing.position.x) * Math.min(1, dt * 3.8);
    this.copWing.position.z += (wingTargetZ - this.copWing.position.z) * Math.min(1, dt * 3.2);
    this.copWing.rotation.y = -(this.copWing.position.x - prevWingX) * 0.35;

    this._spinWheels(this.copLead, this.speed, dt);
    this._spinWheels(this.copWing, this.speed, dt);
  }

  _updateBusting(dt) {
    this.bustTimer += dt;
    this.speed = Math.max(0, this.speed - 38 * dt);
    this._scrollWorld(this.speed, dt);
    this._spinWheels(this.playerCar, this.speed, dt);

    this.playerYaw += this.playerSpinVel * dt;
    this.playerSpinVel *= Math.max(0, 1 - dt * 2.4);
    this.playerCar.rotation.set(0, this.playerYaw, 0);

    for (const obs of this.obstacles) {
      if (obs.userData.hit) {
        obs.position.x += obs.userData.vx * dt;
        obs.position.y += obs.userData.vy * dt;
        obs.position.z += obs.userData.vz * dt;
        obs.userData.vy -= 26 * dt;
        obs.rotation.x += obs.userData.rx * dt;
        obs.rotation.y += obs.userData.ry * dt;
        obs.rotation.z += obs.userData.rz * dt;
        if (obs.position.y < 0) {
          obs.position.y = 0;
          obs.userData.vy *= -0.35;
        }
      } else {
        obs.position.z += this.speed * dt;
      }
    }

    const leftBoxX = THREE.MathUtils.clamp(this.playerX - 2.55, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH);
    const rightBoxX = THREE.MathUtils.clamp(this.playerX + 2.55, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH);

    this.copLead.position.x += (leftBoxX - this.copLead.position.x) * Math.min(1, dt * 3.8);
    this.copLead.position.z += (1.1 - this.copLead.position.z) * Math.min(1, dt * 3.4);
    this.copLead.rotation.y += (-0.28 - this.copLead.rotation.y) * Math.min(1, dt * 3.5);

    this.copWing.position.x += (rightBoxX - this.copWing.position.x) * Math.min(1, dt * 3.5);
    this.copWing.position.z += (1.8 - this.copWing.position.z) * Math.min(1, dt * 3.1);
    this.copWing.rotation.y += (0.28 - this.copWing.rotation.y) * Math.min(1, dt * 3.5);

    this._spinWheels(this.copLead, this.speed + 8, dt);
    this._spinWheels(this.copWing, this.speed + 8, dt);

    this.copDistance = Math.max(0, this.copDistance - 16 * dt);
    this.shakeIntensity = Math.max(0, this.shakeIntensity - 0.7 * dt);

    this.sound.update(dt, {
      active: true,
      speedRatio: this.speed / 60,
      copCloseness: 1,
      steerIntensity: 0,
      nitroActive: false,
      busted: true
    });

    this._emitHudUpdate(Math.round(this.speed * 2.24), 1);

    if (this.bustTimer >= 1.55) {
      this.state = 'gameover';
      const finalScore = Math.floor(this.score);
      const isNewBest = finalScore > this.bestScore;
      if (isNewBest) {
        this.bestScore = finalScore;
        try {
          localStorage.setItem('highway_pursuit_best', String(this.bestScore));
        } catch {
          // Ignore storage restrictions in embedded iframes
        }
      }

      if (this.callbacks.onGameOver) {
        this.callbacks.onGameOver({
          reason: this.bustedReason,
          score: finalScore,
          bestScore: this.bestScore,
          isNewBest,
          distanceKm: (this.distance / 1000).toFixed(2),
          nearMisses: this.nearMissCount,
          topSpeedMph: this.topSpeedMph
        });
      }
    }
  }

  _updateGameOver(dt) {
    this.sound.update(dt, {
      active: false,
      speedRatio: 0,
      copCloseness: 1,
      steerIntensity: 0,
      nitroActive: false,
      busted: true
    });
  }

  _updatePoliceLights() {
    const flash = Math.sin(this.sirenClock * 16) > 0;
    const redIntensity = flash ? 1 : 0.08;
    const blueIntensity = flash ? 0.08 : 1;

    for (const cop of [this.copLead, this.copWing]) {
      const u = cop.userData;
      u.redBeaconMat.emissiveIntensity = flash ? 7.5 : 0.5;
      u.blueBeaconMat.emissiveIntensity = flash ? 0.5 : 7.5;
      u.redGlow.material.opacity = flash ? 0.95 : 0.14;
      u.blueGlow.material.opacity = flash ? 0.14 : 0.95;

      if (u.redLight && u.blueLight) {
        u.redLight.intensity = redIntensity * 26;
        u.blueLight.intensity = blueIntensity * 26;
      }
    }

    const copCloseness = this.state === 'playing'
      ? THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1)
      : this.state === 'busting' || this.state === 'gameover'
        ? 1
        : 0.25;

    if (this.callbacks.onSirenFlash) {
      this.callbacks.onSirenFlash(flash, copCloseness);
    }
  }

  _scrollWorld(speed, dt) {
    const deltaOffset = speed * dt * 0.066;
    this.roadMaps.map.offset.y += deltaOffset;
    this.roadMaps.bumpMap.offset.y += deltaOffset;
    this.roadMaps.roughnessMap.offset.y += deltaOffset;

    this.urbanGroundTex.offset.y += speed * dt * 0.048;
    this.sidewalkTex.offset.y += speed * dt * 0.128;

    for (const item of this.scenery) {
      item.position.z += speed * dt;
      if (item.position.z > 34) {
        item.position.z -= 270;
      }
    }
  }

  _spinWheels(car, speed, dt) {
    const rot = speed * dt * 2.6;
    for (const w of car.userData.wheels) {
      w.rotation.x -= rot;
    }
  }

  _updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;

      if (p.kind === 'smoke') {
        p.mesh.scale.addScalar(dt * 3.6);
        p.mesh.material.opacity = Math.max(0, p.life * 0.65);
      } else {
        p.vy -= 24 * dt;
        p.mesh.rotation.x += 10 * dt;
        p.mesh.rotation.y += 8 * dt;
        if (p.mesh.position.y < 0.05) {
          p.mesh.position.y = 0.05;
          p.vy *= -0.4;
        }
      }

      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
      }
    }
  }

  _updateCamera(dt) {
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 2.2);
    const sx = (Math.random() - 0.5) * this.shakeIntensity;
    const sy = (Math.random() - 0.5) * this.shakeIntensity;

    const targetFov = this.nitroActive ? 72 : 62;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();

    if (this.state === 'busting' || this.state === 'gameover') {
      const orbitAngle = Math.min(0.65, this.bustTimer * 0.45);
      const camX = this.playerX + Math.sin(orbitAngle) * 10.2 + sx;
      const camZ = Math.cos(orbitAngle) * 10.8;
      this.camera.position.lerp(new THREE.Vector3(camX, 4.1 + sy, camZ), Math.min(1, dt * 4));
      this.camera.lookAt(this.playerX, 0.9, 0.4);
      return;
    }

    const targetCamX = this.playerX * 0.68;
    this.camera.position.x += (targetCamX - this.camera.position.x) * Math.min(1, dt * 6.5);
    this.camera.position.y += (4.55 - this.camera.position.y) * Math.min(1, dt * 5);
    this.camera.position.z += ((this.nitroActive ? 13.8 : 13.0) - this.camera.position.z) * Math.min(1, dt * 5);
    this.camera.position.x += sx;
    this.camera.position.y += sy;
    this.camera.lookAt(this.playerX * 0.52, 1.02, -14);
  }

  _emitHudUpdate(mph, copCloseness) {
    if (!this.callbacks.onHudUpdate) return;
    this.callbacks.onHudUpdate({
      score: Math.floor(this.score),
      bestScore: Math.max(this.bestScore, Math.floor(this.score)),
      distanceKm: (this.distance / 1000).toFixed(2),
      combo: this.combo,
      speedMph: mph,
      nitro: Math.round(this.nitro),
      copDistance: Math.max(0, Math.round(this.copDistance)),
      copCloseness
    });
  }

  _render() {
    this.renderer.render(this.scene, this.camera);
  }

  _onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
