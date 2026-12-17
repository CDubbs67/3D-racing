import * as THREE from 'three';
import { SoundEngine } from './audio.js';
import { CAR_CATALOG, getCarSpec } from './cars.js';
import { BLOCK_SIZE, CityGridStreamer } from './cityGrid.js';
import { EffectsManager } from './effects.js';
import { createCoinMesh, createObstacle, createPlayerCar, createPoliceCar } from './models.js';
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

    // True 2D World-Space Position & Grid Heading (ZERO teleporting!)
    this.headingIdx = 0; // 0=N, 1=E, 2=S, 3=W
    this.roadGridIdx = 0; // Grid index of current street centerline (gx for NS, gz for EW)
    this.worldX = LANES[1];
    this.worldZ = -20;
    this.laneX = LANES[1];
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

    // Police pursuit state & breadcrumb trail so cops physically follow around corners!
    this.copDistance = 16;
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

    this._initRenderer();
    this._initScene();
    this.fx = new EffectsManager(this.scene);
    this.city = new CityGridStreamer(this.scene);
    this.city.update(this.worldX, this.worldZ);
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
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
      // Reset any crashed wreck, fire, smoke & obstacles so the Garage always showcases a clean moving car!
      this.fx.clear();
      this.crashOnFire = false;
      for (const obs of this.obstacles) this.scene.remove(obs);
      this.obstacles = [];
      for (const coin of this.coins) this.scene.remove(coin);
      this.coins = [];

      this.headingIdx = 0;
      this.roadGridIdx = 0;
      this.laneX = 0;
      this.worldX = 0;
      this.worldZ = -22;
      this.carYaw = 0;
      this.cameraYaw = 0;
      this.playerRoll = 0;
      this.playerPitch = 0;
      this.playerSpinVel = 0;

      this._swapPlayerCarMesh(this.selectedCarId);
      this.playerCar.position.set(this.worldX, 0, this.worldZ);
      this.playerCar.rotation.set(0, 0, 0);

      // Keep police cruisers neatly cruising well behind during showroom preview
      this.copLead.position.set(-2.4, 0, this.worldZ + 18);
      this.copLead.rotation.set(0, 0, 0);
      this.copWing.position.set(2.4, 0, this.worldZ + 18);
      this.copWing.rotation.set(0, 0, 0);
      this.city.update(this.worldX, this.worldZ);
    } else {
      // Restore equipped car when closing garage
      this._swapPlayerCarMesh(this.selectedCarId);
    }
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

    // Start cleanly mid-block heading North (-Z) toward the first 4-way intersection at z = -108
    this.headingIdx = 0;
    this.roadGridIdx = 0;
    this.laneX = LANES[1];
    this.laneVX = 0;
    this.worldX = this.laneX;
    this.worldZ = -22;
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

    this.city.update(this.worldX, this.worldZ);

    // Spawn initial obstacles & golden coin trails cleanly on the road!
    this._spawnObstacleAhead(58, 1, 'cone');
    this._spawnCoinRowAhead(34, 4);
    this._spawnObstacleAhead(132, 1, 'low_stoplight');
    this._spawnCoinRowAhead(86, 5);
    this._spawnObstacleAhead(168, 1, 'trash');

    if (this.callbacks.onStateChange) {
      this.callbacks.onStateChange('playing');
    }
  }

  /**
   * Spawns a curved/straight line of 3-5 collectible spinning 3D gold coins in a clear open lane ahead!
   */
  _spawnCoinRowAhead(distAhead = 110, count = 4) {
    const h = HEADINGS[this.headingIdx];
    const center = this.roadGridIdx * BLOCK_SIZE;
    const baseX = h.axis === 'ns' ? center : this.worldX;
    const baseZ = h.axis === 'ew' ? center : this.worldZ;

    // Pick a lane that isn't directly blocked by an obstacle near distAhead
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

      // Skip placing a coin right inside an obstacle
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
   * automatically skipping intersection boxes so every 4-way corner stays clean for turning!
   */
  _spawnObstacleAhead(distAhead = 128, forcedCount = null, forcedType = null) {
    const h = HEADINGS[this.headingIdx];
    const center = this.roadGridIdx * BLOCK_SIZE;

    const baseX = h.axis === 'ns' ? center : this.worldX;
    const baseZ = h.axis === 'ew' ? center : this.worldZ;

    const spawnX = baseX + h.fx * distAhead;
    const spawnZ = baseZ + h.fz * distAhead;

    // Never spawn inside a 4-way intersection (+/- 16m around every integer grid line!)
    const alongCoord = h.axis === 'ns' ? spawnZ : spawnX;
    const nearestInter = Math.round(alongCoord / BLOCK_SIZE) * BLOCK_SIZE;
    if (Math.abs(alongCoord - nearestInter) < 16.5) {
      return;
    }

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
    const cars = [this.playerCar, this.copLead, this.copWing];
    // Use generous solid OBB-approximated 2-circle / capsule collision along each car's front & rear halves!
    const getCircles = (car) => {
      const fx = -Math.sin(car.rotation.y);
      const fz = -Math.cos(car.rotation.y);
      return [
        { x: car.position.x + fx * 1.15, z: car.position.z + fz * 1.15, r: 1.24 },
        { x: car.position.x - fx * 1.15, z: car.position.z - fz * 1.15, r: 1.24 }
      ];
    };

    for (let iter = 0; iter < 4; iter++) {
      // 1. Keep BOTH police cruisers strictly outside the player car's solid 2-circle body!
      const pCircles = getCircles(this.playerCar);
      for (const cop of [this.copLead, this.copWing]) {
        const cCircles = getCircles(cop);
        for (const pc of pCircles) {
          for (const cc of cCircles) {
            const dx = cc.x - pc.x;
            const dz = cc.z - pc.z;
            const distSq = dx * dx + dz * dz;
            const minDist = pc.r + cc.r;
            if (distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq) || 0.001;
              const overlap = minDist - dist + 0.05;
              cop.position.x += (dx / dist) * overlap;
              cop.position.z += (dz / dist) * overlap;
            }
          }
        }
      }

      // 2. Keep Lead Cop & Wingman Cop strictly separated from EACH OTHER!
      const c1Circles = getCircles(this.copLead);
      const c2Circles = getCircles(this.copWing);
      for (const a of c1Circles) {
        for (const b of c2Circles) {
          const dx = b.x - a.x;
          const dz = b.z - a.z;
          const distSq = dx * dx + dz * dz;
          const minDist = a.r + b.r + 0.15;
          if (distSq < minDist * minDist) {
            const dist = Math.sqrt(distSq) || 0.001;
            const overlap = (minDist - dist) * 0.55;
            this.copLead.position.x -= (dx / dist) * overlap;
            this.copLead.position.z -= (dz / dist) * overlap;
            this.copWing.position.x += (dx / dist) * overlap;
            this.copWing.position.z += (dz / dist) * overlap;
          }
        }
      }

      // Keep cops cleanly inside current street boundaries when not mid-intersection
      if (clampCopsToRoad) {
        const h = HEADINGS[this.headingIdx];
        const center = this.roadGridIdx * BLOCK_SIZE;
        for (const cop of [this.copLead, this.copWing]) {
          const along = h.axis === 'ns' ? cop.position.z : cop.position.x;
          const nearInter = Math.abs(along - Math.round(along / BLOCK_SIZE) * BLOCK_SIZE) < 12;
          if (!nearInter) {
            if (h.axis === 'ns') {
              cop.position.x = THREE.MathUtils.clamp(cop.position.x, center - ROAD_HALF_WIDTH, center + ROAD_HALF_WIDTH);
            } else {
              cop.position.z = THREE.MathUtils.clamp(cop.position.z, center - ROAD_HALF_WIDTH, center + ROAD_HALF_WIDTH);
            }
          }
        }
      }
    }
    void cars;
  }

  _update(dt) {
    this.sirenClock += dt;
    this._updatePoliceLights();

    if (this.garageOpen) {
      this._updateGarageShowcase(dt);
    } else if (this.state === 'title') {
      this._updateTitlePreview(dt);
    } else if (this.state === 'playing') {
      this._updatePlaying(dt);
    } else if (this.state === 'busting') {
      this._updateBusting(dt);
    } else if (this.state === 'gameover') {
      this._updateGameOver(dt);
    }

    // Keep infinite city grid, sky dome, and directional sun centered around player!
    this.city.update(this.worldX, this.worldZ);
    this.skyDome.position.set(this.worldX, 0, this.worldZ);
    this.sunLight.position.set(this.worldX - 18, 26, this.worldZ - 65);
    this.sunLight.target.position.set(this.worldX, 0, this.worldZ);

    this._updateCamera(dt);
    this.fx.update(dt, this.camera);
  }

  _updateGarageShowcase(dt) {
    const cruiseSpeed = 18;
    this.worldZ -= cruiseSpeed * dt;
    this.worldX = 0;
    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0, 0, 0);

    this.copLead.position.set(-2.4, 0, this.worldZ + 18);
    this.copLead.rotation.set(0, 0, 0);
    this.copWing.position.set(2.4, 0, this.worldZ + 18);
    this.copWing.rotation.set(0, 0, 0);

    this._spinWheels(this.playerCar, cruiseSpeed, dt);
    this._spinWheels(this.copLead, cruiseSpeed, dt);
    this._spinWheels(this.copWing, cruiseSpeed, dt);

    this.sound.update(dt, { active: false, speedRatio: 0, copCloseness: 0, steerIntensity: 0, nitroActive: false, busted: false });
  }

  _updateTitlePreview(dt) {
    const cruiseSpeed = 24;
    this.worldZ -= cruiseSpeed * dt;
    this.laneX = Math.sin(this.sirenClock * 0.55) * 2.5;
    this.worldX = this.laneX;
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

    // Find the upcoming 4-way intersection along our current avenue
    const signedAlong = this.worldX * h.fx + this.worldZ * h.fz;
    const nextInterSigned = Math.ceil((signedAlong - 4.5) / BLOCK_SIZE) * BLOCK_SIZE;
    const distToInter = nextInterSigned - signedAlong; // positive = approaching, 0 = dead center of intersection!

    const interX = h.axis === 'ns' ? this.roadGridIdx * BLOCK_SIZE : nextInterSigned * h.fx;
    const interZ = h.axis === 'ew' ? this.roadGridIdx * BLOCK_SIZE : nextInterSigned * h.fz;
    const interKey = `${Math.round(interX / BLOCK_SIZE)},${Math.round(interZ / BLOCK_SIZE)}`;

    if (distToInter <= -5) {
      this.queuedTurn = 0;
    }

    // Clamp strictly inside the paved 4-lane avenue (IMPOSSIBLE to go off-map or clip a building!)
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
    const roadCenter = this.roadGridIdx * BLOCK_SIZE;
    if (h.axis === 'ns') {
      this.worldX = roadCenter + h.rx * this.laneX;
    } else {
      this.worldZ = roadCenter + h.rz * this.laneX;
    }

    // Trigger a REAL 90-degree corner turn ONLY once the car physically reaches the paved intersection crosswalk!
    if (interKey !== this.lastTurnInterKey && distToInter <= 7.8 && distToInter >= -5.5) {
      let desiredDir = this.queuedTurn;
      if (desiredDir === 0) {
        if (this.keys.left && this.laneX < -2.2) desiredDir = -1;
        else if (this.keys.right && this.laneX > 2.2) desiredDir = 1;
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
    const newRoadGridIdx = Math.round((newH.axis === 'ns' ? interX : interZ) / BLOCK_SIZE);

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
    const t = THREE.MathUtils.clamp(this.copDistance / 28, 0, 1);
    // Keep BOTH police cruisers tight behind your rear bumper (5.0m..7.4m) so they are ALWAYS clearly visible!
    const copBack = 5.0 + t * 2.4;
    const pt = this._sampleTrailBack(copBack);

    const rx = Math.cos(pt.yaw);
    const rz = -Math.sin(pt.yaw);
    const sway = Math.sin(this.sirenClock * 1.2) * 0.45;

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

    // Strictly prevent any phasing between police cars or through the player car!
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

    const targetFov = this.nitroActive ? 74 : 64;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();

    if (this.garageOpen) {
      // Smooth 360-degree rolling showroom orbit around the clean moving car!
      const a = this.sirenClock * 0.45;
      this.camera.position.set(this.worldX + Math.sin(a) * 6.4, 2.25, this.worldZ + Math.cos(a) * 6.4);
      this.camera.lookAt(this.worldX, 0.78, this.worldZ);
      return;
    }

    if (this.state === 'title') {
      const sway = Math.sin(this.sirenClock * 0.3) * 0.24;
      this.camera.position.set(this.worldX * 0.4 + Math.sin(sway) * 4.2, 4.4, this.worldZ + 14.8);
      this.camera.lookAt(this.worldX * 0.5, 1.0, this.worldZ - 14);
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
    const baseDist = this.nitroActive ? 15.8 : 15.2;

    const desiredX = this.worldX - fx * baseDist + sx;
    const desiredZ = this.worldZ - fz * baseDist;

    this.camera.position.x += (desiredX - this.camera.position.x) * Math.min(1, dt * 11);
    this.camera.position.y += (4.55 - this.camera.position.y) * Math.min(1, dt * 6) + sy;
    this.camera.position.z += (desiredZ - this.camera.position.z) * Math.min(1, dt * 11);

    this.camera.lookAt(
      this.worldX + fx * 14,
      1.1,
      this.worldZ + fz * 14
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
