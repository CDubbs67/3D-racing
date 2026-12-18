import * as THREE from 'three';
import { SoundEngine } from './audio.js';
import { CAR_CATALOG, getCarSpec } from './cars.js';
import { AVENUE_COORDS, CityMap, GRID_MAX, GRID_MIN, gridIndexToWorld, worldToNearestGridIndex } from './cityMap.js';
import { EffectsManager } from './effects.js';
import {
  createCoinMesh,
  createFbiSuvUnit,
  createHelicopterUnit,
  createObstacle,
  createPlayerCar,
  createPoliceCar,
  createSwatTruckUnit,
  createTankUnit
} from './models.js';
import { createRealisticSkyTexture } from './textures.js';

const LANES = [-4.65, -1.55, 1.55, 4.65];
const ROAD_HALF_WIDTH = 6.10;
const OBSTACLE_TYPES = ['cone', 'trash', 'low_stoplight', 'barricade', 'barrel'];
const OBSTACLE_WEIGHTS = [0.26, 0.24, 0.27, 0.13, 0.10];

// 4 cardinal directions on the infinite city grid
// headingIdx: 0 = North (-Z), 1 = East (+X), 2 = South (+Z), 3 = West (-X)
const HEADINGS = [
  { fx: 0, fz: -1, rx: 1, rz: 0, yaw: 0, axis: 'ns' },
  { fx: 1, fz: 0, rx: 0, rz: 1, yaw: -Math.PI * 0.5, axis: 'ew' },
  { fx: 0, fz: 1, rx: -1, rz: 0, yaw: -Math.PI, axis: 'ns' },
  { fx: -1, fz: 0, rx: 0, rz: -1, yaw: Math.PI * 0.5, axis: 'ew' }
];

function pickWeightedObstacleType() {
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < OBSTACLE_TYPES.length; i++) {
    acc += OBSTACLE_WEIGHTS[i];
    if (r <= acc) return OBSTACLE_TYPES[i];
  }
  return 'cone';
}

function shortestAngleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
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
    this.totalCoins = 0;
    this.ownedCars = ['crimson_gt'];
    this.selectedCarId = 'crimson_gt';
    this._loadProgress();

    this.runCoins = 0;
    this.coinStreak = 0;
    this.coinStreakTimer = 0;
    this.topSpeedMph = 0;
    this.hudAccum = 0;

    this.nitro = 100;
    this.nitroActive = false;

    // True 2D World-Space Position & Grid Heading on the ONE handcrafted 4x4 downtown city map!
    // Start on East Civic Ave (ix = 2 => x = +54), heading North right past the Central Water Fountain (0, 0)!
    this.headingIdx = 0; // 0=N, 1=E, 2=S, 3=W
    this.roadGridIdx = 2; // Avenue index 0..3 => [-162, -54, +54, +162]
    this.laneX = LANES[1];
    this.worldX = gridIndexToWorld(2) + this.laneX;
    this.worldZ = 42;
    this.laneVX = 0;
    this.carYaw = 0;
    this.playerRoll = 0;
    this.playerPitch = 0;
    this.playerSpinVel = 0;

    // Smoothly orbiting camera yaw matching real 2D heading & turns
    this.cameraYaw = 0;

    // Optional Intersection Turn State (Bezier curve strictly inside real paved intersection!)
    this.queuedTurn = 0; // -1 = Left, +1 = Right, 0 = Straight
    this.turning = null;
    this.lastTurnInterKey = '';

    // Police pursuit state & escalating Wanted Level (1: Cops -> 2: Tank -> 3: Helicopter -> 4: FBI -> 5: SWAT!)
    this.copDistance = 16;
    this.wantedLevel = 1;
    this.sirenClock = 0;
    this.playerTrail = [];
    this.lastTrailX = 0;
    this.lastTrailZ = 0;

    // Crash / Busted sequence
    this.bustTimer = 0;
    this.bustedReason = '';
    this.shakeIntensity = 0;
    this.crashOnFire = false;

    // Entities
    this.obstacles = [];
    this.coins = [];
    this.smokeTimer = 0;
    this.scrapeTimer = 0;
    this.spawnDistAccum = 0;
    this.coinSpawnAccum = 0;
    this.garageOpen = false;
    this.garageLoopDist = 28;

    // Temporary Free-Fly Spectate Mode (explore anywhere in the map to inspect for issues!)
    this.spectateActive = false;
    this.spectateHudAccum = 0;
    this.spectate = {
      x: 0,
      y: 22,
      z: 56,
      yaw: 0,
      pitch: -0.32,
      speed: 44,
      keys: {
        forward: false,
        back: false,
        left: false,
        right: false,
        up: false,
        down: false,
        fast: false,
        lookLeft: false,
        lookRight: false,
        lookUp: false,
        lookDown: false
      }
    };

    this._initRenderer();
    this._initScene();
    this.fx = new EffectsManager(this.scene);
    this.city = new CityMap(this.scene);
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
  }

  _initScene() {
    this.scene = new THREE.Scene();

    // Realistic Golden-Hour / Dusk Sky Dome + PMREM Environment Reflections
    const skyTex = createRealisticSkyTexture();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(skyTex);
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 1.35;
    pmrem.dispose();

    this.skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(280, 32, 24),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.skyDome.rotation.y = Math.PI / 2;
    this.scene.add(this.skyDome);

    // Urban dusk atmospheric depth fog (seamlessly blends distant city edge)
    this.scene.fog = new THREE.FogExp2(0x362f40, 0.0086);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 300);

    // Physically balanced dusk city lighting
    this.hemiLight = new THREE.HemisphereLight(0x9ab8e8, 0x3b2c2a, 1.12);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffb574, 2.35);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 120;
    this.sunLight.shadow.camera.left = -16;
    this.sunLight.shadow.camera.right = 16;
    this.sunLight.shadow.camera.top = 16;
    this.sunLight.shadow.camera.bottom = -16;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.03;
    this.sunLight.shadow.radius = 2.5;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.rimLight = new THREE.DirectionalLight(0x7ca2d6, 0.72);
    this.rimLight.position.set(18, 16, 32);
    this.scene.add(this.rimLight);
  }

  _loadProgress() {
    try {
      this.bestScore = Number(localStorage.getItem('highway_pursuit_best') || 0);
      this.totalCoins = Math.max(0, Number(localStorage.getItem('highway_pursuit_coins') || 0));
      const savedOwned = JSON.parse(localStorage.getItem('highway_pursuit_owned') || '["crimson_gt"]');
      if (Array.isArray(savedOwned) && savedOwned.length > 0) {
        this.ownedCars = Array.from(new Set(['crimson_gt', ...savedOwned]));
      }
      const savedSel = localStorage.getItem('highway_pursuit_car') || 'crimson_gt';
      if (this.ownedCars.includes(savedSel)) {
        this.selectedCarId = savedSel;
      }
    } catch {
      // Ignore storage errors in restricted embeds
    }
  }

  _saveProgress() {
    try {
      localStorage.setItem('highway_pursuit_best', String(this.bestScore));
      localStorage.setItem('highway_pursuit_coins', String(this.totalCoins));
      localStorage.setItem('highway_pursuit_owned', JSON.stringify(this.ownedCars));
      localStorage.setItem('highway_pursuit_car', this.selectedCarId);
    } catch {
      // Ignore storage errors
    }
  }

  getGarageState() {
    return {
      coins: this.totalCoins,
      ownedCars: [...this.ownedCars],
      selectedCarId: this.selectedCarId,
      catalog: CAR_CATALOG
    };
  }

  setGarageOpen(isOpen) {
    this.garageOpen = isOpen;
    if (isOpen) {
      if (this.spectateActive) {
        this.setSpectateMode(false);
      }
      // Reset any crashed wreck, fire, smoke & obstacles so the Garage always showcases a clean moving car!
      this.fx.clear();
      this.crashOnFire = false;
      for (const obs of this.obstacles) this.scene.remove(obs);
      this.obstacles = [];
      for (const coin of this.coins) this.scene.remove(coin);
      this.coins = [];

      // Place car & both pursuing police cruisers cleanly on the 4 avenues encircling the Central Water Fountain!
      this.garageLoopDist = 28;
      this.headingIdx = 0;
      this.roadGridIdx = 2;
      this.laneX = 0;
      this.playerRoll = 0;
      this.playerPitch = 0;
      this.playerSpinVel = 0;

      const pPose = this._sampleFountainRoadLoop(this.garageLoopDist, 0);
      this.worldX = pPose.x;
      this.worldZ = pPose.z;
      this.carYaw = pPose.yaw;
      this.cameraYaw = pPose.yaw;

      this._swapPlayerCarMesh(this.selectedCarId);
      this.playerCar.position.set(pPose.x, 0, pPose.z);
      this.playerCar.rotation.set(0, pPose.yaw, pPose.roll);

      // Keep BOTH flashing police cruisers chasing smoothly behind you around the fountain avenues!
      this.copLead.visible = true;
      this.copWing.visible = true;
      this._hideEscalationUnits();
      const c1 = this._sampleFountainRoadLoop(this.garageLoopDist - 7.8, -2.0);
      const c2 = this._sampleFountainRoadLoop(this.garageLoopDist - 7.8, 2.0);
      this.copLead.position.set(c1.x, 0, c1.z);
      this.copLead.rotation.set(0, c1.yaw, c1.roll);
      this.copWing.position.set(c2.x, 0, c2.z);
      this.copWing.rotation.set(0, c2.yaw, c2.roll);
    } else {
      // Restore equipped car cleanly when closing garage
      this.copLead.visible = true;
      this.copWing.visible = true;
      this._swapPlayerCarMesh(this.selectedCarId);
    }
  }

  /**
   * Temporary Free-Fly Spectate Mode so the player can fly anywhere around the map to inspect for problems.
   */
  setSpectateMode(active) {
    this.spectateActive = active;
    for (const k of Object.keys(this.spectate.keys)) {
      this.spectate.keys[k] = false;
    }

    if (active) {
      // Completely reset the world and hide ALL cars, cops, crashes, fire, obstacles & coins!
      this.fx.clear();
      this.crashOnFire = false;
      for (const obs of this.obstacles) this.scene.remove(obs);
      this.obstacles = [];
      for (const coin of this.coins) this.scene.remove(coin);
      this.coins = [];

      this.state = 'title';
      this.wantedLevel = 1;
      this.turning = null;
      this.queuedTurn = 0;

      if (this.playerCar) this.playerCar.visible = false;
      if (this.copLead) this.copLead.visible = false;
      if (this.copWing) this.copWing.visible = false;
      this._hideEscalationUnits();
      if (this.city) {
        this.city.setInteriorsVisible(true);
        this.city.updateInteriors(0, 56);
      }
      // No moving shadow-casting vehicles in Spectate Mode -> skip redundant shadow-map passes!
      this.renderer.shadowMap.autoUpdate = false;

      // Start camera cleanly overlooking the Central Water Fountain Plaza
      this.spectate.x = 0;
      this.spectate.y = 22;
      this.spectate.z = 56;
      this.spectate.yaw = 0;
      this.spectate.pitch = -0.32;

      // Expand view range & soften aerial fog so the entire handcrafted city is crystal clear from above
      this.camera.far = 950;
      this.camera.fov = 68;
      this.camera.updateProjectionMatrix();
      this.scene.fog.density = 0.0022;
      this.sound.update(0.016, { active: false, speedRatio: 0, copCloseness: 0, steerIntensity: 0, nitroActive: false, busted: false });
      if (this.callbacks.onSirenFlash) {
        this.callbacks.onSirenFlash(false, 0);
      }
    } else {
      // Restore normal gameplay camera range, fog, shadows & clean title preview vehicles
      if (this.city) this.city.setInteriorsVisible(false);
      this.renderer.shadowMap.autoUpdate = true;
      this.camera.far = 300;
      this.camera.fov = 66;
      this.camera.updateProjectionMatrix();
      this.scene.fog.density = 0.0086;

      this.headingIdx = 0;
      this.roadGridIdx = 2;
      this.laneX = LANES[1];
      this.worldX = gridIndexToWorld(2) + this.laneX;
      this.worldZ = 42;
      this.carYaw = 0;
      this.cameraYaw = 0;

      if (this.playerCar) {
        this.playerCar.visible = true;
        this.playerCar.position.set(this.worldX, 0, this.worldZ);
        this.playerCar.rotation.set(0, 0, 0);
      }
      if (this.copLead) {
        this.copLead.visible = true;
        this.copLead.position.set(this.worldX - 2.3, 0, this.worldZ + 5.6);
        this.copLead.rotation.set(0, 0, 0);
      }
      if (this.copWing) {
        this.copWing.visible = true;
        this.copWing.position.set(this.worldX + 2.3, 0, this.worldZ + 5.6);
        this.copWing.rotation.set(0, 0, 0);
      }
    }
  }

  setSpectateKey(action, pressed) {
    if (action in this.spectate.keys) {
      this.spectate.keys[action] = pressed;
    }
  }

  rotateSpectateCamera(deltaYaw, deltaPitch) {
    if (!this.spectateActive) return;
    this.spectate.yaw += deltaYaw;
    this.spectate.pitch = THREE.MathUtils.clamp(this.spectate.pitch + deltaPitch, -1.52, 1.52);
  }

  adjustSpectateSpeed(delta) {
    this.spectate.speed = THREE.MathUtils.clamp(this.spectate.speed + delta, 8, 180);
  }

  teleportSpectate(x, y, z, yaw = 0, pitch = -0.35) {
    this.spectate.x = x;
    this.spectate.y = y;
    this.spectate.z = z;
    this.spectate.yaw = yaw;
    this.spectate.pitch = pitch;
  }

  previewCar(carId) {
    this._swapPlayerCarMesh(carId);
  }

  buyOrEquipCar(carId) {
    const spec = getCarSpec(carId);
    if (!spec) return { ok: false };

    if (this.ownedCars.includes(spec.id)) {
      this.selectedCarId = spec.id;
      this._swapPlayerCarMesh(spec.id);
      this._saveProgress();
      this.sound.init();
      this.sound.playCoin(3);
      return { ok: true, action: 'equipped', state: this.getGarageState() };
    }

    if (this.totalCoins < spec.price) {
      return { ok: false, reason: 'Not enough coins', state: this.getGarageState() };
    }

    this.totalCoins -= spec.price;
    this.ownedCars.push(spec.id);
    this.selectedCarId = spec.id;
    this._swapPlayerCarMesh(spec.id);
    this._saveProgress();
    this.sound.init();
    this.sound.playCoin(6);
    return { ok: true, action: 'bought', state: this.getGarageState() };
  }

  _swapPlayerCarMesh(carId) {
    const spec = getCarSpec(carId);
    const pos = this.playerCar ? this.playerCar.position.clone() : new THREE.Vector3(this.worldX, 0, this.worldZ);
    const rot = this.playerCar ? this.playerCar.rotation.clone() : new THREE.Euler(0, this.carYaw, 0);
    if (this.playerCar) {
      this.scene.remove(this.playerCar);
    }
    this.playerCar = createPlayerCar(spec);
    this.playerCar.position.copy(pos);
    this.playerCar.rotation.copy(rot);
    this.scene.add(this.playerCar);
  }

  _initVehicles() {
    this.playerCar = createPlayerCar(getCarSpec(this.selectedCarId));
    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.scene.add(this.playerCar);

    this.copLead = createPoliceCar(true);
    this.copLead.position.set(this.worldX - 2.3, 0, this.worldZ + 5.6);
    this.scene.add(this.copLead);

    this.copWing = createPoliceCar(false);
    this.copWing.position.set(this.worldX + 2.3, 0, this.worldZ + 5.6);
    this.scene.add(this.copWing);

    // Pre-build escalating pursuit reinforcements ONCE at startup (hidden until Wanted Level rises -> zero lag!)
    this.tankUnit = createTankUnit();
    this.tankUnit.visible = false;
    this.scene.add(this.tankUnit);

    this.heliUnit = createHelicopterUnit();
    this.heliUnit.visible = false;
    this.scene.add(this.heliUnit);
    this.heliSpot = this.heliUnit.userData.groundSpot;
    this.scene.add(this.heliSpot);

    this.fbiUnit = createFbiSuvUnit();
    this.fbiUnit.visible = false;
    this.scene.add(this.fbiUnit);

    this.swatUnit = createSwatTruckUnit();
    this.swatUnit.visible = false;
    this.scene.add(this.swatUnit);
  }

  _hideEscalationUnits() {
    if (this.tankUnit) this.tankUnit.visible = false;
    if (this.heliUnit) this.heliUnit.visible = false;
    if (this.heliSpot) this.heliSpot.visible = false;
    if (this.fbiUnit) this.fbiUnit.visible = false;
    if (this.swatUnit) this.swatUnit.visible = false;
  }

  setInput(action, pressed) {
    if (action in this.keys) {
      this.keys[action] = pressed;
    }
  }

  /**
   * Queues an optional Left (-1) or Right (+1) turn for the next intersection (or 0 to cancel).
   */
  queueTurn(dir) {
    if (this.state !== 'playing' || this.turning) return;
    this.queuedTurn = this.queuedTurn === dir ? 0 : dir;
  }

  toggleSound() {
    this.sound.init();
    const next = !this.sound.enabled;
    this.sound.setEnabled(next);
    return next;
  }

  startGame() {
    this.sound.init();
    this.garageOpen = false;
    this._swapPlayerCarMesh(this.selectedCarId);

    for (const obs of this.obstacles) {
      this.scene.remove(obs);
    }
    this.obstacles = [];

    for (const coin of this.coins) {
      this.scene.remove(coin);
    }
    this.coins = [];

    this.fx.clear();
    this.crashOnFire = false;

    const perf = getCarSpec(this.selectedCarId).perf;
    this.state = 'playing';
    this.baseSpeed = 35 * perf.speedMult;
    this.speed = this.baseSpeed;
    this.distance = 0;
    this.score = 0;
    this.runCoins = 0;
    this.coinStreak = 0;
    this.coinStreakTimer = 0;
    this.topSpeedMph = 0;
    this.hudAccum = 0;
    this.nitro = 100;
    this.nitroActive = false;

    // Start on East Civic Ave (x = +54) driving North right past the Central Water Fountain Plaza (0, 0)!
    this.headingIdx = 0;
    this.roadGridIdx = 2;
    this.laneX = LANES[1];
    this.laneVX = 0;
    this.worldX = gridIndexToWorld(2) + this.laneX;
    this.worldZ = 44;
    this.carYaw = 0;
    this.cameraYaw = 0;
    this.playerRoll = 0;
    this.playerPitch = 0;
    this.playerSpinVel = 0;

    this.queuedTurn = 0;
    this.turning = null;
    this.lastTurnInterKey = '';

    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0, 0, 0);

    // Seed clean pursuit trail & cop positions evenly side-by-side right behind player
    this.copDistance = 17;
    this.wantedLevel = 1;
    this._hideEscalationUnits();
    this.copLead.visible = true;
    this.copWing.visible = true;
    this.copLead.position.set(this.worldX - 2.3, 0, this.worldZ + 5.8);
    this.copLead.rotation.set(0, 0, 0);
    this.copWing.position.set(this.worldX + 2.3, 0, this.worldZ + 5.8);
    this.copWing.rotation.set(0, 0, 0);

    this.playerTrail = [];
    for (let d = 24; d >= 0; d -= 2) {
      this.playerTrail.push({ x: this.worldX, z: this.worldZ + d, yaw: 0 });
    }
    this.lastTrailX = this.worldX;
    this.lastTrailZ = this.worldZ;

    this.bustTimer = 0;
    this.bustedReason = '';
    this.shakeIntensity = 0;
    this.spawnDistAccum = 0;
    this.coinSpawnAccum = 0;

    // Spawn initial obstacles & golden coin trails along Civic Ave beside the Central Fountain!
    this._spawnCoinRowAhead(26, 4);
    this._spawnObstacleAhead(58, 1, 'cone');
    this._spawnObstacleAhead(132, 1, 'low_stoplight');
    this._spawnCoinRowAhead(116, 4);
    this._spawnObstacleAhead(172, 1, 'trash');

    if (this.callbacks.onStateChange) {
      this.callbacks.onStateChange('playing');
    }
  }

  _isInsideMap(x, z) {
    return x >= -166 && x <= 166 && z >= -166 && z <= 166;
  }

  _isNearAnyIntersection(alongCoord) {
    for (let i = 0; i < AVENUE_COORDS.length; i++) {
      if (Math.abs(alongCoord - AVENUE_COORDS[i]) < 16.5) return true;
    }
    return false;
  }

  /**
   * Spawns a curved/straight line of 3-5 collectible spinning 3D gold coins in a clear open lane ahead!
   */
  _spawnCoinRowAhead(distAhead = 110, count = 4) {
    const h = HEADINGS[this.headingIdx];
    const center = gridIndexToWorld(this.roadGridIdx);
    const baseX = h.axis === 'ns' ? center : this.worldX;
    const baseZ = h.axis === 'ew' ? center : this.worldZ;

    const candidateLanes = [0, 1, 2, 3];
    for (let i = candidateLanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidateLanes[i], candidateLanes[j]] = [candidateLanes[j], candidateLanes[i]];
    }

    let chosenLane = LANES[candidateLanes[0]];
    for (const idx of candidateLanes) {
      const laneOff = LANES[idx];
      const testX = baseX + h.fx * (distAhead + 8) + h.rx * laneOff;
      const testZ = baseZ + h.fz * (distAhead + 8) + h.rz * laneOff;
      const blocked = this.obstacles.some((o) => {
        const dx = o.position.x - testX;
        const dz = o.position.z - testZ;
        return dx * dx + dz * dz < 16 * 16;
      });
      if (!blocked) {
        chosenLane = laneOff;
        break;
      }
    }

    for (let i = 0; i < count; i++) {
      const d = distAhead + i * 5.2;
      const cx = baseX + h.fx * d + h.rx * chosenLane;
      const cz = baseZ + h.fz * d + h.rz * chosenLane;
      if (!this._isInsideMap(cx, cz)) continue;

      const hitsObs = this.obstacles.some((o) => {
        const dx = o.position.x - cx;
        const dz = o.position.z - cz;
        return dx * dx + dz * dz < 2.8 * 2.8;
      });
      if (hitsObs) continue;

      const coin = createCoinMesh();
      coin.position.set(cx, 0.85, cz);
      coin.rotation.y = i * 0.4;
      coin.userData = { headingIdx: this.headingIdx, phase: i * 0.65 };
      this.scene.add(coin);
      this.coins.push(coin);
    }
  }

  /**
   * Spawns a fair obstacle wave `distAhead` meters along the player's current street,
   * staying strictly inside the handcrafted city map and skipping intersection boxes!
   */
  _spawnObstacleAhead(distAhead = 128, forcedCount = null, forcedType = null) {
    const h = HEADINGS[this.headingIdx];
    const center = gridIndexToWorld(this.roadGridIdx);

    const baseX = h.axis === 'ns' ? center : this.worldX;
    const baseZ = h.axis === 'ew' ? center : this.worldZ;

    const spawnX = baseX + h.fx * distAhead;
    const spawnZ = baseZ + h.fz * distAhead;

    if (!this._isInsideMap(spawnX, spawnZ)) return;

    const alongCoord = h.axis === 'ns' ? spawnZ : spawnX;
    if (this._isNearAnyIntersection(alongCoord)) return;

    const difficulty = Math.min(1, this.distance / 2600);
    let count = forcedCount;
    if (count === null) {
      const r = Math.random();
      if (difficulty < 0.25) {
        count = r < 0.65 ? 1 : 2;
      } else if (difficulty < 0.65) {
        count = r < 0.30 ? 1 : r < 0.84 ? 2 : 3;
      } else {
        count = r < 0.20 ? 1 : r < 0.68 ? 2 : 3;
      }
    }

    const laneIndices = [0, 1, 2, 3];
    for (let i = laneIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [laneIndices[i], laneIndices[j]] = [laneIndices[j], laneIndices[i]];
    }

    const chosen = laneIndices.slice(0, Math.min(count, 3));
    for (let i = 0; i < chosen.length; i++) {
      const laneOffset = LANES[chosen[i]];
      const type = forcedType && i === 0 ? forcedType : pickWeightedObstacleType();
      const obs = createObstacle(type);
      const jitter = i === 0 ? 0 : (Math.random() - 0.5) * 3.2;

      obs.position.set(
        spawnX + h.rx * laneOffset + h.fx * jitter,
        0,
        spawnZ + h.rz * laneOffset + h.fz * jitter
      );
      obs.rotation.y = h.yaw;
      obs.userData.headingIdx = this.headingIdx;
      this.scene.add(obs);
      this.obstacles.push(obs);
    }
  }

  _triggerBust(reason, hitObstacle = null) {
    if (this.state !== 'playing') return;
    this.state = 'busting';
    this.bustTimer = 0;
    this.bustedReason = reason;
    this.shakeIntensity = hitObstacle ? 1.15 : 0.65;
    this.nitroActive = false;
    this.turning = null;
    this.queuedTurn = 0;
    this.playerSpinVel = (Math.random() > 0.5 ? 1 : -1) * 4.2;

    this.sound.playCrashAndBusted();

    const h = HEADINGS[this.headingIdx];
    if (hitObstacle) {
      this.crashOnFire = true;
      const impactX = (this.worldX + hitObstacle.position.x) * 0.5;
      const impactZ = (this.worldZ + hitObstacle.position.z) * 0.5;
      this.fx.spawnExplosion(impactX, 0.55, impactZ, this.speed);

      hitObstacle.userData.hit = true;
      const sideSign = Math.random() > 0.5 ? 1 : -1;
      hitObstacle.userData.vx = h.fx * (18 + Math.random() * 10) + h.rx * sideSign * (7 + Math.random() * 6);
      hitObstacle.userData.vy = 11 + Math.random() * 6;
      hitObstacle.userData.vz = h.fz * (18 + Math.random() * 10) + h.rz * sideSign * (7 + Math.random() * 6);
      hitObstacle.userData.rx = (Math.random() - 0.5) * 16;
      hitObstacle.userData.ry = (Math.random() - 0.5) * 16;
      hitObstacle.userData.rz = (Math.random() - 0.5) * 16;
    } else {
      this.crashOnFire = false;
      this.fx.spawnSparks(this.worldX, 0.7, this.worldZ, 42, { speedMin: 5, speedMax: 14, upMin: 2, upMax: 7, biasZ: 0 });
    }
  }

  /**
   * True 2D world-space solid vehicle separation solver (works at ANY yaw/heading!):
   * Guarantees police cruisers NEVER phase through each other and NEVER phase through your car!
   */
  _resolveCarCollisions(clampCopsToRoad = true) {
    const activePursuers = [
      { mesh: this.copLead, r: 1.18, half: 1.15 },
      { mesh: this.copWing, r: 1.18, half: 1.15 }
    ];
    if (this.tankUnit && this.tankUnit.visible) activePursuers.push({ mesh: this.tankUnit, r: 1.58, half: 1.65 });
    if (this.fbiUnit && this.fbiUnit.visible) activePursuers.push({ mesh: this.fbiUnit, r: 1.22, half: 1.32 });
    if (this.swatUnit && this.swatUnit.visible) activePursuers.push({ mesh: this.swatUnit, r: 1.30, half: 1.48 });

    const getCircles = (car, r = 1.22, half = 1.15) => {
      const fx = -Math.sin(car.rotation.y);
      const fz = -Math.cos(car.rotation.y);
      return [
        { x: car.position.x + fx * half, z: car.position.z + fz * half, r },
        { x: car.position.x - fx * half, z: car.position.z - fz * half, r }
      ];
    };

    for (let iter = 0; iter < 4; iter++) {
      // 1. Keep EVERY active pursuit unit strictly outside the player car's solid 2-circle body!
      const pCircles = getCircles(this.playerCar, 1.20, 1.15);
      for (const unit of activePursuers) {
        const cCircles = getCircles(unit.mesh, unit.r, unit.half);
        for (const pc of pCircles) {
          for (const cc of cCircles) {
            const dx = cc.x - pc.x;
            const dz = cc.z - pc.z;
            const distSq = dx * dx + dz * dz;
            const minDist = pc.r + cc.r;
            if (distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq) || 0.001;
              const overlap = minDist - dist + 0.05;
              unit.mesh.position.x += (dx / dist) * overlap;
              unit.mesh.position.z += (dz / dist) * overlap;
            }
          }
        }
      }

      // 2. Keep ALL active pursuit vehicles strictly separated from EACH OTHER (ZERO phasing!)
      for (let i = 0; i < activePursuers.length; i++) {
        for (let j = i + 1; j < activePursuers.length; j++) {
          const uA = activePursuers[i];
          const uB = activePursuers[j];
          const aCircles = getCircles(uA.mesh, uA.r, uA.half);
          const bCircles = getCircles(uB.mesh, uB.r, uB.half);
          for (const a of aCircles) {
            for (const b of bCircles) {
              const dx = b.x - a.x;
              const dz = b.z - a.z;
              const distSq = dx * dx + dz * dz;
              const minDist = a.r + b.r + 0.14;
              if (distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq) || 0.001;
                const overlap = (minDist - dist) * 0.55;
                uA.mesh.position.x -= (dx / dist) * overlap;
                uA.mesh.position.z -= (dz / dist) * overlap;
                uB.mesh.position.x += (dx / dist) * overlap;
                uB.mesh.position.z += (dz / dist) * overlap;
              }
            }
          }
        }
      }

      // Keep pursuers cleanly inside current street boundaries when not mid-intersection
      if (clampCopsToRoad) {
        const h = HEADINGS[this.headingIdx];
        const center = gridIndexToWorld(this.roadGridIdx);
        for (const unit of activePursuers) {
          const cop = unit.mesh;
          const along = h.axis === 'ns' ? cop.position.z : cop.position.x;
          const nearInter = this._isNearAnyIntersection(along);
          if (!nearInter) {
            const maxOff = ROAD_HALF_WIDTH - (unit.r - 1.15);
            if (h.axis === 'ns') {
              cop.position.x = THREE.MathUtils.clamp(cop.position.x, center - maxOff, center + maxOff);
            } else {
              cop.position.z = THREE.MathUtils.clamp(cop.position.z, center - maxOff, center + maxOff);
            }
          }
        }
      }
    }
  }

  _update(dt) {
    this.sirenClock += dt;
    this._updatePoliceLights();

    if (this.spectateActive) {
      this._updateSpectate(dt);
      this.city.update(dt);
      this.city.updateInteriors(this.spectate.x, this.spectate.z);
      this.skyDome.position.set(this.spectate.x, 0, this.spectate.z);
      this.sunLight.position.set(this.spectate.x - 18, 26, this.spectate.z - 65);
      this.sunLight.target.position.set(this.spectate.x, 0, this.spectate.z);
      this.fx.update(dt, this.camera);
      return;
    }

    if (this.garageOpen || this.state === 'title') {
      this._updateGarageShowcase(dt);
    } else if (this.state === 'playing') {
      this._updatePlaying(dt);
    } else if (this.state === 'busting') {
      this._updateBusting(dt);
    } else if (this.state === 'gameover') {
      this._updateGameOver(dt);
    }

    // Animate the Central Grand Water Fountain, Bank Stock Ticker, sky dome & sun shadows!
    this.city.update(dt);
    this.skyDome.position.set(this.worldX, 0, this.worldZ);
    this.sunLight.position.set(this.worldX - 18, 26, this.worldZ - 65);
    this.sunLight.target.position.set(this.worldX, 0, this.worldZ);

    this._updateCamera(dt);
    this.fx.update(dt, this.camera);
  }

  _updateSpectate(dt) {
    const sp = this.spectate;
    const k = sp.keys;

    // Smooth keyboard look (Arrow keys) in addition to mouse drag!
    const lookRate = 1.9;
    if (k.lookLeft) sp.yaw += lookRate * dt;
    if (k.lookRight) sp.yaw -= lookRate * dt;
    if (k.lookUp) sp.pitch = THREE.MathUtils.clamp(sp.pitch + lookRate * 0.85 * dt, -1.52, 1.52);
    if (k.lookDown) sp.pitch = THREE.MathUtils.clamp(sp.pitch - lookRate * 0.85 * dt, -1.52, 1.52);

    const cosP = Math.cos(sp.pitch);
    const sinP = Math.sin(sp.pitch);
    const sinY = Math.sin(sp.yaw);
    const cosY = Math.cos(sp.yaw);

    // True 3D camera forward & horizontal right vectors
    const fwdX = -sinY * cosP;
    const fwdY = sinP;
    const fwdZ = -cosY * cosP;
    const rightX = cosY;
    const rightZ = -sinY;

    const moveFwd = (k.forward ? 1 : 0) - (k.back ? 1 : 0);
    const moveRight = (k.right ? 1 : 0) - (k.left ? 1 : 0);
    const moveUp = (k.up ? 1 : 0) - (k.down ? 1 : 0);

    let vx = fwdX * moveFwd + rightX * moveRight;
    let vy = fwdY * moveFwd + moveUp;
    let vz = fwdZ * moveFwd + rightZ * moveRight;

    const len = Math.hypot(vx, vy, vz);
    if (len > 0.001) {
      const spd = sp.speed * (k.fast ? 2.6 : 1.0);
      vx = (vx / len) * spd;
      vy = (vy / len) * spd;
      vz = (vz / len) * spd;
      sp.x = THREE.MathUtils.clamp(sp.x + vx * dt, -340, 340);
      sp.y = THREE.MathUtils.clamp(sp.y + vy * dt, 0.55, 260);
      sp.z = THREE.MathUtils.clamp(sp.z + vz * dt, -340, 340);
    }

    this.camera.position.set(sp.x, sp.y, sp.z);
    this.camera.lookAt(sp.x + fwdX * 20, sp.y + fwdY * 20, sp.z + fwdZ * 20);

    // Emit live spectate telemetry + mini-map indicator at ~15 Hz
    if (this.callbacks.onSpectateUpdate) {
      this.spectateHudAccum += dt;
      if (this.spectateHudAccum >= 0.065) {
        this.spectateHudAccum = 0;
        this.callbacks.onSpectateUpdate({
          x: Math.round(sp.x),
          y: Math.round(sp.y),
          z: Math.round(sp.z),
          speed: Math.round(sp.speed * (k.fast ? 2.6 : 1.0)),
          mapState: {
            x: sp.x,
            z: sp.z,
            yaw: sp.yaw,
            cop1X: null,
            cop1Z: null,
            cop2X: null,
            cop2Z: null
          }
        });
      }
    }
  }

  /**
   * Samples a smooth, continuous rounded-square loop along the 4 real downtown avenues
   * encircling the Central Water Fountain block (x = +/-54, z = +/-54) with concentric lane offsets!
   */
  _sampleFountainRoadLoop(dist, lat = 0) {
    const halfSide = 54;
    const cornerR = 6.5;
    const straightHalf = halfSide - cornerR; // 47.5
    const L = straightHalf * 2; // 95.0
    const A = (Math.PI * 0.5) * cornerR; // ~10.21
    const segLen = L + A;
    const totalLen = segLen * 4;

    const d = ((dist % totalLen) + totalLen) % totalLen;
    const side = Math.floor(d / segLen); // 0=E(N), 1=N(W), 2=W(S), 3=S(E)
    const u = d - side * segLen;

    let x = 0;
    let z = 0;
    let yaw = 0;
    let roll = 0;

    if (u <= L) {
      // Straight avenue segment
      if (side === 0) {
        x = halfSide;
        z = straightHalf - u;
        yaw = 0;
      } else if (side === 1) {
        x = straightHalf - u;
        z = -halfSide;
        yaw = Math.PI * 0.5;
      } else if (side === 2) {
        x = -halfSide;
        z = -straightHalf + u;
        yaw = Math.PI;
      } else {
        x = -straightHalf + u;
        z = halfSide;
        yaw = Math.PI * 1.5;
      }
    } else {
      // Smooth 90-degree circular arc strictly inside the paved intersection!
      const theta = ((u - L) / A) * (Math.PI * 0.5);
      roll = -0.045 * Math.sin(theta * 2);
      if (side === 0) {
        x = straightHalf + cornerR * Math.cos(theta);
        z = -straightHalf - cornerR * Math.sin(theta);
        yaw = theta;
      } else if (side === 1) {
        x = -straightHalf - cornerR * Math.sin(theta);
        z = -straightHalf - cornerR * Math.cos(theta);
        yaw = Math.PI * 0.5 + theta;
      } else if (side === 2) {
        x = -straightHalf - cornerR * Math.cos(theta);
        z = straightHalf + cornerR * Math.sin(theta);
        yaw = Math.PI + theta;
      } else {
        x = straightHalf + cornerR * Math.sin(theta);
        z = straightHalf + cornerR * Math.cos(theta);
        yaw = Math.PI * 1.5 + theta;
      }
    }

    // Apply lateral lane offset perpendicular to travel heading (concentric around corners!)
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw);
    return { x: x + rx * lat, z: z + rz * lat, yaw, roll };
  }

  _updateGarageShowcase(dt) {
    // Continuously drive laps on the 4 avenues encircling the Central Water Fountain with BOTH cops chasing!
    const cruiseSpeed = 19;
    this.garageLoopDist += cruiseSpeed * dt;

    const pPose = this._sampleFountainRoadLoop(this.garageLoopDist, 0);
    this.worldX = pPose.x;
    this.worldZ = pPose.z;
    this.carYaw = pPose.yaw;
    this.playerCar.position.set(pPose.x, 0, pPose.z);
    this.playerCar.rotation.set(0, pPose.yaw, pPose.roll);

    const c1 = this._sampleFountainRoadLoop(this.garageLoopDist - 7.8, -2.0);
    const c2 = this._sampleFountainRoadLoop(this.garageLoopDist - 7.8, 2.0);
    this.copLead.position.set(c1.x, 0, c1.z);
    this.copLead.rotation.set(0, c1.yaw, c1.roll);
    this.copWing.position.set(c2.x, 0, c2.z);
    this.copWing.rotation.set(0, c2.yaw, c2.roll);

    this._spinWheels(this.playerCar, cruiseSpeed, dt);
    this._spinWheels(this.copLead, cruiseSpeed, dt);
    this._spinWheels(this.copWing, cruiseSpeed, dt);

    this.sound.update(dt, { active: false, speedRatio: 0, copCloseness: 0, steerIntensity: 0, nitroActive: false, busted: false });
  }

  _updateTitlePreview(dt) {
    const cruiseSpeed = 22;
    this.worldZ -= cruiseSpeed * dt;
    if (this.worldZ < -130) this.worldZ = 130;
    this.laneX = Math.sin(this.sirenClock * 0.55) * 2.5;
    this.worldX = gridIndexToWorld(2) + this.laneX;
    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0, Math.cos(this.sirenClock * 0.55) * -0.05, Math.cos(this.sirenClock * 0.55) * -0.035);

    this.copLead.position.set(this.worldX - 2.2, 0, this.worldZ + 5.6);
    this.copLead.rotation.set(0, 0, 0);
    this.copWing.position.set(this.worldX + 2.2, 0, this.worldZ + 5.6);
    this.copWing.rotation.set(0, 0, 0);

    this._spinWheels(this.playerCar, cruiseSpeed, dt);
    this._spinWheels(this.copLead, cruiseSpeed, dt);
    this._spinWheels(this.copWing, cruiseSpeed, dt);

    this.sound.update(dt, { active: false, speedRatio: 0, copCloseness: 0, steerIntensity: 0, nitroActive: false, busted: false });
  }

  _updatePlaying(dt) {
    // Handle active smooth Bezier 90-degree turn strictly inside the paved intersection!
    if (this.turning) {
      this._updateIntersectionTurn(dt);
      return;
    }

    const h = HEADINGS[this.headingIdx];
    const perf = getCarSpec(this.selectedCarId).perf;
    const progression = Math.min(1, this.distance / 3200);
    this.baseSpeed = (35 + progression * 29) * perf.speedMult;

    const wantsNitro = this.keys.nitro && this.nitro > 4;
    this.nitroActive = wantsNitro;

    let targetSpeed = this.baseSpeed;
    if (this.nitroActive) {
      targetSpeed *= 1.38;
      this.nitro = Math.max(0, this.nitro - (36 / perf.nitroMult) * dt);
    } else {
      this.nitro = Math.min(100, this.nitro + (8.5 * perf.nitroMult) * dt);
      if (this.keys.up) targetSpeed += 6.5 * perf.speedMult;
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

    // Steering laterally within the 4-lane avenue
    const steerInput = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
    const maxLatSpeed = (15.0 + progression * 3.5) * perf.steerMult;
    const targetVX = steerInput * maxLatSpeed;
    const accel = steerInput !== 0 ? 15.5 : 12.0;
    this.laneVX += (targetVX - this.laneVX) * Math.min(1, dt * accel);
    this.laneX += this.laneVX * dt;

    // Advance forward in TRUE 2D world coordinates!
    const distDelta = this.speed * dt;
    this.worldX += h.fx * distDelta;
    this.worldZ += h.fz * distDelta;

    // Find the next intersection ahead on our 4x4 handcrafted city map (AVENUE_COORDS = [-162, -54, 54, 162])
    const curAlongCoord = h.axis === 'ns' ? this.worldZ : this.worldX;
    const forwardSign = h.axis === 'ns' ? h.fz : h.fx; // +1 or -1
    let nextCrossIdx = forwardSign > 0 ? GRID_MAX : GRID_MIN;
    let distToInter = 999;

    for (let i = GRID_MIN; i <= GRID_MAX; i++) {
      const d = (AVENUE_COORDS[i] - curAlongCoord) * forwardSign;
      if (d >= -6.0 && d < distToInter) {
        distToInter = d;
        nextCrossIdx = i;
      }
    }

    const interGX = h.axis === 'ns' ? this.roadGridIdx : nextCrossIdx;
    const interGZ = h.axis === 'ew' ? this.roadGridIdx : nextCrossIdx;
    const interX = AVENUE_COORDS[interGX];
    const interZ = AVENUE_COORDS[interGZ];
    const interKey = `${interGX},${interGZ}`;

    if (distToInter <= -5) {
      this.queuedTurn = 0;
    }

    // Clamp strictly inside the paved 4-lane avenue
    let scrapingRail = false;
    const inIntersectionBox = Math.abs(distToInter) < 9.0;
    if (this.laneX < -ROAD_HALF_WIDTH) {
      this.laneX = -ROAD_HALF_WIDTH;
      this.laneVX = Math.max(0, this.laneVX);
      scrapingRail = !inIntersectionBox;
    } else if (this.laneX > ROAD_HALF_WIDTH) {
      this.laneX = ROAD_HALF_WIDTH;
      this.laneVX = Math.min(0, this.laneVX);
      scrapingRail = !inIntersectionBox;
    }

    // Update exact perpendicular coordinate from laneX
    const roadCenter = gridIndexToWorld(this.roadGridIdx);
    if (h.axis === 'ns') {
      this.worldX = roadCenter + h.rx * this.laneX;
    } else {
      this.worldZ = roadCenter + h.rz * this.laneX;
    }

    // Check which turn directions are valid at this intersection (ZERO dead ends at outer Ring Boulevard!)
    const canMoveHeading = (testHIdx) => {
      const th = HEADINGS[testHIdx];
      const ngx = interGX + th.fx;
      const ngz = interGZ + th.fz;
      return ngx >= GRID_MIN && ngx <= GRID_MAX && ngz >= GRID_MIN && ngz <= GRID_MAX;
    };

    const canStraight = canMoveHeading(this.headingIdx);
    const leftHIdx = (this.headingIdx + 3) % 4;
    const rightHIdx = (this.headingIdx + 1) % 4;
    const canLeft = canMoveHeading(leftHIdx);
    const canRight = canMoveHeading(rightHIdx);

    // Trigger a REAL 90-degree corner turn strictly on the paved intersection box!
    if (interKey !== this.lastTurnInterKey && distToInter <= 7.8 && distToInter >= -5.5) {
      let desiredDir = this.queuedTurn;
      if (desiredDir === 0) {
        if (this.keys.left && this.laneX < -2.2) desiredDir = -1;
        else if (this.keys.right && this.laneX > 2.2) desiredDir = 1;
      }

      // Enforce map bounds: cannot turn off the outer perimeter, and if Straight hits the outer Ring Boulevard,
      // automatically carve cleanly onto an open perpendicular boulevard (ZERO dead ends!)
      if (desiredDir === -1 && !canLeft) desiredDir = 0;
      if (desiredDir === 1 && !canRight) desiredDir = 0;

      if (desiredDir === 0 && !canStraight) {
        if (canLeft && canRight) {
          desiredDir = this.keys.left ? -1 : this.keys.right ? 1 : (this.laneX < 0 ? -1 : 1);
        } else if (canLeft) {
          desiredDir = -1;
        } else if (canRight) {
          desiredDir = 1;
        }
      }

      if (desiredDir !== 0) {
        this._beginIntersectionTurn(desiredDir, interX, interZ, interKey);
        return;
      }
    }

    // Guardrail scrape sparks (only along actual barriers between intersections!)
    this.scrapeTimer -= dt;
    if (scrapingRail) {
      this.speed = Math.max(20, this.speed - 22 * dt);
      this.copDistance = Math.max(1.5, this.copDistance - 6 * dt);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.16);
      if (this.scrapeTimer <= 0) {
        const railOffset = this.laneX < 0 ? -7.2 : 7.2;
        const inwardSign = this.laneX < 0 ? 1 : -1;
        const sx = h.axis === 'ns' ? roadCenter + h.rx * railOffset : this.worldX;
        const sz = h.axis === 'ew' ? roadCenter + h.rz * railOffset : this.worldZ;
        this.fx.spawnRailScrape(sx, 0.52, sz, this.speed, h.fx, h.fz, h.rx * inwardSign, h.rz * inwardSign);
        this.scrapeTimer = 0.032;
      }
    }

    // Visual body roll, yaw & pitch
    const steerRatio = this.laneVX / maxLatSpeed;
    this.playerRoll += (-steerRatio * 0.07 - this.playerRoll) * Math.min(1, dt * 10);
    this.carYaw = h.yaw - steerRatio * 0.10;
    const targetPitch = this.nitroActive ? 0.028 : this.keys.down ? -0.032 : 0;
    this.playerPitch += (targetPitch - this.playerPitch) * Math.min(1, dt * 7);

    const suspBounce = Math.sin(this.sirenClock * 36) * 0.008 * (this.speed / 45);
    this.playerCar.position.set(this.worldX, suspBounce, this.worldZ);
    this.playerCar.rotation.set(this.playerPitch, this.carYaw, this.playerRoll);

    // Record pursuit breadcrumbs for police cars to follow around corners!
    this._recordTrail();

    // Rear tire smoke on sharp swerves or braking
    this.smokeTimer -= dt;
    if ((Math.abs(steerRatio) > 0.68 || this.keys.down) && this.smokeTimer <= 0) {
      const rx = this.worldX - h.fx * 1.48;
      const rz = this.worldZ - h.fz * 1.48;
      this.fx.spawnTireSmoke(rx - h.rx * 0.88, rz - h.rz * 0.88, this.speed);
      this.fx.spawnTireSmoke(rx + h.rx * 0.88, rz + h.rz * 0.88, this.speed);
      this.smokeTimer = 0.04;
    }

    this._spinWheels(this.playerCar, this.speed, dt);

    // Scoring & distance
    this.distance += distDelta;
    this.score += distDelta * 2.5 * (this.nitroActive ? 1.5 : 1);
    const mph = Math.round(this.speed * 2.24);
    if (mph > this.topSpeedMph) this.topSpeedMph = mph;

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

    // Spawn oncoming obstacles & gold coin rows along current avenue!
    const spacingUnits = Math.max(30, 44 - progression * 11);
    this.spawnDistAccum += distDelta;
    if (this.spawnDistAccum >= spacingUnits) {
      this.spawnDistAccum = 0;
      this._spawnObstacleAhead(142);
    }

    this.coinSpawnAccum += distDelta;
    if (this.coinSpawnAccum >= 52) {
      this.coinSpawnAccum = 0;
      this._spawnCoinRowAhead(126, 3 + Math.floor(Math.random() * 3));
    }

    this._updateCoins(dt, h);

    if (this._updateObstaclesAndCollisions(dt, h)) {
      return;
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

    this._emitHudUpdate(mph, copCloseness, dt);
  }

  /**
   * Starts a true geometric Bezier 90-degree corner drift strictly on the paved intersection asphalt!
   * ZERO teleporting — exits directly onto the real perpendicular city avenue!
   */
  _beginIntersectionTurn(dir, interX, interZ, interKey) {
    this.lastTurnInterKey = interKey;
    this.queuedTurn = 0;

    const oldH = HEADINGS[this.headingIdx];
    const newHeadingIdx = (this.headingIdx + dir + 4) % 4;
    const newH = HEADINGS[newHeadingIdx];
    const newRoadGridIdx = worldToNearestGridIndex(newH.axis === 'ns' ? interX : interZ);

    const targetLaneX = dir > 0 ? LANES[2] : LANES[1];
    const exitDist = 8.4;
    const endX = interX + newH.fx * exitDist + newH.rx * targetLaneX;
    const endZ = interZ + newH.fz * exitDist + newH.rz * targetLaneX;

    const ctrlX = interX + newH.rx * (targetLaneX * 0.25);
    const ctrlZ = interZ + newH.rz * (targetLaneX * 0.25);

    const startYaw = oldH.yaw;
    const endYaw = startYaw - dir * Math.PI * 0.5;

    this.turning = {
      dir,
      progress: 0,
      duration: Math.max(0.42, Math.min(0.68, 22 / Math.max(this.speed, 28))),
      startX: this.worldX,
      startZ: this.worldZ,
      ctrlX,
      ctrlZ,
      endX,
      endZ,
      startYaw,
      endYaw,
      newHeadingIdx,
      newRoadGridIdx,
      targetLaneX
    };

    this.score += 500;
    this.nitro = Math.min(100, this.nitro + 28);
    this.copDistance = Math.min(28, this.copDistance + 7);
  }

  _updateIntersectionTurn(dt) {
    const turn = this.turning;
    turn.progress = Math.min(1, turn.progress + dt / turn.duration);
    const t = turn.progress;
    const inv = 1 - t;

    // Exact quadratic Bezier position strictly on paved intersection asphalt
    this.worldX = inv * inv * turn.startX + 2 * inv * t * turn.ctrlX + t * t * turn.endX;
    this.worldZ = inv * inv * turn.startZ + 2 * inv * t * turn.ctrlZ + t * t * turn.endZ;

    // Tangent direction along Bezier + juicy rear-wheel drift slip angle
    const tx = 2 * inv * (turn.ctrlX - turn.startX) + 2 * t * (turn.endX - turn.ctrlX);
    const tz = 2 * inv * (turn.ctrlZ - turn.startZ) + 2 * t * (turn.endZ - turn.ctrlZ);
    const tangentYaw = Math.atan2(-tx, -tz);
    const driftSlip = -turn.dir * Math.sin(t * Math.PI) * 0.26;
    this.carYaw = tangentYaw + driftSlip;
    this.playerRoll = turn.dir * Math.sin(t * Math.PI) * 0.11;

    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0.015, this.carYaw, this.playerRoll);

    this._recordTrail();
    this._spinWheels(this.playerCar, this.speed, dt);

    // Heavy billowing tire smoke from drifting rear wheels!
    this.smokeTimer -= dt;
    if (this.smokeTimer <= 0) {
      const fx = -Math.sin(this.carYaw);
      const fz = -Math.cos(this.carYaw);
      const rx = Math.cos(this.carYaw);
      const rz = -Math.sin(this.carYaw);
      const rearX = this.worldX - fx * 1.45;
      const rearZ = this.worldZ - fz * 1.45;
      this.fx.spawnTireSmoke(rearX - rx * 0.82, rearZ - rz * 0.82, this.speed * 0.45);
      this.fx.spawnTireSmoke(rearX + rx * 0.82, rearZ + rz * 0.82, this.speed * 0.45);
      this.smokeTimer = 0.025;
    }

    // Distance & police follow smoothly around the real corner behind us!
    this.distance += this.speed * dt;
    this._updatePursuingCops(dt);

    const mph = Math.round(this.speed * 2.24);
    const copCloseness = THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1);
    this.sound.update(dt, {
      active: true,
      speedRatio: THREE.MathUtils.clamp((this.speed - 20) / 65, 0, 1),
      copCloseness,
      steerIntensity: 0.96,
      nitroActive: this.nitroActive,
      busted: false
    });
    this._emitHudUpdate(mph, copCloseness, dt);

    // Complete turn cleanly onto the REAL perpendicular street (ZERO teleporting!)
    if (t >= 1) {
      this.headingIdx = turn.newHeadingIdx;
      this.roadGridIdx = turn.newRoadGridIdx;
      this.laneX = turn.targetLaneX;
      this.laneVX = 0;
      this.carYaw = HEADINGS[this.headingIdx].yaw;
      this.turning = null;

      // Seed fresh oncoming obstacles & coin trail down the new avenue ahead!
      this.spawnDistAccum = 0;
      this.coinSpawnAccum = 0;
      this._spawnObstacleAhead(72, 1);
      this._spawnCoinRowAhead(46, 4);
      this._spawnObstacleAhead(136, 2);
    }
  }

  _updateCoins(dt, h) {
    if (this.coinStreakTimer > 0) {
      this.coinStreakTimer -= dt;
      if (this.coinStreakTimer <= 0) this.coinStreak = 0;
    }

    for (let i = this.coins.length - 1; i >= 0; i--) {
      const coin = this.coins[i];
      coin.rotation.y += dt * 3.4;
      coin.position.y = 0.85 + Math.sin(this.sirenClock * 4.2 + coin.userData.phase) * 0.14;

      const relX = coin.position.x - this.worldX;
      const relZ = coin.position.z - this.worldZ;
      const distSq = relX * relX + relZ * relZ;

      if (distSq > 210 * 210) {
        this.scene.remove(coin);
        this.coins.splice(i, 1);
        continue;
      }

      const along = relX * h.fx + relZ * h.fz;
      const across = Math.abs(relX * h.rx + relZ * h.rz);

      // Generous satisfying coin pickup radius!
      if (across < 1.65 && Math.abs(along) < 2.35) {
        this.runCoins += 1;
        this.totalCoins += 1;
        this.score += 50;
        this.nitro = Math.min(100, this.nitro + 5);
        this.coinStreak += 1;
        this.coinStreakTimer = 1.6;
        this.sound.playCoin(this.coinStreak);
        this._saveProgress();

        // Crisp golden sparkle pop on pickup
        this.fx.spawnSparks(coin.position.x, 0.9, coin.position.z, 7, {
          speedMin: 3,
          speedMax: 8,
          upMin: 2,
          upMax: 6,
          biasZ: 0,
          lifeMin: 0.18,
          lifeMax: 0.36
        });

        this.scene.remove(coin);
        this.coins.splice(i, 1);
        // Immediately refresh HUD coin count so pickups feel instant!
        this.hudAccum = 1;
        continue;
      }

      if (along < -28 && coin.userData.headingIdx === this.headingIdx) {
        this.scene.remove(coin);
        this.coins.splice(i, 1);
      }
    }
  }

  _recordTrail() {
    const dx = this.worldX - this.lastTrailX;
    const dz = this.worldZ - this.lastTrailZ;
    if (dx * dx + dz * dz >= 3.2) {
      this.playerTrail.push({ x: this.worldX, z: this.worldZ, yaw: this.carYaw });
      this.lastTrailX = this.worldX;
      this.lastTrailZ = this.worldZ;
      if (this.playerTrail.length > 60) {
        this.playerTrail.shift();
      }
    }
  }

  _sampleTrailBack(metersBack) {
    if (this.playerTrail.length === 0) {
      const h = HEADINGS[this.headingIdx];
      return { x: this.worldX - h.fx * metersBack, z: this.worldZ - h.fz * metersBack, yaw: h.yaw };
    }
    let acc = 0;
    let prevX = this.worldX;
    let prevZ = this.worldZ;
    for (let i = this.playerTrail.length - 1; i >= 0; i--) {
      const pt = this.playerTrail[i];
      const seg = Math.hypot(prevX - pt.x, prevZ - pt.z);
      if (acc + seg >= metersBack && seg > 0.001) {
        const frac = (metersBack - acc) / seg;
        return {
          x: prevX + (pt.x - prevX) * frac,
          z: prevZ + (pt.z - prevZ) * frac,
          yaw: pt.yaw
        };
      }
      acc += seg;
      prevX = pt.x;
      prevZ = pt.z;
    }
    return this.playerTrail[0];
  }

  _updatePursuingCops(dt) {
    // Gradual, earned Wanted Level escalation as you outrun the law:
    // 1★ Cops (0m+) -> 2★ Tank (900m+) -> 3★ Helicopter (2000m+) -> 4★ FBI SUV (3400m+) -> 5★ SWAT Truck (5000m+)
    const prevWanted = this.wantedLevel;
    let nextWanted = 1;
    if (this.distance >= 5000) nextWanted = 5;
    else if (this.distance >= 3400) nextWanted = 4;
    else if (this.distance >= 2000) nextWanted = 3;
    else if (this.distance >= 900) nextWanted = 2;
    this.wantedLevel = Math.max(prevWanted, nextWanted);

    const t = THREE.MathUtils.clamp(this.copDistance / 28, 0, 1);
    // Row 1: BOTH Police Cruisers tight behind your rear bumper (4.6m..5.9m)
    const copBack = 4.6 + t * 1.3;
    const pt = this._sampleTrailBack(copBack);
    const rx = Math.cos(pt.yaw);
    const rz = -Math.sin(pt.yaw);
    const sway = Math.sin(this.sirenClock * 1.2) * 0.36;

    const leadTargetX = pt.x + rx * (-2.35 + sway);
    const leadTargetZ = pt.z + rz * (-2.35 + sway);
    const wingTargetX = pt.x + rx * (2.35 + sway);
    const wingTargetZ = pt.z + rz * (2.35 + sway);

    const followRate = Math.min(1, dt * 6.0);
    const rotRate = Math.min(1, dt * 7.2);

    this.copLead.position.x += (leadTargetX - this.copLead.position.x) * followRate;
    this.copLead.position.z += (leadTargetZ - this.copLead.position.z) * followRate;
    this.copLead.rotation.y += shortestAngleDelta(this.copLead.rotation.y, pt.yaw) * rotRate;

    this.copWing.position.x += (wingTargetX - this.copWing.position.x) * followRate;
    this.copWing.position.z += (wingTargetZ - this.copWing.position.z) * followRate;
    this.copWing.rotation.y += shortestAngleDelta(this.copWing.rotation.y, pt.yaw) * rotRate;

    this._spinWheels(this.copLead, this.speed, dt);
    this._spinWheels(this.copWing, this.speed, dt);

    // Row 2 Center (9.1m..10.4m back — 100% INSIDE the chase camera frame!): Military M1A2 Tank joins at 160m+!
    if (this.wantedLevel >= 2) {
      const tankPt = this._sampleTrailBack(9.1 + t * 1.3);
      const tRx = Math.cos(tankPt.yaw);
      const tRz = -Math.sin(tankPt.yaw);
      const tankSway = Math.sin(this.sirenClock * 0.7) * 0.35;
      const tx = tankPt.x + tRx * tankSway;
      const tz = tankPt.z + tRz * tankSway;

      if (!this.tankUnit.visible) {
        const spawnPt = this._sampleTrailBack(22);
        this.tankUnit.position.set(spawnPt.x, 0, spawnPt.z);
        this.tankUnit.rotation.set(0, spawnPt.yaw, 0);
        this.tankUnit.visible = true;
      }

      this.tankUnit.position.x += (tx - this.tankUnit.position.x) * Math.min(1, dt * 4.2);
      this.tankUnit.position.z += (tz - this.tankUnit.position.z) * Math.min(1, dt * 4.2);
      this.tankUnit.rotation.y += shortestAngleDelta(this.tankUnit.rotation.y, tankPt.yaw) * Math.min(1, dt * 5.0);

      // Rotate the 120mm cannon turret to track your getaway car!
      const dxP = this.worldX - this.tankUnit.position.x;
      const dzP = this.worldZ - this.tankUnit.position.z;
      const desiredWorldYaw = Math.atan2(-dxP, -dzP);
      const relTurretYaw = shortestAngleDelta(this.tankUnit.rotation.y, desiredWorldYaw);
      this.tankUnit.userData.turret.rotation.y += (relTurretYaw - this.tankUnit.userData.turret.rotation.y) * Math.min(1, dt * 4.2);

      // Animate caterpillar track tread texture & road wheels!
      if (this.tankUnit.userData.trackTex) {
        this.tankUnit.userData.trackTex.offset.y -= this.speed * dt * 0.45;
      }
      this._spinWheels(this.tankUnit, this.speed * 0.85, dt);
    }

    // Overhead Air Support (24m AHEAD, 11.8m HIGH, +/-5.5m sway — ALWAYS clearly visible in upper screen!): Helicopter joins at 340m+!
    if (this.wantedLevel >= 3) {
      const h = HEADINGS[this.headingIdx];
      const sideSway = Math.sin(this.sirenClock * 0.55) * 5.6;
      const heliTargetX = this.worldX + h.fx * 24 + h.rx * sideSway;
      const heliTargetZ = this.worldZ + h.fz * 24 + h.rz * sideSway;
      const heliTargetY = 11.8 + Math.sin(this.sirenClock * 1.05) * 1.1;

      if (!this.heliUnit.visible) {
        this.heliUnit.position.set(heliTargetX - h.fx * 34, 26, heliTargetZ - h.fz * 34);
        this.heliUnit.rotation.set(0, this.carYaw, 0);
        this.heliUnit.visible = true;
        this.heliSpot.visible = true;
      }

      this.heliUnit.position.x += (heliTargetX - this.heliUnit.position.x) * Math.min(1, dt * 3.4);
      this.heliUnit.position.y += (heliTargetY - this.heliUnit.position.y) * Math.min(1, dt * 2.8);
      this.heliUnit.position.z += (heliTargetZ - this.heliUnit.position.z) * Math.min(1, dt * 3.4);
      // Angle the chopper slightly sideways-ahead so its sleek fuselage, AIR-1 markings & searchlight show dramatically!
      const heliYaw = this.carYaw + Math.cos(this.sirenClock * 0.55) * 0.35;
      this.heliUnit.rotation.y += shortestAngleDelta(this.heliUnit.rotation.y, heliYaw) * Math.min(1, dt * 3.6);
      this.heliUnit.rotation.x = -0.14;
      this.heliUnit.rotation.z = -Math.cos(this.sirenClock * 0.55) * 0.18;

      this.heliUnit.userData.mainRotor.rotation.y += dt * 36;
      this.heliUnit.userData.tailRotor.rotation.x += dt * 52;

      // Aim volumetric Nightsun searchlight cone & bright ground spotlight disc directly onto your car!
      const spotX = this.worldX + Math.sin(this.sirenClock * 1.8) * 1.0;
      const spotZ = this.worldZ + Math.cos(this.sirenClock * 1.4) * 1.0;
      this.heliSpot.position.set(spotX, 0.045, spotZ);
      this.heliUnit.userData.searchHub.lookAt(spotX, 0.25, spotZ);
    }

    // Row 2 Left Flank (8.6m..9.8m back — 100% VISIBLE beside Tank & Police!): FBI Tactical SUV joins at 540m+!
    if (this.wantedLevel >= 4) {
      const fbiPt = this._sampleTrailBack(8.6 + t * 1.2);
      const fRx = Math.cos(fbiPt.yaw);
      const fRz = -Math.sin(fbiPt.yaw);
      const fx = fbiPt.x + fRx * (-4.25 + Math.sin(this.sirenClock * 1.5) * 0.22);
      const fz = fbiPt.z + fRz * (-4.25 + Math.sin(this.sirenClock * 1.5) * 0.22);

      if (!this.fbiUnit.visible) {
        const spawnPt = this._sampleTrailBack(24);
        this.fbiUnit.position.set(spawnPt.x, 0, spawnPt.z);
        this.fbiUnit.rotation.set(0, spawnPt.yaw, 0);
        this.fbiUnit.visible = true;
      }

      this.fbiUnit.position.x += (fx - this.fbiUnit.position.x) * Math.min(1, dt * 5.4);
      this.fbiUnit.position.z += (fz - this.fbiUnit.position.z) * Math.min(1, dt * 5.4);
      this.fbiUnit.rotation.y += shortestAngleDelta(this.fbiUnit.rotation.y, fbiPt.yaw) * rotRate;
      this._spinWheels(this.fbiUnit, this.speed, dt);
    }

    // Row 2 Right Flank (8.9m..10.1m back — 100% VISIBLE beside Tank & Police!): SWAT BearCat joins at 760m+!
    if (this.wantedLevel >= 5) {
      const swatPt = this._sampleTrailBack(8.9 + t * 1.2);
      const sRx = Math.cos(swatPt.yaw);
      const sRz = -Math.sin(swatPt.yaw);
      const sx = swatPt.x + sRx * (4.25 - Math.sin(this.sirenClock * 1.3) * 0.22);
      const sz = swatPt.z + sRz * (4.25 - Math.sin(this.sirenClock * 1.3) * 0.22);

      if (!this.swatUnit.visible) {
        const spawnPt = this._sampleTrailBack(26);
        this.swatUnit.position.set(spawnPt.x, 0, spawnPt.z);
        this.swatUnit.rotation.set(0, spawnPt.yaw, 0);
        this.swatUnit.visible = true;
      }

      this.swatUnit.position.x += (sx - this.swatUnit.position.x) * Math.min(1, dt * 4.8);
      this.swatUnit.position.z += (sz - this.swatUnit.position.z) * Math.min(1, dt * 4.8);
      this.swatUnit.rotation.y += shortestAngleDelta(this.swatUnit.rotation.y, swatPt.yaw) * Math.min(1, dt * 5.8);
      this._spinWheels(this.swatUnit, this.speed, dt);
    }

    // Strictly prevent any phasing between police cars, tank, FBI, SWAT, or your car!
    this._resolveCarCollisions(!this.turning);
  }

  _updateObstaclesAndCollisions(dt, h) {
    const playerHalfW = 0.88;
    const playerHalfD = 1.98;

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];

      // Flash warning lamps on low stoplights & barricades
      for (const fp of obs.userData.flashParts) {
        const pulse = fp.kind === 'red'
          ? 0.55 + 0.45 * Math.sin(this.sirenClock * 11 + i)
          : 0.5 + 0.5 * Math.sin(this.sirenClock * 8 + i);
        fp.mat.emissiveIntensity = 1.8 + pulse * 4.8;
        fp.sprite.material.opacity = 0.35 + pulse * 0.65;
      }

      // Project relative vector onto player's current avenue (along & across)
      const relX = obs.position.x - this.worldX;
      const relZ = obs.position.z - this.worldZ;
      const distSq = relX * relX + relZ * relZ;

      // Clean up far-away obstacles left behind on old streets
      if (distSq > 220 * 220) {
        this.scene.remove(obs);
        this.obstacles.splice(i, 1);
        continue;
      }

      const along = relX * h.fx + relZ * h.fz; // positive = ahead, negative = behind
      const across = Math.abs(relX * h.rx + relZ * h.rz);

      const hitW = playerHalfW + obs.userData.halfWidth;
      const hitD = playerHalfD + obs.userData.halfDepth;

      if (across < hitW && Math.abs(along) < hitD) {
        this._triggerBust(`You hit ${obs.userData.label} and the cops caught you!`, obs);
        return true;
      }

      // Remove obstacles well behind us on the same street
      if (along < -32 && obs.userData.headingIdx === this.headingIdx) {
        this.scene.remove(obs);
        this.obstacles.splice(i, 1);
      }
    }
    return false;
  }

  _updateBusting(dt) {
    this.bustTimer += dt;
    const h = HEADINGS[this.headingIdx];

    // Rapidly skid player car to a halt in true world space
    this.speed = Math.max(0, this.speed - 38 * dt);
    this.worldX += h.fx * this.speed * dt;
    this.worldZ += h.fz * this.speed * dt;
    this._spinWheels(this.playerCar, this.speed, dt);

    this.carYaw += this.playerSpinVel * dt;
    this.playerSpinVel *= Math.max(0, 1 - dt * 2.4);
    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0, this.carYaw, 0);

    // Keep the smashed front hood actively burning while police box you in!
    if (this.heliUnit && this.heliUnit.visible) {
      this.heliUnit.userData.mainRotor.rotation.y += dt * 32;
      this.heliUnit.userData.tailRotor.rotation.x += dt * 44;
      this.heliUnit.userData.searchHub.lookAt(this.worldX, 0.5, this.worldZ);
      this.heliSpot.position.set(this.worldX, 0.045, this.worldZ);
    }

    if (this.crashOnFire) {
      const fx = -Math.sin(this.carYaw);
      const fz = -Math.cos(this.carYaw);
      this.fx.emitWreckFire(this.worldX + fx * 1.45, this.worldZ + fz * 1.45, dt);
    }

    // Animate launched obstacle flying & bouncing in world space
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
      }
    }

    // Smart NON-CLIPPING police box-in relative to current heading (F, R)!
    const leftClear = this.laneX - (-ROAD_HALF_WIDTH);
    const rightClear = ROAD_HALF_WIDTH - this.laneX;

    let leadLat, leadBack, leadYawOff;
    let wingLat, wingBack, wingYawOff;

    if (leftClear >= 3.4 && rightClear >= 3.4) {
      leadLat = -3.45;
      leadBack = 2.6;
      leadYawOff = -0.32;
      wingLat = 3.45;
      wingBack = 2.6;
      wingYawOff = 0.32;
    } else if (rightClear >= leftClear) {
      leadLat = 3.55;
      leadBack = 1.8;
      leadYawOff = 0.32;
      wingLat = 1.2;
      wingBack = 6.6;
      wingYawOff = -0.18;
    } else {
      leadLat = -3.55;
      leadBack = 1.8;
      leadYawOff = -0.32;
      wingLat = -1.2;
      wingBack = 6.6;
      wingYawOff = 0.18;
    }

    const leadTargetX = this.worldX - h.fx * leadBack + h.rx * leadLat;
    const leadTargetZ = this.worldZ - h.fz * leadBack + h.rz * leadLat;
    const wingTargetX = this.worldX - h.fx * wingBack + h.rx * wingLat;
    const wingTargetZ = this.worldZ - h.fz * wingBack + h.rz * wingLat;

    this.copLead.position.x += (leadTargetX - this.copLead.position.x) * Math.min(1, dt * 3.4);
    this.copLead.position.z += (leadTargetZ - this.copLead.position.z) * Math.min(1, dt * 3.4);
    this.copLead.rotation.y += shortestAngleDelta(this.copLead.rotation.y, h.yaw + leadYawOff) * Math.min(1, dt * 3.5);

    this.copWing.position.x += (wingTargetX - this.copWing.position.x) * Math.min(1, dt * 3.1);
    this.copWing.position.z += (wingTargetZ - this.copWing.position.z) * Math.min(1, dt * 3.1);
    this.copWing.rotation.y += shortestAngleDelta(this.copWing.rotation.y, h.yaw + wingYawOff) * Math.min(1, dt * 3.2);

    // Strictly guarantee ZERO phasing between wrecked car & police cruisers!
    this._resolveCarCollisions(true);

    this._spinWheels(this.copLead, this.speed + 5, dt);
    this._spinWheels(this.copWing, this.speed + 5, dt);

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

    this._emitHudUpdate(Math.round(this.speed * 2.24), 1, dt);

    if (this.bustTimer >= 1.55) {
      this.state = 'gameover';
      const finalScore = Math.floor(this.score);
      const isNewBest = finalScore > this.bestScore;
      if (isNewBest) {
        this.bestScore = finalScore;
      }
      this._saveProgress();

      if (this.callbacks.onGameOver) {
        this.callbacks.onGameOver({
          reason: this.bustedReason,
          score: finalScore,
          bestScore: this.bestScore,
          isNewBest,
          distanceKm: (this.distance / 1000).toFixed(2),
          topSpeedMph: this.topSpeedMph,
          runCoins: this.runCoins,
          totalCoins: this.totalCoins
        });
      }
    }
  }

  _updateGameOver(dt) {
    if (this.heliUnit && this.heliUnit.visible) {
      this.heliUnit.userData.mainRotor.rotation.y += dt * 32;
      this.heliUnit.userData.tailRotor.rotation.x += dt * 44;
      this.heliUnit.userData.searchHub.lookAt(this.worldX, 0.5, this.worldZ);
      this.heliSpot.position.set(this.worldX, 0.045, this.worldZ);
    }

    if (this.crashOnFire) {
      const fx = -Math.sin(this.carYaw);
      const fz = -Math.cos(this.carYaw);
      this.fx.emitWreckFire(this.worldX + fx * 1.45, this.worldZ + fz * 1.45, dt);
    }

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

    for (const cop of [this.copLead, this.copWing, this.heliUnit, this.fbiUnit, this.swatUnit]) {
      if (!cop || !cop.userData.redBeaconMat) continue;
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

    const copCloseness = this.spectateActive
      ? 0
      : this.state === 'playing'
        ? THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1)
        : this.state === 'busting' || this.state === 'gameover'
          ? 1
          : 0.25;

    if (this.callbacks.onSirenFlash) {
      this.callbacks.onSirenFlash(flash, copCloseness);
    }
  }

  _spinWheels(car, speed, dt) {
    const rot = speed * dt * 2.6;
    for (const w of car.userData.wheels) {
      w.rotation.x -= rot;
    }
  }

  _updateCamera(dt) {
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 2.2);
    const sx = (Math.random() - 0.5) * this.shakeIntensity;
    const sy = (Math.random() - 0.5) * this.shakeIntensity;

    const targetFov = this.nitroActive ? 75 : 66;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();

    if (this.garageOpen || this.state === 'title') {
      // Smooth 360-degree rolling showroom orbit around the car as it circles the Central Water Fountain avenues!
      const a = this.carYaw + this.sirenClock * 0.42;
      this.camera.position.set(this.worldX + Math.sin(a) * 6.6, 2.25, this.worldZ + Math.cos(a) * 6.6);
      this.camera.lookAt(this.worldX, 0.85, this.worldZ);
      return;
    }

    if (this.state === 'busting' || this.state === 'gameover') {
      const orbit = this.cameraYaw + Math.min(0.65, this.bustTimer * 0.45);
      const camX = this.worldX + Math.sin(orbit) * 11.2 + sx;
      const camZ = this.worldZ + Math.cos(orbit) * 11.2;
      this.camera.position.lerp(new THREE.Vector3(camX, 4.3 + sy, camZ), Math.min(1, dt * 4.5));
      this.camera.lookAt(this.worldX, 0.95, this.worldZ);
      return;
    }

    // Smoothly orbit cameraYaw right behind the car's REAL heading (full smooth 90-degree turn!)
    const targetYaw = this.turning ? this.carYaw : HEADINGS[this.headingIdx].yaw;
    const yawRate = this.turning ? 8.5 : 7.0;
    this.cameraYaw += shortestAngleDelta(this.cameraYaw, targetYaw) * Math.min(1, dt * yawRate);

    const fx = -Math.sin(this.cameraYaw);
    const fz = -Math.cos(this.cameraYaw);
    // Wide cinematic pursuit framing so BOTH rows behind you (Police + Tank + FBI + SWAT) AND the Helicopter ahead stay 100% visible!
    const baseDist = this.nitroActive ? 18.6 : 17.8;

    const desiredX = this.worldX - fx * baseDist + sx;
    const desiredZ = this.worldZ - fz * baseDist;

    this.camera.position.x += (desiredX - this.camera.position.x) * Math.min(1, dt * 11);
    this.camera.position.y += (5.45 - this.camera.position.y) * Math.min(1, dt * 6) + sy;
    this.camera.position.z += (desiredZ - this.camera.position.z) * Math.min(1, dt * 11);

    this.camera.lookAt(
      this.worldX + fx * 9.5,
      1.35,
      this.worldZ + fz * 9.5
    );
  }

  _emitHudUpdate(mph, copCloseness, dt = 0.016) {
    if (!this.callbacks.onHudUpdate) return;
    // Throttle DOM updates to ~15 Hz to keep the 3D render loop silky-smooth
    this.hudAccum += dt;
    if (this.hudAccum < 0.065) return;
    this.hudAccum = 0;

    this.callbacks.onHudUpdate({
      score: Math.floor(this.score),
      bestScore: Math.max(this.bestScore, Math.floor(this.score)),
      distanceKm: (this.distance / 1000).toFixed(2),
      coins: this.totalCoins,
      runCoins: this.runCoins,
      speedMph: mph,
      nitro: Math.round(this.nitro),
      copDistance: Math.max(0, Math.round(this.copDistance)),
      copCloseness,
      wantedLevel: this.wantedLevel,
      mapState: {
        x: this.worldX,
        z: this.worldZ,
        yaw: this.carYaw,
        cop1X: this.copLead.position.x,
        cop1Z: this.copLead.position.z,
        cop2X: this.copWing.position.x,
        cop2Z: this.copWing.position.z,
        tank: this.tankUnit && this.tankUnit.visible ? { x: this.tankUnit.position.x, z: this.tankUnit.position.z } : null,
        heli: this.heliUnit && this.heliUnit.visible ? { x: this.heliUnit.position.x, z: this.heliUnit.position.z } : null,
        fbi: this.fbiUnit && this.fbiUnit.visible ? { x: this.fbiUnit.position.x, z: this.fbiUnit.position.z } : null,
        swat: this.swatUnit && this.swatUnit.visible ? { x: this.swatUnit.position.x, z: this.swatUnit.position.z } : null
      }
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
