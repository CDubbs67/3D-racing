import * as THREE from 'three';
import { SoundEngine } from './audio.js';
import { CAR_CATALOG, getCarSpec } from './cars.js';
import {
  AVENUE_COORDS,
  CityMap,
  DRIVEWAY_OPENINGS,
  GRID_MAX,
  GRID_MIN,
  HELIPAD_ROOF,
  MAP_DOME,
  PARKING_LOT_DEFS,
  gridIndexToWorld,
  worldToNearestGridIndex
} from './cityMap.js';
import { EffectsManager } from './effects.js';
import { getActiveEvents, onEventsChange, startGlobalEventsPolling, syncGlobalEventsFromServer } from './events.js';
import {
  PICKUP_TYPES,
  animateHumanoidBones,
  createCivilianUnit,
  createCoinMesh,
  createFbiSuvUnit,
  createHelicopterUnit,
  createPlayerCar,
  createPlayerCharacterUnit,
  createPoliceCar,
  createPoliceOfficerUnit,
  createRoadPickupMesh,
  createShieldAuraMesh,
  createSwatTruckUnit,
  createTankUnit,
  poseHumanoidDive,
  poseHumanoidDustAndYell,
  poseHumanoidSeated
} from './models.js';
import { createRealisticSkyTexture, createSpeechBubbleTexture } from './textures.js';

const LANES = [-4.65, -1.55, 1.55, 4.65];
const ROAD_HALF_WIDTH = 6.10;
const CIVILIAN_PLATES = [
  '5KTR-842', '2XLP-917', '8BZV-304', '4NQR-621', '7WJM-195', '3HDS-778',
  '9PKV-412', '6GCT-580', '1VFR-239', '4YBN-964', '8MZX-147', '3CWD-652'
];

// 4 cardinal directions on the infinite city grid
// headingIdx: 0 = North (-Z), 1 = East (+X), 2 = South (+Z), 3 = West (-X)
const HEADINGS = [
  { fx: 0, fz: -1, rx: 1, rz: 0, yaw: 0, axis: 'ns' },
  { fx: 1, fz: 0, rx: 0, rz: 1, yaw: -Math.PI * 0.5, axis: 'ew' },
  { fx: 0, fz: 1, rx: -1, rz: 0, yaw: -Math.PI, axis: 'ns' },
  { fx: -1, fz: 0, rx: 0, rz: -1, yaw: Math.PI * 0.5, axis: 'ew' }
];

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
    this.ownedSet = new Set(this.ownedCars);
    this.activeCarId = this.selectedCarId;
    this.activeStall = null;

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

    // Smoothly orbiting camera yaw matching real 2D heading & turns (plus optional phone touchpad glance!)
    this.cameraYaw = 0;
    this.carLookYawOffset = 0;
    this.carLookPitchOffset = 0;
    this.carLookDragging = false;

    // Optional Intersection Turn State (Bezier curve strictly inside real paved intersection!)
    this.queuedTurn = 0; // -1 = Left, +1 = Right, 0 = Straight
    this.turning = null;
    this.lastTurnInterKey = '';

    // Real 2D Parking-Lot Free-Drive Mode (steal/enter a parked car -> steer, gas & reverse out of the lot onto the avenue!)
    this.freeDriving = false;
    this.freeDriveSpeed = 0;
    this.remergeCooldown = 0;

    // Police pursuit state & escalating Wanted Level (1: Cops -> 2: Tank -> 3: Helicopter -> 4: FBI -> 5: SWAT!)
    this.noPoliceMode = false;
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
    this.pickups = [];
    this.activeEffects = { turbo: 0, shield: 0, magnet: 0, heart: 0, slow: 0, invert: 0, heat: 0 };
    this.lives = 3;
    this.maxLives = 5;
    this.hitInvulnTimer = 0;
    this.smokeTimer = 0;
    this.scrapeTimer = 0;
    this.spawnDistAccum = 0;
    this.coinSpawnAccum = 0;
    this.pickupSpawnAccum = 0;
    this.garageOpen = false;
    this.garageLoopDist = 28;

    // Full 3rd-Person On-Foot Mode (exit car, enter buildings, steal gold/cash, open doors & curtains, climb stairs while cops chase you!)
    this.onFoot = false;
    this.footThirdPerson = true;
    this.insidePortal = null;
    this.doorTransition = null;
    this.insideRooms = [];
    this._clearBuildingCivilians();
    this._syncPlayerCarDriverVisibility();
    this.activeInteractable = null;
    this.lastPromptText = '';
    this.caffeineBoostTimer = 0;
    this.foot = {
      x: 0,
      y: 0.04, // Feet Y elevation (eye height = y + 1.68)
      peakAirY: 0.04,
      z: 0,
      vy: 0,
      onGround: true,
      yaw: 0,
      pitch: 0,
      bobPhase: 0,
      jumpWindup: 0,
      landTimer: 0,
      landPower: 0,
      jumpLeadSign: 1,
      keys: {
        forward: false,
        back: false,
        left: false,
        right: false,
        sprint: false,
        jump: false,
        lookLeft: false,
        lookRight: false,
        lookUp: false,
        lookDown: false
      }
    };
    this.footCops = [];
    this.parkedCarPos = null;

    // Flyable Rooftop Getaway Helicopter (parked on Apex West Tower Helipad at y = 53.12!)
    this.flyingHeli = false;
    this.heli = {
      x: HELIPAD_ROOF.padX,
      y: HELIPAD_ROOF.y,
      z: HELIPAD_ROOF.padZ,
      yaw: 0,
      pitch: 0,
      roll: 0,
      fwdSpeed: 0,
      vy: 0,
      rotorSpeed: 0,
      keys: {
        forward: false,
        back: false,
        left: false,
        right: false,
        up: false,
        down: false
      }
    };
    this.nav = null;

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

    // Downtown City Map
    this.currentMapId = 'downtown';
    this.selectedMapId = 'downtown';
    this.mapCutscene = null;

    this._initRenderer();
    this._initScene();
    this.fx = new EffectsManager(this.scene);

    this.downtownGroup = new THREE.Group();
    this.scene.add(this.downtownGroup);
    this.downtownMap = new CityMap(this.downtownGroup);

    this.city = this.downtownMap;
    this.nav = this.city.getInteriorNav();
    this._unsubEvents = onEventsChange((ev, preferredTheme) => this.applyHolidayEvents(ev, preferredTheme));
    syncGlobalEventsFromServer();
    startGlobalEventsPolling(15000);
    this._initVehicles();

    this.clock = new THREE.Clock();
    this._fpsFrames = 0;
    this._fpsLastTime = performance.now();
    this._boundResize = () => this._onResize();
    this._boundOrient = () => {
      this._onResize();
      setTimeout(() => this._onResize(), 160);
      setTimeout(() => this._onResize(), 360);
    };
    window.addEventListener('resize', this._boundResize);
    window.addEventListener('orientationchange', this._boundOrient);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', this._boundResize);
    }

    this._loop = () => {
      this._animId = requestAnimationFrame(this._loop);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this._update(dt);
      this._render();

      // Lightweight live FPS counter updated 4x/sec (zero per-frame DOM writes!)
      this._fpsFrames++;
      const now = performance.now();
      const elapsed = now - this._fpsLastTime;
      if (elapsed >= 250) {
        const fps = Math.round((this._fpsFrames * 1000) / elapsed);
        this._fpsFrames = 0;
        this._fpsLastTime = now;
        if (this.callbacks.onFpsUpdate) {
          this.callbacks.onFpsUpdate(fps);
        }
      }
    };
    this._loop();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.0));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
  }

  _initScene() {
    this.scene = new THREE.Scene();

    // Realistic Golden-Hour / Dusk Sky Dome + PMREM Environment Reflections
    this.downtownSkyTex = createRealisticSkyTexture();
    this.islandSkyTex = null;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(this.downtownSkyTex);
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 1.35;
    pmrem.dispose();

    this.skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(520, 32, 24),
      new THREE.MeshBasicMaterial({ map: this.downtownSkyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    this.skyDome.rotation.y = Math.PI / 2;
    this.skyDome.renderOrder = -1;
    this.scene.add(this.skyDome);

    // Urban dusk atmospheric depth fog (seamlessly blends distant city edge)
    this.scene.background = new THREE.Color(0x362f40);
    this.scene.fog = new THREE.FogExp2(0x362f40, 0.0086);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 620);

    // Physically balanced dusk city lighting
    this.hemiLight = new THREE.HemisphereLight(0x9ab8e8, 0x3b2c2a, 1.12);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffb574, 2.35);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(512, 512);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 110;
    this.sunLight.shadow.camera.left = -14;
    this.sunLight.shadow.camera.right = 14;
    this.sunLight.shadow.camera.top = 14;
    this.sunLight.shadow.camera.bottom = -14;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.03;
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

  getActiveHelipad() {
    return HELIPAD_ROOF;
  }

  applyHolidayEvents(ev, preferredTheme = null) {
    if (this.city && typeof this.city.setHolidayEvents === 'function') {
      this.city.setHolidayEvents(ev, preferredTheme);
    }
    if (this.callbacks && typeof this.callbacks.onEventsChange === 'function') {
      this.callbacks.onEventsChange(ev);
    }
  }

  setCoins(amount) {
    const next = Math.max(0, Math.floor(Number(amount) || 0));
    this.totalCoins = next;
    this._saveProgress();
    if (this.callbacks && typeof this.callbacks.onCoinsChange === 'function') {
      this.callbacks.onCoinsChange(this.totalCoins);
    }
    return this.totalCoins;
  }

  addCoins(delta) {
    return this.setCoins(this.totalCoins + (Number(delta) || 0));
  }

  /**
   * Resets THIS player's personal progress (coins = 0, high score = 0, unlocked cars = only starter Crimson GT).
   * Does NOT affect global seasonal/monthly events!
   */
  resetPlayerProgress() {
    this.bestScore = 0;
    this.totalCoins = 0;
    this.runCoins = 0;
    this.score = 0;
    this.distance = 0;
    this.topSpeedMph = 0;
    this.lives = 3;
    this.ownedCars = ['crimson_gt'];
    this.ownedSet = new Set(['crimson_gt']);
    this.selectedCarId = 'crimson_gt';
    this.activeCarId = 'crimson_gt';
    this.activeStall = null;

    try {
      localStorage.removeItem('highway_pursuit_best');
      localStorage.removeItem('highway_pursuit_coins');
      localStorage.removeItem('highway_pursuit_owned');
      localStorage.removeItem('highway_pursuit_car');
    } catch {
      // Ignore storage errors
    }
    this._saveProgress();

    if (this.playerCar) {
      this._swapPlayerCarMesh('crimson_gt');
    }
    if (this.callbacks && typeof this.callbacks.onCoinsChange === 'function') {
      this.callbacks.onCoinsChange(this.totalCoins);
    }
    return this.getGarageState();
  }

  getGarageState() {
    const activeEv = getActiveEvents();
    const visibleCatalog = CAR_CATALOG.filter(
      (c) => !c.holidayEvent || activeEv[c.holidayEvent] || this.ownedSet.has(c.id)
    );
    return {
      coins: this.totalCoins,
      ownedCars: [...this.ownedCars],
      selectedCarId: this.selectedCarId,
      catalog: visibleCatalog,
      activeEvents: activeEv
    };
  }

  setGarageOpen(isOpen) {
    this.garageOpen = isOpen;
    if (isOpen) {
      if (this.spectateActive) {
        this.setSpectateMode(false);
      }
      if (this.onFoot) {
        this._resetOnFootState();
      }
      // Reset any crashed wreck, fire, smoke & obstacles so the Garage always showcases a clean moving car!
      this.fx.clear();
      this.crashOnFire = false;
      for (const obs of this.obstacles) this.scene.remove(obs);
      this.obstacles = [];
      for (const coin of this.coins) this.scene.remove(coin);
      this.coins = [];
      for (const pk of this.pickups) this.scene.remove(pk);
      this.pickups = [];
      this._clearActiveEffects();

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

      if (this.city && this.city.parkingLotStalls) {
        for (const st of this.city.parkingLotStalls) st.taken = false;
      }
      this.activeStall = null;
      this.activeCarId = this.selectedCarId;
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
      if (this.city && this.city.parkingLotStalls) {
        for (const st of this.city.parkingLotStalls) st.taken = false;
      }
      this.activeStall = null;
      this.activeCarId = this.selectedCarId;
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
      if (this.onFoot) {
        this._resetOnFootState();
      }
      // Completely reset the world and hide ALL cars, cops, crashes, fire, obstacles & coins!
      this.fx.clear();
      this.crashOnFire = false;
      for (const obs of this.obstacles) this.scene.remove(obs);
      this.obstacles = [];
      for (const coin of this.coins) this.scene.remove(coin);
      this.coins = [];
      for (const pk of this.pickups) this.scene.remove(pk);
      this.pickups = [];
      this._clearActiveEffects();

      this.state = 'title';
      this.wantedLevel = 1;
      this.turning = null;
      this.queuedTurn = 0;
      this.freeDriving = false;
      this.freeDriveSpeed = 0;
      this.remergeCooldown = 0;
      this.flyingHeli = false;
      for (const k of Object.keys(this.heli.keys)) this.heli.keys[k] = false;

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
      this.camera.far = 620;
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
      this.activeCarId = spec.id;
      this._swapPlayerCarMesh(spec.id);
      this._saveProgress();
      this.sound.init();
      this.sound.playCoin(3);
      return { ok: true, action: 'equipped', state: this.getGarageState() };
    }

    if (this.totalCoins >= spec.price) {
      this.totalCoins -= spec.price;
      this.ownedCars.push(spec.id);
      this.ownedSet.add(spec.id);
      this.selectedCarId = spec.id;
      this.activeCarId = spec.id;
      this._swapPlayerCarMesh(spec.id);
      this._saveProgress();
      this.sound.init();
      this.sound.playCoin(6);
      return { ok: true, action: 'bought', state: this.getGarageState() };
    }

    return { ok: false, reason: 'Not enough coins', state: this.getGarageState() };
  }

  _swapPlayerCarMesh(carId) {
    const spec = getCarSpec(carId);
    const pos = this.playerCar ? this.playerCar.position.clone() : new THREE.Vector3(this.worldX, 0, this.worldZ);
    const rot = this.playerCar ? this.playerCar.rotation.clone() : new THREE.Euler(0, this.carYaw, 0);
    if (this.playerCar) {
      this.scene.remove(this.playerCar);
    }
    this.playerCar = createPlayerCar(spec, null, { driverKind: 'player' });
    this.playerCar.position.copy(pos);
    this.playerCar.rotation.copy(rot);
    this._syncPlayerCarDriverVisibility();
    this.scene.add(this.playerCar);
  }

  _syncPlayerCarDriverVisibility() {
    const drv = this.playerCar && this.playerCar.userData ? this.playerCar.userData.driverUnit : null;
    if (drv) {
      drv.visible = !this.onFoot && !this.flyingHeli && !this.spectateActive;
    }
    const copInCar = !this.onFoot && !this.spectateActive && !this.noPoliceMode;
    for (const cop of [this.copLead, this.copWing]) {
      const cDrv = cop && cop.userData ? cop.userData.driverUnit : null;
      if (cDrv) cDrv.visible = copInCar;
    }
  }

  _animateCarDrivers(dt, rawSteerTarget = 0) {
    // Compute smooth live steering wheel angle for YOUR car (positive = RIGHT / clockwise, negative = LEFT / counter-clockwise!)
    let targetSteer = rawSteerTarget;
    if (this.garageOpen || this.state === 'title') {
      const curYaw = this.playerCar.rotation.y;
      const prevYaw = this.playerCar.userData._prevYaw !== undefined ? this.playerCar.userData._prevYaw : curYaw;
      const yawRate = dt > 0.001 ? shortestAngleDelta(prevYaw, curYaw) / dt : 0;
      this.playerCar.userData._prevYaw = curYaw;
      // In Three.js: turning LEFT increases yaw (yawRate > 0) => steer < 0; turning RIGHT decreases yaw (yawRate < 0) => steer > 0!
      targetSteer = THREE.MathUtils.clamp(-yawRate * 0.95, -1, 1);
    } else if (this.turning) {
      targetSteer = this.turning.dir;
    } else if (this.freeDriving) {
      const inv = this.activeEffects.invert > 0 ? -1 : 1;
      targetSteer = ((this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0)) * inv;
    } else if (Math.abs(this.laneVX) > 0.25) {
      targetSteer = THREE.MathUtils.clamp(this.laneVX / 11.5, -1, 1);
    }
    this._playerSteerSmooth = (this._playerSteerSmooth || 0) + (targetSteer - (this._playerSteerSmooth || 0)) * Math.min(1, dt * 11);
    const pSteer = this._playerSteerSmooth;

    // Animate YOUR player character's hands & spinning 3-spoke steering wheel in YOUR car!
    if (this.playerCar && this.playerCar.userData) {
      if (this.playerCar.userData.steerWheel) {
        this.playerCar.userData.steerWheel.rotation.z = -pSteer * 0.95;
      }
      const drv = this.playerCar.userData.driverUnit;
      if (drv) {
        drv.visible = !this.onFoot && !this.flyingHeli && !this.spectateActive;
        if (drv.visible && drv.userData && drv.userData.bones) {
          drv.userData.phase += dt * 1.4;
          poseHumanoidSeated(drv.userData.bones, drv.userData.phase, 'drive', pSteer);
        }
      }
    }

    // Animate Police Officer drivers & steering wheels purely from live cruiser yaw turning rate!
    const copInCar = !this.onFoot && !this.spectateActive && !this.noPoliceMode;
    for (const cop of [this.copLead, this.copWing]) {
      if (!cop || !cop.userData) continue;
      const curYaw = cop.rotation.y;
      const prevYaw = cop.userData._prevYaw !== undefined ? cop.userData._prevYaw : curYaw;
      const yawRate = dt > 0.001 ? shortestAngleDelta(prevYaw, curYaw) / dt : 0;
      cop.userData._prevYaw = curYaw;
      const rawCopSteer = THREE.MathUtils.clamp(-yawRate * 0.95, -1, 1);
      cop.userData._steerSmooth = (cop.userData._steerSmooth || 0) + (rawCopSteer - (cop.userData._steerSmooth || 0)) * Math.min(1, dt * 10);
      const cSteer = cop.userData._steerSmooth;

      if (cop.userData.steerWheel) {
        cop.userData.steerWheel.rotation.z = -cSteer * 0.95;
      }
      const drv = cop.userData.driverUnit;
      if (!drv) continue;
      drv.visible = copInCar && !!cop.visible;
      if (drv.visible && drv.userData && drv.userData.bones) {
        drv.userData.phase += dt * 1.2;
        poseHumanoidSeated(drv.userData.bones, drv.userData.phase, 'drive', cSteer);
      }
    }

    // Animate Civilian drivers & spinning steering wheels inside nearby moving traffic cars!
    const refX = this.onFoot ? this.foot.x : this.worldX;
    const refZ = this.onFoot ? this.foot.z : this.worldZ;
    for (let i = 0; i < this.obstacles.length; i++) {
      const car = this.obstacles[i];
      if (!car || !car.visible || !car.userData) continue;
      const dx = car.position.x - refX;
      const dz = car.position.z - refZ;
      if (dx * dx + dz * dz > 75 * 75) continue;

      if (car.userData.turnSteer) {
        car.userData.turnSteer *= Math.exp(-3.2 * dt);
        if (Math.abs(car.userData.turnSteer) < 0.01) car.userData.turnSteer = 0;
      }
      const tSteer = THREE.MathUtils.clamp(
        (car.userData.turnSteer || 0) + Math.sin(this.sirenClock * 1.3 + i * 1.7) * 0.08,
        -1, 1
      );
      if (car.userData.steerWheel) {
        car.userData.steerWheel.rotation.z = -tSteer * 0.95;
      }
      const drv = car.userData.driverUnit;
      if (!drv || !drv.userData || !drv.userData.bones) continue;
      drv.userData.phase += dt * 1.1;
      poseHumanoidSeated(drv.userData.bones, drv.userData.phase, 'drive', tSteer);
    }
  }

  _initVehicles() {
    this.playerCar = createPlayerCar(getCarSpec(this.selectedCarId), null, { driverKind: 'player' });
    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.scene.add(this.playerCar);

    this.copLead = createPoliceCar(false);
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

    // Flyable Crimson-and-Gold Getaway Helicopter parked on the Apex West Tower Helipad!
    this.playerHeli = createHelicopterUnit(true);
    this.playerHeli.position.set(HELIPAD_ROOF.padX, HELIPAD_ROOF.y + 1.85, HELIPAD_ROOF.padZ);
    this.playerHeli.rotation.set(0, 0, 0);
    this.scene.add(this.playerHeli);

    // Pre-build 2 Pursuing Foot Police Officers + Player Character Avatar (hidden while driving -> zero lag!)
    this.playerAvatar = createPlayerCharacterUnit();
    this.playerAvatar.visible = false;
    this.scene.add(this.playerAvatar);

    // Translucent emerald Shield Bubble (wraps car OR on-foot character while Shield Power-Up is active!)
    this.shieldAura = createShieldAuraMesh();
    this.scene.add(this.shieldAura);

    this.footCops = [];
    for (let i = 0; i < 2; i++) {
      const officer = createPoliceOfficerUnit();
      officer.visible = false;
      this.scene.add(officer);
      this.footCops.push({
        mesh: officer,
        x: 0,
        y: 0.04,
        vy: 0,
        onGround: true,
        z: 0,
        yaw: 0,
        speed: i === 0 ? 3.9 : 3.5,
        inBuilding: false,
        breachTimer: 0,
        stairTarget: null,
        stairPhase: 0,
        stuckTimer: 0,
        detourSide: i === 0 ? 1 : -1,
        detourTimer: 0
      });
    }

    this._initCivilians();
  }

  /**
   * Spawns 16 touched-up, 11-bone animated 3D Civilians strolling along downtown & island sidewalks!
   * Distance-culled & recycled around the player for locked 60 FPS everywhere!
   */
  _initCivilians() {
    this.civilians = [];
    for (let i = 0; i < 16; i++) {
      const mesh = createCivilianUnit(i % 6);
      this.scene.add(mesh);
      const dir = i % 2 === 0 ? 1 : -1;
      const civ = {
        mesh,
        bxIdx: i % 3,
        bzIdx: Math.floor(i / 3) % 3,
        perimS: (i * 47.3) % 360.4,
        dir,
        latOff: dir > 0 ? 0.56 : -0.56,
        baseLat: dir > 0 ? 0.56 : -0.56,
        pushX: 0,
        pushZ: 0,
        speed: 1.45 + (i % 5) * 0.22,
        x: 0,
        y: 0.14,
        z: 0,
        yaw: 0,
        panicTimer: 0,
        diving: false,
        diveTime: 0,
        diveDuration: 0.85,
        diveStartX: 0,
        diveStartZ: 0,
        diveDirX: 0,
        diveDirZ: 0,
        diveDist: 2.8,
        diveYaw: 0,
        diveCooldown: 0
      };
      this._placeCivilianNear(civ, this.worldX, this.worldZ, true);
      this.civilians.push(civ);
    }

    // Reusable pool of 16 Indoor Building Civilians (seated on chairs & couches + strolling hallways; hidden outdoors -> 0 FPS cost!)
    this.indoorCivilians = [];
    for (let i = 0; i < 16; i++) {
      const mesh = createCivilianUnit(i % 6, { shadow: false });
      mesh.visible = false;
      this.scene.add(mesh);
      this.indoorCivilians.push({
        mesh,
        active: false,
        kind: 'seat',
        room: null,
        seat: null,
        x: 0,
        y: 0,
        z: 0,
        yaw: 0,
        speed: 1.05 + (i % 4) * 0.16,
        turnTimer: 0,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  _clearBuildingCivilians() {
    if (!this.indoorCivilians) return;
    for (let i = 0; i < this.indoorCivilians.length; i++) {
      const c = this.indoorCivilians[i];
      c.active = false;
      c.room = null;
      c.seat = null;
      c.mesh.visible = false;
    }
  }

  /**
   * Populates the entered building's chairs, couches, and open hallways with live 3D civilians!
   */
  _populateBuildingCivilians(rooms) {
    this._clearBuildingCivilians();
    if (!rooms || rooms.length === 0 || !this.indoorCivilians) return;

    // Sort rooms from ground floor up so the lobby & first floors feel lively right as you walk in!
    const sortedRooms = [...rooms].sort((a, b) => a.floorY - b.floorY);

    // Collect available seats across all floors, spacing out 3-seat sofas naturally (max 2 per couch)
    const chosenSeats = [];
    const seenCouchGroups = new Map();
    for (let rIdx = 0; rIdx < sortedRooms.length; rIdx++) {
      const rm = sortedRooms[rIdx];
      const seats = rm.seats || [];
      for (let si = 0; si < seats.length; si++) {
        const s = seats[si];
        // Leave the center cushion open on 3-seat couches so pairs sit naturally with elbow room!
        if (s.mode === 'couch') {
          const cKey = `${rm.id}:${Math.round(s.x * 0.35)},${Math.round(s.z * 0.35)}`;
          const cnt = seenCouchGroups.get(cKey) || 0;
          if (cnt >= 2) continue;
          // Prefer outer cushions (indices 0 & 2) over middle when 3 cushions exist
          if (seats.length >= 3 && si % 3 === 1 && cnt === 1) continue;
          seenCouchGroups.set(cKey, cnt + 1);
        }
        chosenSeats.push({ room: rm, seat: s });
      }
    }

    // Prioritize a balanced mix across floors (ground floor first, then upper floors) up to 12 seated civilians!
    const maxSeated = Math.min(12, chosenSeats.length);
    let poolIdx = 0;
    const step = chosenSeats.length > maxSeated ? chosenSeats.length / maxSeated : 1;
    for (let k = 0; k < maxSeated && poolIdx < this.indoorCivilians.length; k++) {
      const pick = chosenSeats[Math.min(chosenSeats.length - 1, Math.floor(k * step))];
      const civ = this.indoorCivilians[poolIdx++];
      civ.active = true;
      civ.kind = 'seat';
      civ.room = pick.room;
      civ.seat = pick.seat;
      civ.x = pick.seat.x;
      civ.y = pick.seat.y;
      civ.z = pick.seat.z;
      civ.yaw = pick.seat.yaw;
      civ.phase = k * 1.37;
      civ.mesh.position.set(civ.x, civ.y, civ.z);
      civ.mesh.rotation.set(0, civ.yaw, 0);
      civ.mesh.visible = true;
      if (civ.mesh.userData && civ.mesh.userData.bones) {
        poseHumanoidSeated(civ.mesh.userData.bones, civ.phase, civ.seat.mode, 0);
      }
    }

    // Add 3–6 strolling indoor civilians inside open floor areas of this building!
    const desiredWalkers = maxSeated === 0 ? 6 : 4;
    let placedWalkers = 0;
    for (let wIdx = 0; wIdx < desiredWalkers * 4 && placedWalkers < desiredWalkers && poolIdx < this.indoorCivilians.length; wIdx++) {
      const rm = sortedRooms[wIdx % sortedRooms.length];
      const wx = rm.minX + 1.8 + Math.random() * Math.max(1, rm.w - 3.6);
      const wz = rm.minZ + 1.8 + Math.random() * Math.max(1, rm.d - 3.6);
      // Skip stairwell floor cutout & keep clear of solid furniture props and entrance door!
      if (rm.holeWorld && wx > rm.holeWorld.minX - 0.9 && wx < rm.holeWorld.maxX + 0.9 && wz > rm.holeWorld.minZ - 0.9 && wz < rm.holeWorld.maxZ + 0.9) {
        continue;
      }
      if (Math.hypot(wx - this.foot.x, wz - this.foot.z) < 2.4) continue;
      let blocked = false;
      for (const b of rm.props || []) {
        if (rm.floorY >= b.maxY - 0.1 || rm.floorY + 1.6 <= b.minY) continue;
        if (wx > b.minX - 0.55 && wx < b.maxX + 0.55 && wz > b.minZ - 0.55 && wz < b.maxZ + 0.55) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;

      const civ = this.indoorCivilians[poolIdx++];
      civ.active = true;
      civ.kind = 'walk';
      civ.room = rm;
      civ.seat = null;
      civ.x = wx;
      civ.y = rm.floorY;
      civ.z = wz;
      civ.yaw = Math.random() * Math.PI * 2;
      civ.turnTimer = 2.0 + Math.random() * 3.5;
      civ.mesh.position.set(civ.x, civ.y, civ.z);
      civ.mesh.rotation.set(0, civ.yaw, 0);
      civ.mesh.visible = true;
      placedWalkers++;
    }
  }

  _updateIndoorCivilians(dt) {
    if (!this.indoorCivilians || !this.insidePortal) return;
    for (let i = 0; i < this.indoorCivilians.length; i++) {
      const c = this.indoorCivilians[i];
      if (!c.active) continue;
      const u = c.mesh.userData;

      if (c.kind === 'seat') {
        c.phase += dt * 1.15;
        c.mesh.position.set(c.x, c.y, c.z);
        c.mesh.rotation.set(0, c.yaw, 0);
        if (u && u.bones) {
          poseHumanoidSeated(u.bones, c.phase, c.seat ? c.seat.mode : 'sit', 0);
        }
        continue;
      }

      // Strolling indoor civilian: walks smoothly inside its room, steering away from walls, partitions & furniture!
      const rm = c.room;
      if (!rm) continue;
      c.turnTimer -= dt;
      if (c.turnTimer <= 0) {
        c.yaw += (Math.random() - 0.5) * 1.8;
        c.turnTimer = 2.2 + Math.random() * 3.2;
      }

      const fx = -Math.sin(c.yaw);
      const fz = -Math.cos(c.yaw);
      const nx = c.x + fx * c.speed * dt;
      const nz = c.z + fz * c.speed * dt;

      let blocked =
        nx < rm.minX + 0.9 || nx > rm.maxX - 0.9 ||
        nz < rm.minZ + 0.9 || nz > rm.maxZ - 0.9;

      if (!blocked && rm.holeWorld) {
        const hw = rm.holeWorld;
        if (nx > hw.minX - 0.7 && nx < hw.maxX + 0.7 && nz > hw.minZ - 0.7 && nz < hw.maxZ + 0.7) {
          blocked = true;
        }
      }
      if (!blocked && rm.partitions) {
        for (const pt of rm.partitions) {
          const cosR = Math.cos(pt.ry);
          const sinR = Math.sin(pt.ry);
          const relX = nx - pt.worldX;
          const relZ = nz - pt.worldZ;
          const plx = relX * cosR - relZ * sinR;
          const plz = relX * sinR + relZ * cosR;
          if (Math.abs(plx) <= pt.span * 0.5 + 0.35 && Math.abs(plz) < 0.65) {
            const inDoor = pt.doorW > 0 && Math.abs(plx - pt.doorOffset) < pt.doorW * 0.40 && pt.doorRec && pt.doorRec.isOpen;
            if (!inDoor) {
              blocked = true;
              break;
            }
          }
        }
      }
      if (!blocked && rm.props) {
        for (const b of rm.props) {
          if (rm.floorY >= b.maxY - 0.1 || rm.floorY + 1.6 <= b.minY) continue;
          if (nx > b.minX - 0.45 && nx < b.maxX + 0.45 && nz > b.minZ - 0.45 && nz < b.maxZ + 0.45) {
            blocked = true;
            break;
          }
        }
      }
      // Pause & turn politely if about to bump into the player OR another indoor civilian on this floor!
      if (!blocked && Math.abs(this.foot.y - c.y) < 1.5 && Math.hypot(nx - this.foot.x, nz - this.foot.z) < 0.92) {
        blocked = true;
      }
      if (!blocked) {
        for (let j = 0; j < this.indoorCivilians.length; j++) {
          if (i === j) continue;
          const o = this.indoorCivilians[j];
          if (!o.active || Math.abs(o.y - c.y) > 1.4) continue;
          if (Math.hypot(nx - o.x, nz - o.z) < 0.88) {
            blocked = true;
            break;
          }
        }
      }

      if (blocked) {
        c.yaw += Math.PI * 0.65 + (Math.random() - 0.5) * 0.8;
        c.turnTimer = 1.6 + Math.random() * 2.2;
      } else {
        c.x = nx;
        c.z = nz;
      }

      // Hard pairwise separation from other indoor civilians AND from the player (even when you stand still in front of them!)
      if (Math.abs(this.foot.y - c.y) < 1.5) {
        const pdx = c.x - this.foot.x;
        const pdz = c.z - this.foot.z;
        const pdSq = pdx * pdx + pdz * pdz;
        const pMin = 0.84;
        if (pdSq < pMin * pMin && pdSq > 1e-6) {
          const pd = Math.sqrt(pdSq);
          c.x = this.foot.x + (pdx / pd) * pMin;
          c.z = this.foot.z + (pdz / pd) * pMin;
          blocked = true;
        }
      }
      for (let j = 0; j < this.indoorCivilians.length; j++) {
        if (i === j) continue;
        const o = this.indoorCivilians[j];
        if (!o.active || Math.abs(o.y - c.y) > 1.4) continue;
        const dx = c.x - o.x;
        const dz = c.z - o.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < 0.78 * 0.78 && dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const push = (0.78 - d) * (o.kind === 'seat' ? 1.0 : 0.55);
          c.x += (dx / d) * push;
          c.z += (dz / d) * push;
        }
      }

      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.set(0, c.yaw, 0);
      if (u && u.bones) {
        u.stridePhase += dt * (blocked ? 2.0 : 5.4);
        animateHumanoidBones(u.bones, u.stridePhase, blocked ? 0 : 0.44, false);
      }
    }
  }

  /**
   * Samples an exact point strictly ON the 4 raised sidewalks of a single city block (bxIdx, bzIdx ∈ 0..2).
   * Civilians loop smoothly around their block's 4 corners and NEVER cross any asphalt road or intersection!
   */
  _sampleBlockSidewalk(bxIdx, bzIdx, perimS, dir, latOff = 0) {
    // Keep natural sidewalk walking paths cleanly INWARD of streetlamp poles (8.45m) & curb barriers (7.72m)!
    const off = 9.65;
    const minX = AVENUE_COORDS[bxIdx] + off;
    const maxX = AVENUE_COORDS[bxIdx + 1] - off;
    const minZ = AVENUE_COORDS[bzIdx] + off;
    const maxZ = AVENUE_COORDS[bzIdx + 1] - off;
    const L = maxX - minX;
    const perim = L * 4;
    const p = ((perimS % perim) + perim) % perim;
    const lat = THREE.MathUtils.clamp(latOff, -0.58, 0.85);

    if (p < L) {
      // North sidewalk of block (strictly south of North avenue)
      return { x: minX + p, z: minZ + lat, yaw: dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5 };
    }
    if (p < L * 2) {
      // East sidewalk of block (strictly west of East avenue)
      return { x: maxX - lat, z: minZ + (p - L), yaw: dir > 0 ? Math.PI : 0 };
    }
    if (p < L * 3) {
      // South sidewalk of block (strictly north of South avenue)
      return { x: maxX - (p - L * 2), z: maxZ - lat, yaw: dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5 };
    }
    // West sidewalk of block (strictly east of West avenue)
    return { x: minX + lat, z: maxZ - (p - L * 3), yaw: dir > 0 ? 0 : Math.PI };
  }

  _placeCivilianNear(civ, refX, refZ, initial = false) {
    civ.diving = false;
    civ.diveTime = 0;
    civ.diveCooldown = 0;
    civ.y = 0.14;
    civ.pushX = 0;
    civ.pushZ = 0;
    civ.panicTimer = 0;

    for (let attempt = 0; attempt < 24; attempt++) {
      const bxIdx = Math.floor(Math.random() * 3);
      const bzIdx = Math.floor(Math.random() * 3);
      const dir = Math.random() < 0.5 ? 1 : -1;
      const baseLat = dir > 0 ? 0.45 : -0.35;
      const perimS = Math.random() * 354.8;
      const pt = this._sampleBlockSidewalk(bxIdx, bzIdx, perimS, dir, baseLat);
      const dist = Math.hypot(pt.x - refX, pt.z - refZ);
      const minD = initial ? 14 : 38;
      const maxD = initial ? 90 : 94;
      if (dist < minD || dist > maxD) continue;
      // Avoid spawning right on top of another civilian
      const crowded = this.civilians && this.civilians.some((o) => o !== civ && Math.hypot(o.x - pt.x, o.z - pt.z) < 3.0);
      if (crowded) continue;

      civ.bxIdx = bxIdx;
      civ.bzIdx = bzIdx;
      civ.perimS = perimS;
      civ.dir = dir;
      civ.baseLat = baseLat;
      civ.latOff = baseLat;
      civ.x = pt.x;
      civ.z = pt.z;
      civ.yaw = pt.yaw;
      civ.mesh.position.set(pt.x, 0.14, pt.z);
      civ.mesh.rotation.set(0, pt.yaw, 0);
      return;
    }

    // Fallback onto the nearest city block's inner sidewalk
    const bxIdx = THREE.MathUtils.clamp(Math.floor((refX + 162) / 108), 0, 2);
    const bzIdx = THREE.MathUtils.clamp(Math.floor((refZ + 162) / 108), 0, 2);
    const dir = Math.random() < 0.5 ? 1 : -1;
    const baseLat = dir > 0 ? 0.56 : -0.56;
    const perimS = Math.random() * 360.4;
    const pt = this._sampleBlockSidewalk(bxIdx, bzIdx, perimS, dir, baseLat);
    civ.bxIdx = bxIdx;
    civ.bzIdx = bzIdx;
    civ.perimS = perimS;
    civ.dir = dir;
    civ.baseLat = baseLat;
    civ.latOff = baseLat;
    civ.x = pt.x;
    civ.z = pt.z;
    civ.yaw = pt.yaw;
    civ.mesh.position.set(pt.x, 0.14, pt.z);
    civ.mesh.rotation.set(0, pt.yaw, 0);
  }

  _triggerCivilianDive(c, dirX, dirZ, fromPlayer = false) {
    const len = Math.hypot(dirX, dirZ) || 1;
    c.diving = true;
    c.diveTime = 0;
    c.diveDuration = 0.82;
    c.diveStartX = c.x;
    c.diveStartZ = c.z;
    c.diveDirX = dirX / len;
    c.diveDirZ = dirZ / len;
    c.diveDist = 2.85;
    c.diveYaw = Math.atan2(-c.diveDirX, -c.diveDirZ);
    c.diveCooldown = 2.8;
    c.panicTimer = 2.6;
    c.reactTimer = 0;
    c.reactDur = fromPlayer ? 2.3 : 1.05;
    c.yellAtPlayer = !!fromPlayer;
    c.yelledYet = false;
    c.dustedYet = false;
  }

  _getYellBubbleMat(idx) {
    if (!this._yellBubbleMats) {
      const lines = [
        'HEY! WATCH IT!',
        "I'M WALKIN' HERE!",
        'SLOW DOWN!!',
        'ARE YOU CRAZY?!',
        'MY SHOES!!',
        'WATCH THE ROAD!'
      ];
      this._yellBubbleMats = lines.map((txt) => new THREE.SpriteMaterial({
        map: createSpeechBubbleTexture(txt),
        transparent: true,
        depthWrite: false,
        fog: false
      }));
    }
    return this._yellBubbleMats[idx % this._yellBubbleMats.length];
  }

  _updateCivilians(dt, refX, refZ) {
    if (!this.civilians || this.civilians.length === 0) return;
    const hideAll = !!(this.onFoot && this.insidePortal);

    // Gather live moving vehicles so civilians spot oncoming cars last-second & dive cleanly out of the way!
    const vehicles = [];
    if (this.playerCar && this.playerCar.visible && !this.spectateActive) {
      const pSpd = this.onFoot ? 0 : (this.freeDriving ? Math.abs(this.freeDriveSpeed) : this.speed);
      vehicles.push({ mesh: this.playerCar, speed: pSpd, isPlayer: true });
    }
    if (!this.noPoliceMode && !this.spectateActive) {
      const cSpd = this.onFoot ? 0 : this.speed;
      if (this.copLead && this.copLead.visible) vehicles.push({ mesh: this.copLead, speed: cSpd, isPlayer: false });
      if (this.copWing && this.copWing.visible) vehicles.push({ mesh: this.copWing, speed: cSpd, isPlayer: false });
    }
    for (let k = 0; k < this.obstacles.length; k++) {
      const o = this.obstacles[k];
      if (!o || !o.visible || !o.userData) continue;
      if (o.position.y > 2.4) continue;
      const oSpd = o.userData.hit ? Math.hypot(o.userData.vx || 0, o.userData.vz || 0) : (o.userData.trafficSpeed || 14);
      vehicles.push({ mesh: o, speed: oSpd, isPlayer: false });
    }

    // 1. Advance every outdoor civilian around their block sidewalk (or smooth dive-and-recover dodge!)
    for (let i = 0; i < this.civilians.length; i++) {
      const c = this.civilians[i];
      if (hideAll) {
        c.mesh.visible = false;
        continue;
      }

      if (c.diveCooldown > 0) c.diveCooldown = Math.max(0, c.diveCooldown - dt);

      const dxRef = c.x - refX;
      const dzRef = c.z - refZ;
      const dSqRef = dxRef * dxRef + dzRef * dzRef;
      if (!c.diving && dSqRef > 112 * 112) {
        this._placeCivilianNear(c, refX, refZ, false);
      }

      const visible = dSqRef < 88 * 88;
      c.mesh.visible = visible;
      if (!visible) continue;

      if (c.diving) {
        c.diveTime += dt;
        const t = THREE.MathUtils.clamp(c.diveTime / c.diveDuration, 0, 1);
        // Fast sideways athletic leap ABOVE the sidewalk (ZERO phasing through the ground!)
        const slideT = Math.min(1, t / 0.62);
        const easeOut = 1 - (1 - slideT) * (1 - slideT);
        c.x = c.diveStartX + c.diveDirX * c.diveDist * easeOut;
        c.z = c.diveStartZ + c.diveDirZ * c.diveDist * easeOut;

        const hopT = Math.min(1, t / 0.56);
        const arc = Math.sin(hopT * Math.PI);
        c.y = 0.14 + arc * 0.64;
        // Lean forward ONLY while lifted safely in midair -> straightens upright BEFORE feet touch down!
        const pitchX = -arc * 0.72;

        c.mesh.rotation.order = 'YXZ';
        c.mesh.position.set(c.x, c.y, c.z);
        c.mesh.rotation.set(pitchX, c.diveYaw, 0);
        if (c.mesh.userData && c.mesh.userData.bones) {
          poseHumanoidDive(c.mesh.userData.bones, t);
        }

        if (t >= 1) {
          // Land cleanly on feet, then dust themselves off & yell angrily at you!
          c.diving = false;
          c.y = 0.14;
          c.reactTimer = c.reactDur || 2.2;
          c.mesh.rotation.set(0, c.diveYaw, 0);
          const pt = this._sampleBlockSidewalk(c.bxIdx, c.bzIdx, c.perimS, c.dir, c.latOff);
          c.pushX = THREE.MathUtils.clamp(c.x - pt.x, -3.2, 3.2);
          c.pushZ = THREE.MathUtils.clamp(c.z - pt.z, -3.2, 3.2);
        }
        continue;
      }

      // Post-dive reaction: dust clothes off -> shake fist & yell at your car with floating speech bubble!
      if (c.reactTimer > 0) {
        c.reactTimer = Math.max(0, c.reactTimer - dt);
        const dur = c.reactDur || 2.2;
        const progress = THREE.MathUtils.clamp(1 - c.reactTimer / dur, 0, 1);

        // Turn to face your car (or player) indignantly!
        const targetX = this.onFoot ? this.foot.x : this.worldX;
        const targetZ = this.onFoot ? this.foot.z : this.worldZ;
        const faceYaw = Math.atan2(-(targetX - c.x), -(targetZ - c.z));
        let dyaw = faceYaw - c.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        c.yaw += dyaw * Math.min(1, dt * 8.5);

        c.y = 0.14;
        c.mesh.rotation.order = 'XYZ';
        c.mesh.position.set(c.x, c.y, c.z);
        c.mesh.rotation.set(0, c.yaw, 0);

        if (c.mesh.userData && c.mesh.userData.bones) {
          poseHumanoidDustAndYell(c.mesh.userData.bones, progress, c.yellAtPlayer);
        }

        // Puff a subtle cloud of brushed-off sidewalk dust once when starting to dust clothes off!
        if (!c.dustedYet && progress > 0.10) {
          c.dustedYet = true;
          if (this.fx && this.fx.spawnSparks) {
            this.fx.spawnSparks(c.x, c.y + 0.95, c.z, 6, { speedMin: 0.6, speedMax: 1.8, upMin: 0.4, upMax: 1.4, biasZ: 0 });
          }
        }

        // Show angry yelling speech bubble & play shout sound when shaking fist at your car!
        if (c.yellAtPlayer && progress >= 0.46) {
          if (!c.yelledYet) {
            c.yelledYet = true;
            this.sound.playCivilianYell();
            if (!c.yellSprite) {
              c.yellSprite = new THREE.Sprite(this._getYellBubbleMat(i));
              c.yellSprite.position.set(0, 2.22, 0);
              c.mesh.add(c.yellSprite);
            } else {
              c.yellSprite.material = this._getYellBubbleMat((i + Math.floor(this.sirenClock)) % 6);
            }
          }
          if (c.yellSprite) {
            c.yellSprite.visible = true;
            const pop = Math.min(1, (progress - 0.46) / 0.10);
            const bounce = pop < 1 ? (0.4 + 0.72 * Math.sin(pop * Math.PI * 0.65)) : 1.0;
            c.yellSprite.scale.set(2.35 * bounce, 0.74 * bounce, 1);
            c.yellSprite.position.y = 2.22 + Math.sin(progress * 26) * 0.04;
          }
        } else if (c.yellSprite) {
          c.yellSprite.visible = false;
        }

        if (c.reactTimer <= 0 && c.yellSprite) {
          c.yellSprite.visible = false;
        }
        continue;
      } else if (c.yellSprite && c.yellSprite.visible) {
        c.yellSprite.visible = false;
      }

      if (c.panicTimer > 0) c.panicTimer = Math.max(0, c.panicTimer - dt);
      if (!this.onFoot && !this.flyingHeli && dSqRef < 5.5 * 5.5) {
        c.panicTimer = 2.0;
      }

      // Smoothly return lateral lane offset & post-dive offset back onto the sidewalk!
      c.latOff += (c.baseLat - c.latOff) * Math.min(1, dt * 2.5);
      c.pushX *= Math.exp(-1.9 * dt);
      c.pushZ *= Math.exp(-1.9 * dt);

      // If you stand right in front of this NPC on foot, politely sidestep around you OR pause instead of walking through you!
      let blockedByPlayer = false;
      if (this.onFoot && !this.insidePortal && Math.abs(this.foot.y - c.y) < 1.5) {
        const fdx = this.foot.x - c.x;
        const fdz = this.foot.z - c.z;
        const fdSq = fdx * fdx + fdz * fdz;
        const fwdX = -Math.sin(c.yaw);
        const fwdZ = -Math.cos(c.yaw);
        const ahead = fdx * fwdX + fdz * fwdZ;
        if (fdSq < 2.6 * 2.6 && ahead > -0.2) {
          // Sidestep gently onto the opposite half of the sidewalk to pass around you!
          const sideX = Math.cos(c.yaw);
          const sideZ = -Math.sin(c.yaw);
          const latRel = fdx * sideX + fdz * sideZ;
          const dodgeSign = latRel >= 0 ? -1 : 1;
          c.latOff = THREE.MathUtils.clamp(c.latOff + dodgeSign * c.dir * 1.45 * dt, -0.82, 0.82);
        }
        if (fdSq < 1.08 * 1.08 && ahead > 0.10) {
          blockedByPlayer = true;
        }
      }

      const spd = blockedByPlayer ? 0 : c.speed * (c.panicTimer > 0 ? 1.85 : 1.0);
      c.perimS = (c.perimS + c.dir * spd * dt + 354.8) % 354.8;
      const pt = this._sampleBlockSidewalk(c.bxIdx, c.bzIdx, c.perimS, c.dir, c.latOff);
      c.x = pt.x + c.pushX;
      c.z = pt.z + c.pushZ;
      c.y = 0.14;
      c.yaw = pt.yaw;
      c.blockedByPlayer = blockedByPlayer;
    }

    // 2. Solid Pedestrian-to-Pedestrian Separation & Sidestepping (ZERO passing through each other!)
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.civilians.length; i++) {
        const a = this.civilians[i];
        if (!a.mesh.visible || a.diving) continue;
        for (let j = i + 1; j < this.civilians.length; j++) {
          const b = this.civilians[j];
          if (!b.mesh.visible || b.diving) continue;
          const dx = b.x - a.x;
          const dz = b.z - a.z;
          const dSq = dx * dx + dz * dz;
          // Early gentle sidestep onto opposite sidewalk lanes when approaching each other
          if (pass === 0 && dSq < 2.4 * 2.4 && dSq > 0.01) {
            if (Math.abs(a.latOff - b.latOff) < 0.45) {
              a.latOff = THREE.MathUtils.clamp(a.latOff + 0.55 * dt, -0.82, 0.82);
              b.latOff = THREE.MathUtils.clamp(b.latOff - 0.55 * dt, -0.82, 0.82);
            }
          }
          // Hard solid shoulder separation so bodies NEVER overlap!
          const minSep = 0.84;
          if (dSq < minSep * minSep) {
            const d = Math.sqrt(dSq) || 0.001;
            const push = (minSep - d) * 0.52;
            const nx = dx / d;
            const nz = dz / d;
            a.x -= nx * push;
            a.z -= nz * push;
            a.pushX = THREE.MathUtils.clamp(a.pushX - nx * push, -1.6, 1.6);
            a.pushZ = THREE.MathUtils.clamp(a.pushZ - nz * push, -1.6, 1.6);
            b.x += nx * push;
            b.z += nz * push;
            b.pushX = THREE.MathUtils.clamp(b.pushX + nx * push, -1.6, 1.6);
            b.pushZ = THREE.MathUtils.clamp(b.pushZ + nz * push, -1.6, 1.6);
          }
        }
      }
    }

    // 3. Foot-Cop Separation & Last-Second Car Dive-Out-Of-The-Way!
    for (let i = 0; i < this.civilians.length; i++) {
      const c = this.civilians[i];
      if (!c.mesh.visible || c.diving || c.reactTimer > 0) continue;

      // Keep solid separation from the player on foot (even when you stand completely still in front of an NPC!)
      if (this.onFoot && !this.insidePortal && Math.abs(this.foot.y - c.y) < 1.5) {
        const pdx = c.x - this.foot.x;
        const pdz = c.z - this.foot.z;
        const pdSq = pdx * pdx + pdz * pdz;
        const pMin = 0.86;
        if (pdSq < pMin * pMin && pdSq > 1e-6) {
          const pd = Math.sqrt(pdSq);
          const push = pMin - pd;
          c.x += (pdx / pd) * push;
          c.z += (pdz / pd) * push;
          c.pushX = THREE.MathUtils.clamp(c.pushX + (pdx / pd) * push, -2.0, 2.0);
          c.pushZ = THREE.MathUtils.clamp(c.pushZ + (pdz / pd) * push, -2.0, 2.0);
          c.blockedByPlayer = true;
        }
      }

      // Keep solid separation from pursuing Foot Cops on the street
      for (const fc of this.footCops) {
        if (!fc.mesh.visible || fc.inBuilding || Math.abs(fc.y - c.y) > 1.4) continue;
        const dx = c.x - fc.x;
        const dz = c.z - fc.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < 0.82 * 0.82 && dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const push = 0.82 - d;
          c.x += (dx / d) * push;
          c.z += (dz / d) * push;
          c.pushX = THREE.MathUtils.clamp(c.pushX + (dx / d) * push, -1.6, 1.6);
          c.pushZ = THREE.MathUtils.clamp(c.pushZ + (dz / d) * push, -1.6, 1.6);
        }
      }

      // Check approaching vehicles -> last-second athletic dive cleanly out of the bumper's path!
      for (let vIdx = 0; vIdx < vehicles.length; vIdx++) {
        const v = vehicles[vIdx];
        const vm = v.mesh;
        const dx = c.x - vm.position.x;
        const dz = c.z - vm.position.z;
        if (dx * dx + dz * dz > 10.5 * 10.5) continue;
        const fx = -Math.sin(vm.rotation.y);
        const fz = -Math.cos(vm.rotation.y);
        const rx = Math.cos(vm.rotation.y);
        const rz = -Math.sin(vm.rotation.y);
        const along = dx * fx + dz * fz;
        const across = dx * rx + dz * rz;

        // Moving car closing in at the last second: DIVE sideways away from the car & toward the block interior!
        const lookAhead = Math.min(8.5, 3.0 + v.speed * 0.24);
        if (v.speed > 2.2 && c.diveCooldown <= 0 && along > -1.4 && along < lookAhead && Math.abs(across) < 2.15) {
          let sideSign = across >= 0 ? 1 : -1;
          if (Math.abs(across) < 0.45) {
            // Aimed dead-center: dive INWARD toward the block sidewalk rather than into the road!
            const bcX = (AVENUE_COORDS[c.bxIdx] + AVENUE_COORDS[c.bxIdx + 1]) * 0.5;
            const bcZ = (AVENUE_COORDS[c.bzIdx] + AVENUE_COORDS[c.bzIdx + 1]) * 0.5;
            sideSign = (bcX - c.x) * rx + (bcZ - c.z) * rz >= 0 ? 1 : -1;
          }
          this._triggerCivilianDive(c, rx * sideSign, rz * sideSign, v.isPlayer);
          break;
        }

        // Stopped / creeping car solidly pushes pedestrian outside the bumper without phasing!
        if (Math.abs(across) < 1.32 && Math.abs(along) < 2.52) {
          const sideSign = across >= 0 ? 1 : -1;
          const pushOut = 1.38 - Math.abs(across);
          c.x += rx * sideSign * pushOut;
          c.z += rz * sideSign * pushOut;
          c.pushX = THREE.MathUtils.clamp(c.pushX + rx * sideSign * pushOut, -2.0, 2.0);
          c.pushZ = THREE.MathUtils.clamp(c.pushZ + rz * sideSign * pushOut, -2.0, 2.0);
        }
      }

      if (c.diving) continue;

      // 4. Solid World Obstacle & Building Avoidance (civilians NEVER walk through streetlamp poles, trees, benches, barriers, or buildings!)
      const civR = 0.48;
      const pushOutBox = (minX, maxX, minZ, maxZ) => {
        if (c.x < minX - civR || c.x > maxX + civR || c.z < minZ - civR || c.z > maxZ + civR) return;
        const clX = THREE.MathUtils.clamp(c.x, minX, maxX);
        const clZ = THREE.MathUtils.clamp(c.z, minZ, maxZ);
        const odx = c.x - clX;
        const odz = c.z - clZ;
        const odSq = odx * odx + odz * odz;
        if (odSq < civR * civR) {
          let px = 0;
          let pz = 0;
          if (odSq > 1e-6) {
            const od = Math.sqrt(odSq);
            const push = civR - od;
            px = (odx / od) * push;
            pz = (odz / od) * push;
          } else {
            const dl = Math.abs(c.x - minX);
            const dr = Math.abs(maxX - c.x);
            const dt2 = Math.abs(c.z - minZ);
            const db = Math.abs(maxZ - c.z);
            const m = Math.min(dl, dr, dt2, db);
            if (m === dl) px = -(dl + civR);
            else if (m === dr) px = dr + civR;
            else if (m === dt2) pz = -(dt2 + civR);
            else pz = db + civR;
          }
          c.x += px;
          c.z += pz;
          c.pushX = THREE.MathUtils.clamp(c.pushX + px, -2.2, 2.2);
          c.pushZ = THREE.MathUtils.clamp(c.pushZ + pz, -2.2, 2.2);
        }
      };

      if (this.city && this.city.worldColliders) {
        for (let wi = 0; wi < this.city.worldColliders.length; wi++) {
          const b = this.city.worldColliders[wi];
          if (b.minY > 1.7) continue;
          pushOutBox(b.minX, b.maxX, b.minZ, b.maxZ);
        }
      }
      if (this.city && this.city.buildingColliders) {
        for (let bi = 0; bi < this.city.buildingColliders.length; bi++) {
          const b = this.city.buildingColliders[bi];
          if (b.minY && b.minY > 1.7) continue;
          pushOutBox(b.minX, b.maxX, b.minZ, b.maxZ);
        }
      }

      c.mesh.rotation.order = 'XYZ';
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.set(0, c.yaw, 0);

      // Animate live 11-bone skeletal walk/jog cycle (or idle cleanly when stopped in front of you!)
      const u = c.mesh.userData;
      if (u && u.bones) {
        const cSpdRatio = c.blockedByPlayer ? 0 : (c.panicTimer > 0 ? 0.92 : 0.54);
        u.stridePhase += dt * (c.blockedByPlayer ? 2.0 : (c.panicTimer > 0 ? 10.2 : 6.4));
        animateHumanoidBones(u.bones, u.stridePhase, cSpdRatio, false);
      }
    }
  }

  _hideEscalationUnits() {
    if (this.tankUnit) this.tankUnit.visible = false;
    if (this.heliUnit) this.heliUnit.visible = false;
    if (this.heliSpot) this.heliSpot.visible = false;
    if (this.fbiUnit) this.fbiUnit.visible = false;
    if (this.swatUnit) this.swatUnit.visible = false;
    if (this.playerAvatar) this.playerAvatar.visible = false;
    if (this.shieldAura) this.shieldAura.visible = false;
    for (const fc of this.footCops) {
      fc.mesh.visible = false;
    }
  }

  _resetOnFootState() {
    this.onFoot = false;
    this.footThirdPerson = true;
    this.insidePortal = null;
    this.doorTransition = null;
    this.insideRooms = [];
    this._clearBuildingCivilians();
    this._syncPlayerCarDriverVisibility();
    this.activeInteractable = null;
    this.caffeineBoostTimer = 0;
    if (this.playerAvatar) this.playerAvatar.visible = false;
    for (const k of Object.keys(this.foot.keys)) this.foot.keys[k] = false;
    for (const fc of this.footCops) {
      fc.mesh.visible = false;
      fc.inBuilding = false;
      fc.breachTimer = 0;
      fc.stairTarget = null;
      fc.stairPhase = 0;
    }
    if (this.city && !this.spectateActive) {
      this.city.setInteriorsVisible(false);
    }
    this.scene.fog.density = this.currentMapId === 'island' ? 0.0024 : 0.0086;
    if (this.callbacks.onModeChange) {
      this.callbacks.onModeChange({ onFoot: false, insideBuilding: null, freeDriving: this.freeDriving, prompt: '' });
    }
  }

  setFootKey(action, pressed) {
    if (action in this.foot.keys) {
      this.foot.keys[action] = pressed;
    }
  }

  setHeliKey(action, pressed) {
    if (action in this.heli.keys) {
      this.heli.keys[action] = pressed;
    }
  }

  rotateFootCamera(deltaYaw, deltaPitch) {
    if (!this.onFoot || this.state !== 'playing') return;
    this.foot.yaw += deltaYaw;
    this.foot.pitch = THREE.MathUtils.clamp(this.foot.pitch + deltaPitch, -1.38, 1.38);
  }

  rotateCarCamera(deltaYaw, deltaPitch) {
    if (this.onFoot || this.state !== 'playing') return;
    this.carLookYawOffset = THREE.MathUtils.clamp(this.carLookYawOffset + deltaYaw, -2.6, 2.6);
    this.carLookPitchOffset = THREE.MathUtils.clamp(this.carLookPitchOffset + deltaPitch, -0.35, 0.55);
  }

  setCarCameraDrag(active) {
    this.carLookDragging = !!active;
  }

  toggleFootView() {
    // Full 3rd-Person mode everywhere!
    this.footThirdPerson = true;
  }

  /**
   * Toggle between Driving, First-Person On-Foot, & Flyable Rooftop Helicopter! (Key G)
   */
  toggleOnFoot() {
    if (this.state !== 'playing' || this.spectateActive || this.garageOpen) return;
    if (this.flyingHeli) {
      this.exitHelicopter();
      return;
    }
    if (!this.onFoot) {
      this.exitCar();
    } else if (!this.insidePortal) {
      if (
        this.playerHeli &&
        Math.hypot(this.foot.x - this.heli.x, this.foot.z - this.heli.z) <= 6.5 &&
        Math.abs(this.foot.y - this.heli.y) <= 4.5
      ) {
        this.enterHelicopter();
        return;
      }
      if (this.parkedCarPos) {
        const dist = Math.hypot(this.foot.x - this.parkedCarPos.x, this.foot.z - this.parkedCarPos.z);
        if (dist <= 6.5) {
          this.enterCar();
        }
      }
    }
  }

  enterHelicopter() {
    if (!this.onFoot || this.insidePortal || this.state !== 'playing') return;
    this.sound.init();
    this.sound.playDoorToggle(false);

    this.onFoot = false;
    this.activeInteractable = null;
    this.lastPromptText = '';
    this.carLookYawOffset = 0;
    this.carLookPitchOffset = 0;

    for (const k of Object.keys(this.foot.keys)) this.foot.keys[k] = false;
    for (const k of Object.keys(this.heli.keys)) this.heli.keys[k] = false;
    if (this.playerAvatar) this.playerAvatar.visible = false;
    for (const fc of this.footCops) fc.mesh.visible = false;
    if (this.city) this.city.setInteriorsVisible(false);

    if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
      document.exitPointerLock();
    }
    if (this.callbacks.onInteractPrompt) {
      this.callbacks.onInteractPrompt('');
    }

    // Take direct manual helicopter flight control over Downtown City!
    this.flyingHeli = true;
    this.camera.far = 820;
    this.camera.updateProjectionMatrix();
    this.scene.fog.density = 0.0022;
    if (this.callbacks.onModeChange) {
      this.callbacks.onModeChange({ onFoot: false, flyingHeli: true, insideBuilding: null, freeDriving: false, prompt: '' });
    }
  }

  exitHelicopter() {
    if (!this.flyingHeli || this.state !== 'playing') return;
    this.sound.init();
    this.sound.playDoorToggle(false);

    this.flyingHeli = false;
    this.onFoot = true;
    this.insidePortal = null;
    this.doorTransition = null;
    this.insideRooms = [];
    this.activeInteractable = null;
    this.lastPromptText = '';

    for (const k of Object.keys(this.heli.keys)) this.heli.keys[k] = false;
    for (const k of Object.keys(this.foot.keys)) this.foot.keys[k] = false;
    this.heli.fwdSpeed = 0;
    this.heli.vy = 0;
    this.heli.pitch = 0;
    this.heli.roll = 0;

    // Step out cleanly beside the helicopter (keep inside active Helipad Roof if parked on top!)
    const hp = this.getActiveHelipad();
    const rx = Math.cos(this.heli.yaw);
    const rz = -Math.sin(this.heli.yaw);
    let sx = this.heli.x - rx * 3.0;
    let sz = this.heli.z - rz * 3.0;
    const onHelipadRoof =
      this.heli.y >= hp.y - 1.2 &&
      Math.abs(this.heli.x - hp.x) <= hp.w * 0.55 &&
      Math.abs(this.heli.z - hp.z) <= hp.d * 0.55;
    if (onHelipadRoof) {
      sx = THREE.MathUtils.clamp(sx, hp.x - hp.w * 0.45, hp.x + hp.w * 0.45);
      sz = THREE.MathUtils.clamp(sz, hp.z - hp.d * 0.45, hp.z + hp.d * 0.45);
    }

    this.foot.x = sx;
    this.foot.z = sz;
    this.foot.y = Math.max(0.04, this.heli.y);
    this.foot.peakAirY = this.foot.y;
    this.foot.vy = 0;
    this.foot.onGround = false;
    this.foot.yaw = this.heli.yaw;
    this.foot.pitch = 0;
    this.foot.bobPhase = 0;

    this.camera.far = this.currentMapId === 'island' ? 760 : 620;
    this.camera.updateProjectionMatrix();
    this.scene.fog.density = this.currentMapId === 'island' ? 0.0024 : 0.0042;
    this.city.setInteriorsVisible(true);
    this.nav = this.city.getInteriorNav();
    this.city.updateInteriors(this.foot.x, this.foot.z);

    // Re-deploy foot cops on ground level nearby when you land in the city!
    for (let i = 0; i < this.footCops.length; i++) {
      const fc = this.footCops[i];
      const ang = this.foot.yaw + Math.PI + (i === 0 ? -0.45 : 0.45);
      fc.x = THREE.MathUtils.clamp(this.foot.x + Math.sin(ang) * 16, -210, 210);
      fc.z = THREE.MathUtils.clamp(this.foot.z + Math.cos(ang) * 16, -210, 210);
      fc.y = 0.04;
      fc.vy = 0;
      fc.onGround = true;
      fc.inBuilding = false;
      fc.breachTimer = 0;
      fc.stairTarget = null;
      fc.stairPhase = 0;
      fc.stuckTimer = 0;
      fc.detourTimer = 0;
      fc.mesh.position.set(fc.x, fc.y, fc.z);
      fc.mesh.visible = !this.noPoliceMode;
    }

    if (this.callbacks.onModeChange) {
      this.callbacks.onModeChange({ onFoot: true, flyingHeli: false, insideBuilding: null, prompt: '' });
    }
  }

  exitCar() {
    if (this.onFoot || this.state !== 'playing') return;
    this.sound.init();
    this.sound.playDoorToggle(false);

    const wasFree = this.freeDriving;
    this.freeDriving = false;
    this.freeDriveSpeed = 0;
    this.onFoot = true;
    this.turning = null;
    this.queuedTurn = 0;
    this.nitroActive = false;
    this.speed = 0;
    this.laneVX = 0;
    this.insidePortal = null;
    this.doorTransition = null;
    this.insideRooms = [];
    this._clearBuildingCivilians();
    this._syncPlayerCarDriverVisibility();
    this.activeInteractable = null;

    for (const flame of this.playerCar.userData.nitroFlames) flame.visible = false;
    for (const k of Object.keys(this.keys)) this.keys[k] = false;
    for (const k of Object.keys(this.foot.keys)) this.foot.keys[k] = false;

    this.parkedCarPos = {
      x: this.worldX,
      z: this.worldZ,
      yaw: this.carYaw,
      headingIdx: this.headingIdx,
      roadGridIdx: this.roadGridIdx,
      laneX: this.laneX,
      wasFreeDriving: wasFree
    };
    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0, this.carYaw, 0);

    // Step out cleanly beside the driver's door facing forward in First-Person (resolve barriers so never stuck!)
    const rx = Math.cos(this.carYaw);
    const rz = -Math.sin(this.carYaw);
    this.foot.x = this.worldX - rx * 2.35;
    this.foot.z = this.worldZ - rz * 2.35;
    this.foot.y = 0.04;
    this.foot.peakAirY = 0.04;
    this.foot.vy = 0;
    this.foot.onGround = true;
    this.foot.yaw = this.carYaw;
    this.foot.pitch = 0;
    this.foot.bobPhase = 0;

    // Reveal distance-culled building interiors & load full interactive nav registry!
    this.city.setInteriorsVisible(true);
    this.nav = this.city.getInteriorNav();
    const spawnFix = this._resolveFootCollisions(this.worldX, this.worldZ, this.foot.x, this.foot.z, 0.04, false, 0.48, false);
    this.foot.x = spawnFix.x;
    this.foot.z = spawnFix.z;
    this.city.updateInteriors(this.foot.x, this.foot.z);
    this.scene.fog.density = 0.0042;

    // Deploy 2 Pursuing Foot Police Officers from the stopped police cruisers to chase you on foot!
    const copSpawns = [
      { x: this.copLead.position.x - rx * 2.2, z: this.copLead.position.z - rz * 2.2 },
      { x: this.copWing.position.x + rx * 2.2, z: this.copWing.position.z + rz * 2.2 }
    ];
    for (let i = 0; i < this.footCops.length; i++) {
      const fc = this.footCops[i];
      let sx = copSpawns[i].x;
      let sz = copSpawns[i].z;
      // Ensure officers start at a fair dramatic chase distance (~10m away)
      const dx = sx - this.foot.x;
      const dz = sz - this.foot.z;
      const dist = Math.hypot(dx, dz) || 1;
      if (dist < 9.5) {
        sx = this.foot.x + (dx / dist) * 10.5;
        sz = this.foot.z + (dz / dist) * 10.5;
      }
      fc.x = sx;
      fc.y = 0.04;
      fc.z = sz;
      fc.yaw = Math.atan2(-(this.foot.x - sx), -(this.foot.z - sz));
      fc.inBuilding = false;
      fc.breachTimer = 0;
      fc.stairTarget = null;
      fc.stairPhase = 0;
      fc.stuckTimer = 0;
      fc.detourTimer = 0;
      fc.mesh.position.set(fc.x, fc.y, fc.z);
      fc.mesh.rotation.set(0, fc.yaw, 0);
      fc.mesh.visible = !this.noPoliceMode;
    }

    if (this.callbacks.onModeChange) {
      this.callbacks.onModeChange({ onFoot: true, insideBuilding: null, prompt: '' });
    }
  }

  _isPointOnAvenue(x, z) {
    const ix = worldToNearestGridIndex(x);
    const iz = worldToNearestGridIndex(z);
    const dx = Math.abs(x - AVENUE_COORDS[ix]);
    const dz = Math.abs(z - AVENUE_COORDS[iz]);
    return (dx < 5.75 && Math.abs(z) <= 166) || (dz < 5.75 && Math.abs(x) <= 166);
  }

  enterCar() {
    if (!this.onFoot || this.insidePortal || !this.parkedCarPos) return;
    this.sound.init();
    this.sound.playDoorToggle(false);

    this.worldX = this.parkedCarPos.x;
    this.worldZ = this.parkedCarPos.z;
    this.carYaw = this.parkedCarPos.yaw;
    this.headingIdx = this.parkedCarPos.headingIdx;
    this.roadGridIdx = this.parkedCarPos.roadGridIdx;
    this.laneX = this.parkedCarPos.laneX;
    this.cameraYaw = this.carYaw;
    this.copDistance = Math.max(10, Math.min(22, this.copDistance + 4));

    const offRoad = this.parkedCarPos.wasFreeDriving || !this._isPointOnAvenue(this.worldX, this.worldZ);
    if (offRoad) {
      this.freeDriving = true;
      this.freeDriveSpeed = 0;
      this.speed = 0;
      this.playerCar.position.set(this.worldX, 0.06, this.worldZ);
      this.playerCar.rotation.set(0, this.carYaw, 0);
    } else {
      this.freeDriving = false;
      this.freeDriveSpeed = 0;
      this.remergeCooldown = 0;
      this.flyingHeli = false;
      for (const k of Object.keys(this.heli.keys)) this.heli.keys[k] = false;
      this.speed = 26;
      // Re-seed clean pursuit trail behind the car so police cruisers peel right back after you!
      const h = HEADINGS[this.headingIdx];
      this.playerTrail = [];
      for (let d = 24; d >= 0; d -= 2) {
        this.playerTrail.push({ x: this.worldX - h.fx * d, z: this.worldZ - h.fz * d, yaw: h.yaw });
      }
      this.lastTrailX = this.worldX;
      this.lastTrailZ = this.worldZ;
    }

    this._resetOnFootState();
  }

  /**
   * Steal & ride ANY of the 100 unique cars from a downtown Parking Lot!
   * Drops you right into the driver's seat IN ITS PARKING STALL — drive/reverse out through the open driveway onto the avenue!
   */
  stealLotCar(stall) {
    if (!stall || !this.onFoot || this.state !== 'playing') return;
    this.sound.init();
    this.sound.playDoorToggle(false);

    // Return any previously borrowed stall car cleanly if it wasn't unlocked yet
    if (this.activeStall && this.activeStall !== stall) {
      this.activeStall.taken = false;
    }
    stall.taken = true;
    this.activeStall = stall;
    this.activeCarId = stall.spec.id;
    this._swapPlayerCarMesh(stall.spec.id);

    // Stay RIGHT inside the exact parking stall in real 2D Free-Drive Mode (NO teleporting onto the road!)
    const lot = stall.lot;
    this.headingIdx = lot.headingIdx;
    this.roadGridIdx = lot.roadIdx;
    this.laneX = LANES[2];
    this.worldX = stall.x;
    this.worldZ = stall.z;
    this.carYaw = stall.yaw;
    this.cameraYaw = stall.yaw;
    this.laneVX = 0;
    this.playerRoll = 0;
    this.playerPitch = 0;
    this.speed = 0;
    this.freeDriving = true;
    this.freeDriveSpeed = 0;
    this.remergeCooldown = 0;
    this.copDistance = 16;
    this.turning = null;
    this.queuedTurn = 0;

    this.playerCar.position.set(this.worldX, 0.06, this.worldZ);
    this.playerCar.rotation.set(0, this.carYaw, 0);

    // Park both police cruisers waiting on the adjacent avenue outside the lot exit with sirens flashing!
    const h = HEADINGS[lot.headingIdx];
    const roadCenter = gridIndexToWorld(lot.roadIdx);
    const waitAlong = THREE.MathUtils.clamp((h.axis === 'ns' ? lot.cz : lot.cx) - (h.axis === 'ns' ? h.fz : h.fx) * 18, -148, 148);
    const waitX = h.axis === 'ns' ? roadCenter : waitAlong;
    const waitZ = h.axis === 'ew' ? roadCenter : waitAlong;
    this.copLead.position.set(waitX - h.rx * 2.2, 0, waitZ - h.rz * 2.2);
    this.copWing.position.set(waitX + h.rx * 2.2, 0, waitZ + h.rz * 2.2);
    this.copLead.rotation.set(0, h.yaw, 0);
    this.copWing.rotation.set(0, h.yaw, 0);

    this._resetOnFootState();
    this.hudAccum = 1;
  }

  /**
   * Interact with whatever the First-Person crosshair is near (E key):
   * Enter/Exit Buildings, Open/Close Doors & Bank Vault, Steal Gold/Cash, Drink Espresso, or Get In Car!
   */
  interactOnFoot() {
    if (!this.onFoot || this.state !== 'playing') return;
    const act = this.activeInteractable;
    if (!act) return;

    if (act.type === 'car') {
      this.enterCar();
      return;
    }

    if (act.type === 'helicopter') {
      this.enterHelicopter();
      return;
    }

    if (act.type === 'enter_roof_stairs') {
      const targetName = this.currentMapId === 'island' ? 'GRAND PALM RESORT' : 'APEX WEST TOWER';
      const p = this.nav && this.nav.portals.find((pt) => pt.name === targetName);
      if (!p) return;
      this.sound.playDoorToggle(false);
      this.insidePortal = p;
      this.insideRooms = this.nav.rooms.filter(
        (r) => Math.hypot(r.x - p.room.x, r.z - p.room.z) < 2.0
      );
      this._populateBuildingCivilians(this.insideRooms);
      if (this.currentMapId === 'island') {
        this.foot.x = 7.4;
        this.foot.y = 46.8;
        this.foot.peakAirY = 46.8;
        this.foot.z = -111.5;
      } else {
        this.foot.x = -14.8;
        this.foot.y = 51.6;
        this.foot.peakAirY = 51.6;
        this.foot.z = -107.6;
      }
      this.foot.vy = 0;
      this.foot.onGround = true;
      this.foot.yaw = Math.PI * 0.5;
      this.foot.pitch = -0.15;
      if (this.callbacks.onModeChange) {
        this.callbacks.onModeChange({ onFoot: true, insideBuilding: p.name, prompt: '' });
      }
      return;
    }

    if (act.type === 'lot_car') {
      this.stealLotCar(act.stall);
      return;
    }

    if (act.type === 'enter_building') {
      if (this.doorTransition) return;
      const p = act.portal;
      this.sound.playDoorToggle(false);
      // Swing BOTH exterior glass double doors (with wreaths!) AND interior exit doors wide open visibly as you walk in!
      if (this.city && this.city.triggerExteriorDoor) {
        this.city.triggerExteriorDoor(p.extDoorX, p.extDoorZ, 1.45);
      }
      if (p.exitDoorLeaves) {
        p.exitDoorLeaves.targetAngle = 1.42;
        p.exitDoorLeaves.closeTimer = 1.45;
      }
      this.doorTransition = {
        kind: 'enter',
        portal: p,
        timer: 0,
        dur: 0.36,
        startX: this.foot.x,
        startY: this.foot.y,
        startZ: this.foot.z,
        endX: p.intX,
        endY: p.intY,
        endZ: p.intZ,
        endYaw: p.intYaw
      };
      return;
    }

    if (act.type === 'exit_building') {
      if (this.doorTransition) return;
      const p = this.insidePortal;
      this.sound.playDoorToggle(false);
      // Swing BOTH interior EXIT double doors AND exterior double doors wide open visibly as you walk out!
      if (p.exitDoorLeaves) {
        p.exitDoorLeaves.targetAngle = 1.42;
        p.exitDoorLeaves.closeTimer = 1.45;
      }
      if (this.city && this.city.triggerExteriorDoor) {
        this.city.triggerExteriorDoor(p.extDoorX, p.extDoorZ, 1.45);
      }
      this.doorTransition = {
        kind: 'exit',
        portal: p,
        timer: 0,
        dur: 0.36,
        startX: this.foot.x,
        startY: this.foot.y,
        startZ: this.foot.z,
        endX: p.extX,
        endY: p.extY,
        endZ: p.extZ,
        endYaw: p.extYaw
      };
      return;
    }

    if (act.type === 'door') {
      const d = act.door;
      d.isOpen = !d.isOpen;
      d.targetAngle = d.isOpen ? d.openAngle : d.closedAngle;
      this.sound.playDoorToggle(d.isVault);
      return;
    }

    if (act.type === 'curtain') {
      const c = act.curtain;
      c.isClosed = !c.isClosed;
      c.targetScale = c.isClosed ? 1.02 : 0.22;
      this.sound.playDoorToggle(false);
      return;
    }

    if (act.type === 'loot') {
      const item = act.loot;
      if (item.stolen) return;
      item.stolen = true;
      if (item.mesh) item.mesh.visible = false;

      this.runCoins += item.coins;
      this.totalCoins += item.coins;
      this.score += item.score;
      this._saveProgress();
      this.sound.playCoin(item.kind === 'gold' ? 7 : 4);

      if (item.kind === 'coffee') {
        this.caffeineBoostTimer = 15.0;
      }
      if (item.wantedBoost > 0) {
        this.wantedLevel = Math.min(5, this.wantedLevel + item.wantedBoost);
      }

      // Golden heist sparkle burst right where you grabbed the loot!
      this.fx.spawnSparks(item.worldX, item.worldY, item.worldZ, 18, {
        speedMin: 2.5,
        speedMax: 7.5,
        upMin: 1.5,
        upMax: 5.5,
        biasZ: 0,
        lifeMin: 0.22,
        lifeMax: 0.48
      });
      this.hudAccum = 1;
    }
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

  toggleNoPoliceMode() {
    this.setNoPoliceMode(!this.noPoliceMode);
    return this.noPoliceMode;
  }

  setNoPoliceMode(enabled) {
    this.noPoliceMode = !!enabled;
    if (this.noPoliceMode) {
      this.copDistance = 45;
      this.wantedLevel = 1;
      if (this.copLead) this.copLead.visible = false;
      if (this.copWing) this.copWing.visible = false;
      this._hideEscalationUnits();
      for (const fc of this.footCops) fc.mesh.visible = false;
      if (this.callbacks.onSirenFlash) this.callbacks.onSirenFlash(false, 0);
    } else if (this.state === 'playing' && !this.spectateActive) {
      this.copDistance = 17;
      if (this.onFoot) {
        for (let i = 0; i < this.footCops.length; i++) {
          const fc = this.footCops[i];
          const ang = this.foot.yaw + Math.PI + (i === 0 ? -0.45 : 0.45);
          fc.x = this.foot.x + Math.sin(ang) * 14;
          fc.z = this.foot.z + Math.cos(ang) * 14;
          fc.y = this.foot.y;
          fc.vy = 0;
          fc.onGround = true;
          fc.inBuilding = !!this.insidePortal;
          fc.breachTimer = 0;
          fc.stairTarget = null;
          fc.stairPhase = 0;
          fc.mesh.position.set(fc.x, fc.y, fc.z);
          fc.mesh.visible = true;
        }
      } else if (!this.flyingHeli) {
        const h = HEADINGS[this.headingIdx];
        if (this.copLead) {
          this.copLead.visible = true;
          this.copLead.position.set(this.worldX - h.fx * 6.5 - h.rx * 2.2, 0, this.worldZ - h.fz * 6.5 - h.rz * 2.2);
          this.copLead.rotation.set(0, this.carYaw, 0);
        }
        if (this.copWing) {
          this.copWing.visible = true;
          this.copWing.position.set(this.worldX - h.fx * 6.5 + h.rx * 2.2, 0, this.worldZ - h.fz * 6.5 + h.rz * 2.2);
          this.copWing.rotation.set(0, this.carYaw, 0);
        }
      }
    }
  }

  startGame() {
    this.sound.init();
    this.garageOpen = false;
    this.mapCutscene = null;
    this.nav = this.city.getInteriorNav();
    if (this.onFoot) {
      this._resetOnFootState();
    }
    // Restore any stolen heist loot & reset doors for the fresh run!
    if (this.nav) {
      for (const item of this.nav.loot) {
        item.stolen = false;
        if (item.mesh) item.mesh.visible = true;
      }
      for (const d of this.nav.doors) {
        d.isOpen = false;
        d.currentAngle = d.closedAngle;
        d.targetAngle = d.closedAngle;
        d.hinge.rotation.y = d.closedAngle;
      }
    }
    if (this.city && this.city.parkingLotStalls) {
      for (const st of this.city.parkingLotStalls) st.taken = false;
    }
    this.activeStall = null;
    this.activeCarId = this.selectedCarId;
    this._swapPlayerCarMesh(this.selectedCarId);

    for (const obs of this.obstacles) {
      this.scene.remove(obs);
    }
    this.obstacles = [];

    for (const coin of this.coins) {
      this.scene.remove(coin);
    }
    this.coins = [];

    for (const pk of this.pickups) {
      this.scene.remove(pk);
    }
    this.pickups = [];
    this._clearActiveEffects();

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
    this.lives = 3;
    this.hitInvulnTimer = 0;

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
    this.freeDriving = false;
    this.freeDriveSpeed = 0;
    this.flyingHeli = false;
    this.foot.peakAirY = 0.04;
    const hp = this.getActiveHelipad();
    this.heli.x = hp.padX;
    this.heli.y = hp.y;
    this.heli.z = hp.padZ;
    this.heli.yaw = 0;
    this.heli.pitch = 0;
    this.heli.roll = 0;
    this.heli.fwdSpeed = 0;
    this.heli.vy = 0;
    this.heli.rotorSpeed = 0;
    for (const k of Object.keys(this.heli.keys)) this.heli.keys[k] = false;
    if (this.playerHeli) {
      this.playerHeli.position.set(hp.padX, hp.y + 1.85, hp.padZ);
      this.playerHeli.rotation.set(0, 0, 0);
      this.playerHeli.visible = true;
    }
    this.camera.far = this.currentMapId === 'island' ? 760 : 620;
    this.camera.updateProjectionMatrix();
    this.scene.fog.density = this.currentMapId === 'island' ? 0.0024 : 0.0086;

    this.playerCar.position.set(this.worldX, 0, this.worldZ);
    this.playerCar.rotation.set(0, 0, 0);

    // Seed clean pursuit trail & cop positions evenly side-by-side right behind player
    this.copDistance = this.noPoliceMode ? 45 : 17;
    this.wantedLevel = 1;
    this._hideEscalationUnits();
    this.copLead.visible = !this.noPoliceMode;
    this.copWing.visible = !this.noPoliceMode;
    this.copLead.position.set(this.worldX - 2.3, 0, this.worldZ + 5.8);
    this.copLead.rotation.set(0, 0, 0);
    this.copWing.position.set(this.worldX + 2.3, 0, this.worldZ + 5.8);
    this.copWing.rotation.set(0, 0, 0);
    if (this.noPoliceMode && this.callbacks.onSirenFlash) {
      this.callbacks.onSirenFlash(false, 0);
    }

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
    this.pickupSpawnAccum = 0;
    this.trafficCarCounter = 0;

    // Seed initial live moving civilian traffic cars, golden coin trails & road Power-Ups / Depower-Ups!
    this._spawnCoinRowAhead(26, 4);
    this._spawnPickupAhead(44, 'powerup');
    this._spawnObstacleAhead(62, 1);
    this._spawnPickupAhead(96, 'depower');
    this._spawnObstacleAhead(122, 2);
    this._spawnCoinRowAhead(116, 4);
    this._spawnObstacleAhead(176, 1);
    // Also populate surrounding avenues so streets are immediately alive with traffic & pickups!
    for (let k = 0; k < 4; k++) this._spawnAmbientCityTraffic();
    for (let k = 0; k < 6; k++) this._spawnAmbientRoadPickup();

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

  _clearActiveEffects() {
    for (const k of Object.keys(this.activeEffects)) this.activeEffects[k] = 0;
    if (this.shieldAura) this.shieldAura.visible = false;
  }

  _pickRandomPickupType(forcedKind = null) {
    const powerIds = this.lives < 3 ? ['turbo', 'shield', 'magnet', 'heart', 'heart'] : ['turbo', 'shield', 'magnet', 'heart'];
    const depowerIds = ['slow', 'invert', 'heat'];
    const kind = forcedKind || (Math.random() < 0.60 ? 'powerup' : 'depower');
    const pool = kind === 'powerup' ? powerIds : depowerIds;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  /**
   * Spawns a glowing 3D Road Power-Up or Depower-Up ahead in a clear open lane!
   */
  _spawnPickupAhead(distAhead = 92, forcedKind = null) {
    if (this.pickups.length >= 12) return;
    const h = HEADINGS[this.headingIdx];
    const center = gridIndexToWorld(this.roadGridIdx);
    const baseX = h.axis === 'ns' ? center : this.worldX;
    const baseZ = h.axis === 'ew' ? center : this.worldZ;

    const lanes = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    for (const idx of lanes) {
      const cx = baseX + h.fx * distAhead + h.rx * LANES[idx];
      const cz = baseZ + h.fz * distAhead + h.rz * LANES[idx];
      if (!this._isInsideMap(cx, cz)) continue;
      const crowded = this.pickups.some((p) => (p.position.x - cx) ** 2 + (p.position.z - cz) ** 2 < 24 * 24);
      if (crowded) continue;

      const mesh = createRoadPickupMesh(this._pickRandomPickupType(forcedKind));
      mesh.position.set(cx, 0, cz);
      this.scene.add(mesh);
      this.pickups.push(mesh);
      return;
    }
  }

  /**
   * Keeps nearby downtown avenues dotted with live Power-Ups & Depower-Ups for BOTH Cars and People On Foot!
   */
  _spawnAmbientRoadPickup() {
    if (this.pickups.length >= 12) return;
    const refX = this.onFoot ? this.foot.x : this.worldX;
    const refZ = this.onFoot ? this.foot.z : this.worldZ;

    for (let attempt = 0; attempt < 8; attempt++) {
      const isNS = Math.random() < 0.5;
      const roadIdx = Math.floor(Math.random() * 4);
      const roadCoord = AVENUE_COORDS[roadIdx];
      const along = (Math.random() * 2 - 1) * 146;
      if (this._isNearAnyIntersection(along)) continue;
      const laneOff = LANES[Math.floor(Math.random() * 4)];
      const cx = isNS ? roadCoord + laneOff : along;
      const cz = isNS ? along : roadCoord + laneOff;

      const dSq = (cx - refX) ** 2 + (cz - refZ) ** 2;
      if (dSq < 16 * 16 || dSq > 165 * 165) continue;
      if (this.pickups.some((p) => (p.position.x - cx) ** 2 + (p.position.z - cz) ** 2 < 22 * 22)) continue;

      const mesh = createRoadPickupMesh(this._pickRandomPickupType());
      mesh.position.set(cx, 0, cz);
      this.scene.add(mesh);
      this.pickups.push(mesh);
      return;
    }
  }

  _applyRoadPickup(typeId) {
    const def = PICKUP_TYPES[typeId];
    if (!def) return;
    this.activeEffects[typeId] = Math.max(this.activeEffects[typeId], def.duration);

    if (def.kind === 'powerup') {
      this.sound.playPowerUp();
      this.score += 250;
      if (typeId === 'turbo') {
        this.nitro = Math.min(100, this.nitro + 55);
        this.copDistance = Math.min(45, this.copDistance + 6);
      } else if (typeId === 'heart') {
        if (this.lives < this.maxLives) {
          this.lives += 1;
        } else {
          this.score += 350;
        }
      } else if (typeId === 'magnet' && this.onFoot) {
        this.runCoins += 25;
        this.totalCoins += 25;
        this._saveProgress();
      }
    } else {
      this.sound.playDepowerUp();
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.35);
      if (typeId === 'heat') {
        this.nitro = Math.max(0, this.nitro - 40);
        this.copDistance = Math.max(3.5, this.copDistance - 6);
        this.wantedLevel = Math.min(5, this.wantedLevel + 1);
      }
    }

    const px = this.onFoot ? this.foot.x : this.worldX;
    const py = this.onFoot ? this.foot.y + 1.0 : 1.1;
    const pz = this.onFoot ? this.foot.z : this.worldZ;
    this.fx.spawnSparks(px, py, pz, def.kind === 'powerup' ? 22 : 18, {
      speedMin: 3,
      speedMax: 10,
      upMin: 2,
      upMax: 7,
      biasZ: 0,
      lifeMin: 0.22,
      lifeMax: 0.55
    });
    this.hudAccum = 1;
  }

  _updatePickupsAndEffects(dt) {
    if (this.hitInvulnTimer > 0) {
      this.hitInvulnTimer = Math.max(0, this.hitInvulnTimer - dt);
    }

    // Tick down all active Power-Up & Depower-Up timers
    for (const k of Object.keys(this.activeEffects)) {
      if (this.activeEffects[k] > 0) {
        this.activeEffects[k] = Math.max(0, this.activeEffects[k] - dt);
      }
    }

    // Sync translucent emerald Shield Bubble around your Car OR On-Foot Person!
    if (this.shieldAura) {
      const shielded = this.activeEffects.shield > 0 && this.state === 'playing';
      this.shieldAura.visible = shielded;
      if (shielded) {
        const pulse = 1 + Math.sin(this.sirenClock * 8) * 0.035;
        if (this.onFoot) {
          this.shieldAura.position.set(this.foot.x, this.foot.y + 0.95, this.foot.z);
          this.shieldAura.scale.set(0.85 * pulse, 1.15 * pulse, 0.85 * pulse);
        } else {
          this.shieldAura.position.set(this.worldX, 0.92, this.worldZ);
          this.shieldAura.rotation.y = this.carYaw;
          this.shieldAura.scale.set(1.55 * pulse, 1.18 * pulse, 2.75 * pulse);
        }
      }
    }

    // Keep nearby downtown streets dotted with pickups for both cars & on-foot players!
    if (this.pickups.length < 8 && Math.random() < dt * 1.4) {
      this._spawnAmbientRoadPickup();
    }

    const px = this.onFoot ? this.foot.x : this.worldX;
    const pz = this.onFoot ? this.foot.z : this.worldZ;
    const grabR = this.onFoot ? 1.65 : 2.35;

    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      const u = pk.userData;
      u.spinGroup.rotation.y += dt * (u.kind === 'powerup' ? 2.6 : -3.4);
      u.spinGroup.position.y = 1.05 + Math.sin(this.sirenClock * 3.8 + u.phase) * 0.18;
      const ringScale = 0.92 + Math.sin(this.sirenClock * 4.5 + u.phase) * 0.12;
      u.ground.scale.set(ringScale, ringScale, 1);

      const dx = pk.position.x - px;
      const dz = pk.position.z - pz;
      const dSq = dx * dx + dz * dz;

      if (dSq > 215 * 215) {
        this.scene.remove(pk);
        this.pickups.splice(i, 1);
        continue;
      }

      if (!(this.onFoot && this.insidePortal) && dSq <= grabR * grabR) {
        this._applyRoadPickup(u.typeId);
        this.scene.remove(pk);
        this.pickups.splice(i, 1);
      }
    }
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
   * Spawns a live moving civilian traffic car wave ahead along the player's current avenue!
   * Right lanes cruise with traffic (14..21 m/s); left lanes drive oncoming (15..22 m/s), always leaving open lanes!
   */
  _spawnObstacleAhead(distAhead = 132, forcedCount = null) {
    if (this.obstacles.length >= 9) return;
    const h = HEADINGS[this.headingIdx];
    const center = gridIndexToWorld(this.roadGridIdx);

    const baseX = h.axis === 'ns' ? center : this.worldX;
    const baseZ = h.axis === 'ew' ? center : this.worldZ;

    const spawnX = baseX + h.fx * distAhead;
    const spawnZ = baseZ + h.fz * distAhead;

    if (!this._isInsideMap(spawnX, spawnZ)) return;

    const alongCoord = h.axis === 'ns' ? spawnZ : spawnX;
    if (this._isNearAnyIntersection(alongCoord)) return;

    const difficulty = Math.min(1, this.distance / 2800);
    let count = forcedCount;
    if (count === null) {
      const r = Math.random();
      count = difficulty < 0.35 ? (r < 0.72 ? 1 : 2) : (r < 0.45 ? 1 : 2);
    }

    const laneIndices = [0, 1, 2, 3];
    for (let i = laneIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [laneIndices[i], laneIndices[j]] = [laneIndices[j], laneIndices[i]];
    }

    const chosen = laneIndices.slice(0, Math.min(count, 2));
    for (let i = 0; i < chosen.length; i++) {
      if (this.obstacles.length >= 9) break;
      const laneIdx = chosen[i];
      const laneOffset = LANES[laneIdx];
      const jitter = i === 0 ? 0 : (Math.random() - 0.5) * 14;

      const cx = spawnX + h.rx * laneOffset + h.fx * jitter;
      const cz = spawnZ + h.rz * laneOffset + h.fz * jitter;
      if (!this._isInsideMap(cx, cz)) continue;

      // Ensure generous clearance from every existing traffic car & player car
      const tooClose = this.obstacles.some((o) => Math.hypot(o.position.x - cx, o.position.z - cz) < 18);
      if (tooClose) continue;

      // Right lanes (+1.55, +4.65) travel WITH player; left lanes (-4.65, -1.55) travel ONCOMING!
      const isOncoming = laneIdx < 2;
      const dirHeadingIdx = isOncoming ? (this.headingIdx + 2) % 4 : this.headingIdx;
      const dirH = HEADINGS[dirHeadingIdx];
      // Lane offset relative to the traffic car's OWN travel heading
      const ownLaneOffset = isOncoming ? -laneOffset : laneOffset;

      const idx = (this.trafficCarCounter++ * 7 + 5) % CAR_CATALOG.length;
      const spec = CAR_CATALOG[idx];
      const plate = CIVILIAN_PLATES[this.trafficCarCounter % CIVILIAN_PLATES.length];
      const car = createPlayerCar(spec, plate, { lite: true, driverKind: 'civilian', driverVariant: this.trafficCarCounter % 6 });
      car.position.set(cx, 0, cz);
      car.rotation.set(0, dirH.yaw, 0);
      car.userData.isTraffic = true;
      car.userData.label = spec.name;
      car.userData.halfWidth = 0.96;
      car.userData.halfDepth = 2.18;
      car.userData.dirHeadingIdx = dirHeadingIdx;
      car.userData.roadGridIdx = this.roadGridIdx;
      car.userData.laneOffset = ownLaneOffset;
      car.userData.trafficSpeed = isOncoming ? (15 + Math.random() * 6.5) : (14 + Math.random() * 6.5);
      car.userData.lastTurnKey = '';
      car.userData.hit = false;

      this.scene.add(car);
      this.obstacles.push(car);
    }
  }

  /**
   * Spawns ambient moving civilian traffic on nearby downtown avenues (keeps streets alive while on foot!)
   */
  _spawnAmbientCityTraffic() {
    if (this.obstacles.length >= 9) return;
    const refX = this.onFoot ? this.foot.x : this.worldX;
    const refZ = this.onFoot ? this.foot.z : this.worldZ;

    // Pick a random avenue & heading near the player (40m..140m away)
    const dirHeadingIdx = Math.floor(Math.random() * 4);
    const dirH = HEADINGS[dirHeadingIdx];
    const roadGridIdx = Math.floor(Math.random() * 4);
    const roadCenter = gridIndexToWorld(roadGridIdx);
    const laneOffset = LANES[2 + Math.floor(Math.random() * 2)]; // Right-hand driving lanes relative to car's own heading!
    const along = -135 + Math.random() * 270;
    if (this._isNearAnyIntersection(along)) return;

    const cx = dirH.axis === 'ns' ? roadCenter + dirH.rx * laneOffset : along;
    const cz = dirH.axis === 'ew' ? roadCenter + dirH.rz * laneOffset : along;
    const dPlayer = Math.hypot(cx - refX, cz - refZ);
    if (dPlayer < 32 || dPlayer > 175) return;
    if (this.obstacles.some((o) => Math.hypot(o.position.x - cx, o.position.z - cz) < 20)) return;

    const idx = (this.trafficCarCounter++ * 11 + 2) % CAR_CATALOG.length;
    const spec = CAR_CATALOG[idx];
    const plate = CIVILIAN_PLATES[this.trafficCarCounter % CIVILIAN_PLATES.length];
    const car = createPlayerCar(spec, plate, { lite: true, driverKind: 'civilian', driverVariant: this.trafficCarCounter % 6 });
    car.position.set(cx, 0, cz);
    car.rotation.set(0, dirH.yaw, 0);
    car.userData.isTraffic = true;
    car.userData.label = spec.name;
    car.userData.halfWidth = 0.96;
    car.userData.halfDepth = 2.18;
    car.userData.dirHeadingIdx = dirHeadingIdx;
    car.userData.roadGridIdx = roadGridIdx;
    car.userData.laneOffset = laneOffset;
    car.userData.trafficSpeed = 14 + Math.random() * 7;
    car.userData.lastTurnKey = '';
    car.userData.hit = false;

    this.scene.add(car);
    this.obstacles.push(car);
  }

  /**
   * 3-Lives Damage Handler:
   * - If you still have > 1 heart, deducts 1 heart, blasts away the car/cop with a 2.2s grace period, and keeps you in the run!
   * - On your last heart, triggers the full BUSTED / Game Over sequence!
   */
  _consumeLifeOrBust({ reason, mode, hitCar = null, hitCop = null, dir = null, damage = 1 }) {
    if (this.state !== 'playing') return true;
    if (this.hitInvulnTimer > 0 && mode !== 'fall') {
      // Never phase through a second car or cop during brief post-hit grace — knock them flying without costing an extra heart!
      if (hitCar && dir) {
        this.fx.spawnExplosion(hitCar.position.x, 0.75, hitCar.position.z, dir.speed || 30);
        this._launchHitCar(hitCar, dir.fx, dir.fz, dir.rx, dir.rz, dir.speed || 30);
        this.shakeIntensity = Math.max(this.shakeIntensity, 0.45);
      } else if (mode === 'foot_cop' && hitCop) {
        const pushDx = hitCop.x - this.foot.x;
        const pushDz = hitCop.z - this.foot.z;
        const pushLen = Math.hypot(pushDx, pushDz) || 1;
        hitCop.x += (pushDx / pushLen) * 5.0;
        hitCop.z += (pushDz / pushLen) * 5.0;
      }
      return false;
    }

    if (this.lives > damage) {
      this.lives -= damage;
      this.hitInvulnTimer = mode === 'car_crash' ? 0.95 : mode === 'fall' ? 1.2 : 1.8;
      this.sound.playHeartLost();
      this.shakeIntensity = mode === 'fall' ? 0.65 : 0.78;
      this.hudAccum = 1;

      if (hitCar && dir) {
        this.fx.spawnExplosion(hitCar.position.x, 0.75, hitCar.position.z, dir.speed || 32);
        this._launchHitCar(hitCar, dir.fx, dir.fz, dir.rx, dir.rz, dir.speed || 32);
        if (mode === 'car_crash') {
          this.copDistance = Math.min(45, this.copDistance + 6);
          this.speed = Math.max(24, this.speed * 0.72);
        } else if (mode === 'foot_car') {
          this.foot.vy = 6.5;
          this.foot.onGround = false;
        }
      } else if (mode === 'car_boxed') {
        this.copDistance = 16;
        this.nitro = Math.min(100, this.nitro + 35);
        this.fx.spawnSparks(this.worldX, 0.8, this.worldZ, 28, { speedMin: 5, speedMax: 13, upMin: 2, upMax: 7, biasZ: 0 });
      } else if (mode === 'foot_cop' && hitCop) {
        const pushDx = hitCop.x - this.foot.x;
        const pushDz = hitCop.z - this.foot.z;
        const pushLen = Math.hypot(pushDx, pushDz) || 1;
        hitCop.x += (pushDx / pushLen) * 8.0;
        hitCop.z += (pushDz / pushLen) * 8.0;
        hitCop.vy = 5.4;
        hitCop.onGround = false;
        this.fx.spawnSparks(this.foot.x, this.foot.y + 1.0, this.foot.z, 26, { speedMin: 4, speedMax: 11, upMin: 2, upMax: 7, biasZ: 0 });
      } else if (mode === 'fall') {
        this.fx.spawnSparks(this.foot.x, this.foot.y + 0.3, this.foot.z, 22, { speedMin: 2.5, speedMax: 7.5, upMin: 1.5, upMax: 5.0, biasZ: 0 });
      }
      return false;
    }

    this.lives = 0;
    this.hudAccum = 1;
    if (mode === 'foot_car' || mode === 'foot_cop' || mode === 'fall') {
      if (hitCar && dir) {
        this.fx.spawnExplosion(hitCar.position.x, 0.75, hitCar.position.z, dir.speed || 20);
        this._launchHitCar(hitCar, dir.fx, dir.fz, dir.rx, dir.rz, dir.speed || 20);
      }
      this._triggerOnFootBust(reason);
    } else {
      this._triggerBust(reason, hitCar);
    }
    return true;
  }

  _launchHitCar(car, fx, fz, rx, rz, baseSpeed = 35) {
    const u = car.userData;
    u.hit = true;
    u.onFire = true;
    const sideSign = Math.random() > 0.5 ? 1 : -1;
    const launchSpd = 18 + Math.min(18, baseSpeed * 0.38) + Math.random() * 6;
    u.vx = fx * launchSpd + rx * sideSign * (7.5 + Math.random() * 6);
    u.vy = 13.5 + Math.random() * 5.0;
    u.vz = fz * launchSpd + rz * sideSign * (7.5 + Math.random() * 6);
    u.rx = (Math.random() > 0.5 ? 1 : -1) * (3.6 + Math.random() * 3.0);
    u.ry = sideSign * (4.5 + Math.random() * 3.2);
    u.rz = sideSign * (2.8 + Math.random() * 3.0);
    u.wallSparksCd = 0;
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
      this._launchHitCar(hitObstacle, h.fx, h.fz, h.rx, h.rz, this.speed);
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
      this.city.update(dt, this.spectate.x, this.spectate.y, this.spectate.z);
      this.city.updateInteriors(this.spectate.x, this.spectate.z);
      this.city.updateParkingLots(this.spectate.x, this.spectate.z, this.ownedSet, null);
      this.skyDome.position.set(this.spectate.x, 0, this.spectate.z);
      this.sunLight.position.set(this.spectate.x - 18, 26, this.spectate.z - 65);
      this.sunLight.target.position.set(this.spectate.x, 0, this.spectate.z);
      this.fx.update(dt, this.camera);
      return;
    }

    if (this.garageOpen || this.state === 'title') {
      this._updateGarageShowcase(dt);
    } else if (this.state === 'playing' && this.mapCutscene) {
      this._updateMapCutscene(dt);
      this.city.update(dt, this.heli.x, this.heli.y, this.heli.z);
      this.skyDome.position.set(this.heli.x, 0, this.heli.z);
      this.sunLight.position.set(this.heli.x - 18, 36, this.heli.z - 65);
      this.sunLight.target.position.set(this.heli.x, 0, this.heli.z);
      this.fx.update(dt, this.camera);
      return;
    } else if (this.state === 'playing' && this.flyingHeli) {
      this._updateFlyingHeli(dt);
      this._updateCivilians(dt, this.heli.x, this.heli.z);
      this.city.update(dt, this.heli.x, this.heli.y, this.heli.z);
      this.city.updateParkingLots(this.heli.x, this.heli.z, this.ownedSet, this.activeCarId);
      this.skyDome.position.set(this.heli.x, 0, this.heli.z);
      this.sunLight.position.set(this.heli.x - 18, 26, this.heli.z - 65);
      this.sunLight.target.position.set(this.heli.x, 0, this.heli.z);
      this.fx.update(dt, this.camera);
      return;
    } else if (this.state === 'playing' && this.onFoot) {
      this._updateOnFoot(dt);
      this._updateCivilians(dt, this.foot.x, this.foot.z);
      this.city.update(dt, this.foot.x, this.foot.y + 1.1, this.foot.z);
      this.city.updateInteriors(this.foot.x, this.foot.z);
      this.city.updateParkingLots(this.foot.x, this.foot.z, this.ownedSet, this.activeCarId);
      this.skyDome.position.set(this.foot.x, 0, this.foot.z);
      this.sunLight.position.set(this.foot.x - 18, 26, this.foot.z - 65);
      this.sunLight.target.position.set(this.foot.x, 0, this.foot.z);
      this.fx.update(dt, this.camera);
      return;
    } else if (this.state === 'playing') {
      this._updatePlaying(dt);
    } else if (this.state === 'busting') {
      this._updateBusting(dt);
    } else if (this.state === 'gameover') {
      this._updateGameOver(dt);
    }

    // Animate walking sidewalk civilians, car drivers, Central Fountain/Lagoon, Parking Lots, sky dome & sun shadows!
    const playerSteerAnim = this.keys.right ? 1 : this.keys.left ? -1 : 0;
    this._animateCarDrivers(dt, playerSteerAnim);
    this._updateCivilians(dt, this.worldX, this.worldZ);
    this.city.update(dt, this.worldX, 1.2, this.worldZ);
    this.city.updateParkingLots(this.worldX, this.worldZ, this.ownedSet, this.activeCarId);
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
   * Computes exact walkable elevation on ANY of the 126 staircases (switchback or single-flight)!
   */
  _sampleStairElevation(x, z, curY) {
    if (!this.nav) return null;
    let bestY = null;
    let bestDiff = 99;

    for (const s of this.nav.stairs) {
      const topY = s.baseY + s.rise;
      if (curY < s.baseY - 1.3 || curY > topY + 1.3) continue;

      const dx = x - s.cx;
      const dz = z - s.cz;
      if (dx * dx + dz * dz > 56) continue;

      // World -> Stair Local (inverse Y rotation)
      const cosR = Math.cos(s.ry);
      const sinR = Math.sin(s.ry);
      const lx = dx * cosR - dz * sinR;
      const lz = dx * sinR + dz * cosR;

      const sampleFlightTop = (yStart, yEnd, t, nSteps = 9) => {
        // Exact visual top surface of each BoxGeometry(flightW, stepH + 0.08, stepD + 0.06) step tread!
        // Rides flush across the leading step noses (+0.85/nSteps + 0.045) so feet NEVER sink/phase into steps!
        const fRise = yEnd - yStart;
        const stepOff = Math.min(1, t + 0.85 / nSteps);
        const noseY = yStart + stepOff * fRise + 0.045;
        return Math.min(yEnd + 0.04, noseY);
      };

      if (s.type === 'single') {
        if (Math.abs(lx) <= s.flightW * 0.62 && lz >= -s.halfRun - 0.35 && lz <= s.halfRun + 0.35) {
          const t = THREE.MathUtils.clamp((s.halfRun - lz) / (2 * s.halfRun), 0, 1);
          const cy = sampleFlightTop(s.baseY + 0.05, topY, t, 9);
          const diff = Math.abs(cy - curY);
          if (cy <= curY + 1.45 && cy >= curY - 1.8 && diff < bestDiff) {
            bestDiff = diff;
            bestY = cy;
          }
        }
      } else {
        const midY = s.baseY + 0.05 + (s.rise - 0.05) * 0.5;
        const maxOuter = s.offsetX + s.flightW * 0.58;
        const cands = [];

        // Mid-Landing platform (visual slab top is at midY + 0.03)
        if (Math.abs(lx) <= maxOuter && lz >= -s.halfRun - s.landD - 0.25 && lz <= -s.halfRun + 0.20) {
          cands.push(midY + 0.03);
        }
        // Flight 1 (Left half: lower floor +halfRun -> mid-landing -halfRun)
        if (lx >= -maxOuter && lx <= 0.10 && lz >= -s.halfRun - 0.20 && lz <= s.halfRun + 0.40) {
          const t = THREE.MathUtils.clamp((s.halfRun - lz) / (2 * s.halfRun), 0, 1);
          cands.push(sampleFlightTop(s.baseY + 0.05, midY, t, 9));
        }
        // Flight 2 (Right half: mid-landing -halfRun -> upper floor +halfRun)
        if (lx >= -0.10 && lx <= maxOuter && lz >= -s.halfRun - 0.20 && lz <= s.halfRun + 0.40) {
          const t = THREE.MathUtils.clamp((lz + s.halfRun) / (2 * s.halfRun), 0, 1);
          cands.push(sampleFlightTop(midY, topY, t, 9));
        }

        for (const cy of cands) {
          const diff = Math.abs(cy - curY);
          if (cy <= curY + 1.45 && cy >= curY - 1.8 && diff < bestDiff) {
            bestDiff = diff;
            bestY = cy;
          }
        }
      }
    }
    return bestY;
  }

  /**
   * Builds live 3D AABBs for parked cars, pursuit vehicles & road obstacles outdoors (solid, jumpable onto hoods/roofs!)
   */
  _getDynamicOutdoorBoxes() {
    const boxes = [];
    const addVeh = (mesh, halfW, halfD, h, jumpable = true) => {
      if (!mesh || !mesh.visible) return;
      const c = Math.abs(Math.cos(mesh.rotation.y));
      const s = Math.abs(Math.sin(mesh.rotation.y));
      const rx = halfW * c + halfD * s;
      const rz = halfW * s + halfD * c;
      boxes.push({
        minX: mesh.position.x - rx,
        maxX: mesh.position.x + rx,
        minY: mesh.position.y,
        maxY: mesh.position.y + h,
        minZ: mesh.position.z - rz,
        maxZ: mesh.position.z + rz,
        jumpable
      });
    };
    addVeh(this.playerCar, 1.02, 2.25, 1.38, true);
    addVeh(this.copLead, 1.02, 2.25, 1.48, true);
    addVeh(this.copWing, 1.02, 2.25, 1.48, true);
    addVeh(this.tankUnit, 1.65, 3.25, 2.35, false);
    addVeh(this.fbiUnit, 1.12, 2.55, 1.85, false);
    addVeh(this.swatUnit, 1.30, 3.10, 2.40, false);
    // Solid 3D colliders for BOTH crashed wrecks AND stopped/slow traffic cars (e.g. traffic jam behind a crash — NEVER phase through stopped cars on foot!)
    for (const obs of this.obstacles) {
      if (!obs || !obs.visible || !obs.userData) continue;
      if (obs.position.y > 2.2) continue;
      const isStoppedOrWreck = !!obs.userData.hit || (obs.userData.curSpeed ?? 16) <= 3.5;
      if (!isStoppedOrWreck) continue;
      const dx = obs.position.x - this.foot.x;
      const dz = obs.position.z - this.foot.z;
      if (dx * dx + dz * dz > 26 * 26) continue;
      const c = Math.abs(Math.cos(obs.rotation.y));
      const s = Math.abs(Math.sin(obs.rotation.y));
      const rx = 1.06 * c + 2.28 * s;
      const rz = 1.06 * s + 2.28 * c;
      boxes.push({
        minX: obs.position.x - rx,
        maxX: obs.position.x + rx,
        minY: 0,
        maxY: Math.max(1.38, obs.position.y + 1.25),
        minZ: obs.position.z - rz,
        maxZ: obs.position.z + rz,
        jumpable: true
      });
    }
    // Solid 3D colliders for nearby parked surface Parking Lot cars (within 24m)
    if (this.city && this.city.parkingLotStalls) {
      const fx = this.foot.x;
      const fz = this.foot.z;
      for (const st of this.city.parkingLotStalls) {
        if (st.taken || st.spec.id === this.activeCarId || !st.mesh || !st.mesh.visible) continue;
        const dx = st.x - fx;
        const dz = st.z - fz;
        if (dx * dx + dz * dz > 24 * 24) continue;
        boxes.push({
          minX: st.x - 1.05,
          maxX: st.x + 1.05,
          minY: 0.06,
          maxY: 1.48,
          minZ: st.z - 2.25,
          maxZ: st.z + 2.25,
          jumpable: true
        });
      }
    }
    return boxes;
  }

  /**
   * True 3D AABB horizontal solver: blocks solid props/walls while feet are below their top,
   * and lets you JUMP CLEANLY OVER low walls (0.94m sidewalk barriers, couches, beds, desks, benches!)
   */
  _resolveBoxes3D(x, z, y, boxes, radius) {
    let rx = x;
    let rz = z;
    let hitJumpable = false;
    const headY = y + 1.68;

    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        // Vertical clearance: if you jumped above the top of the wall/couch/barrier, glide right over it!
        if (y >= b.maxY - 0.16 || headY <= b.minY + 0.08) continue;

        const minX = b.minX - radius;
        const maxX = b.maxX + radius;
        const minZ = b.minZ - radius;
        const maxZ = b.maxZ + radius;
        if (rx > minX && rx < maxX && rz > minZ && rz < maxZ) {
          const dLeft = rx - minX;
          const dRight = maxX - rx;
          const dTop = rz - minZ;
          const dBot = maxZ - rz;
          const m = Math.min(dLeft, dRight, dTop, dBot);
          if (m === dLeft) rx = minX;
          else if (m === dRight) rx = maxX;
          else if (m === dTop) rz = minZ;
          else rz = maxZ;
          if (b.jumpable) hitJumpable = true;
        }
      }
    }
    return { x: rx, z: rz, hitJumpable };
  }

  /**
   * Exact 3D collider push helper supporting BOTH rectangular boxes (with minY/maxY tiers)
   * AND tapered conical/cylindrical landmarks (Volcano, Lighthouse, Control Tower)!
   */
  _pushFromBuildingCollider(x, z, y, bc, radius) {
    if (bc.minY !== undefined && y + 1.6 < bc.minY) return { x, z, hit: false };
    if (bc.maxY !== undefined && y >= bc.maxY - 0.55) return { x, z, hit: false };

    if (bc.isCone) {
      const span = Math.max(0.01, bc.maxY - (bc.minY || 0));
      const t = THREE.MathUtils.clamp((y - (bc.minY || 0)) / span, 0, 1);
      const rAtY = THREE.MathUtils.lerp(bc.rBottom, bc.rTop, t) + radius;
      const dx = x - bc.cx;
      const dz = z - bc.cz;
      const dSq = dx * dx + dz * dz;
      if (dSq < rAtY * rAtY) {
        const d = Math.sqrt(dSq) || 0.001;
        return { x: bc.cx + (dx / d) * rAtY, z: bc.cz + (dz / d) * rAtY, hit: true };
      }
      return { x, z, hit: false };
    }

    const minX = bc.minX - radius;
    const maxX = bc.maxX + radius;
    const minZ = bc.minZ - radius;
    const maxZ = bc.maxZ + radius;
    if (x > minX && x < maxX && z > minZ && z < maxZ) {
      const dL = x - minX;
      const dR = maxX - x;
      const dT = z - minZ;
      const dB = maxZ - z;
      const m = Math.min(dL, dR, dT, dB);
      if (m === dL) return { x: minX, z, hit: true };
      if (m === dR) return { x: maxX, z, hit: true };
      if (m === dT) return { x, z: minZ, hit: true };
      return { x, z: maxZ, hit: true };
    }
    return { x, z, hit: false };
  }

  /**
   * Resolves horizontal wall, partition, door, furniture, sidewalk barrier, vehicle & fountain collisions!
   */
  _resolveFootCollisions(prevX, prevZ, nextX, nextZ, y, inBuilding, radius = 0.34, autoOpenDoors = false) {
    let x = nextX;
    let z = nextZ;
    let hitJumpable = false;

    if (inBuilding && this.insideRooms.length > 0) {
      // Find the room matching current floor height (or closest room in this building)
      let room = this.insideRooms[0];
      let bestFloorDiff = 999;
      for (const r of this.insideRooms) {
        const diff = Math.abs(y - r.floorY);
        if (diff < bestFloorDiff) {
          bestFloorDiff = diff;
          room = r;
        }
      }

      // Clamp cleanly inside room perimeter walls
      x = THREE.MathUtils.clamp(x, room.minX + radius, room.maxX - radius);
      z = THREE.MathUtils.clamp(z, room.minZ + radius, room.maxZ - radius);

      // Enforce partition walls, closed doors AND swung-open door panels (NEVER phase through an open door!)
      for (const pt of room.partitions) {
        // Only collide with partitions on the room's floor level
        if (y < room.floorY - 0.8 || y > room.ceilY - 0.5) continue;
        const cosR = Math.cos(pt.ry);
        const sinR = Math.sin(pt.ry);
        const relX = x - pt.worldX;
        const relZ = z - pt.worldZ;
        let plx = relX * cosR - relZ * sinR;
        let plz = relX * sinR + relZ * cosR;

        if (Math.abs(plx) <= pt.span * 0.5 + radius * 0.4 && Math.abs(plz) < radius + 0.14) {
          const inDoorway = pt.doorW > 0 && Math.abs(plx - pt.doorOffset) < pt.doorW * 0.45;
          if (inDoorway && autoOpenDoors && pt.doorRec && !pt.doorRec.isOpen && pt.doorRec.hinge) {
            pt.doorRec.isOpen = true;
            pt.doorRec.targetAngle = pt.doorRec.openAngle;
          }
          if (!inDoorway || !pt.doorRec || !pt.doorRec.isOpen) {
            const pRelX = prevX - pt.worldX;
            const pRelZ = prevZ - pt.worldZ;
            const prevPlz = pRelX * sinR + pRelZ * cosR;
            const side = prevPlz >= 0 ? 1 : -1;
            plz = side * (radius + 0.15);
            x = pt.worldX + plx * cosR + plz * sinR;
            z = pt.worldZ - plx * sinR + plz * cosR;
          }
        }

        // Solid collision against the live swung-open wooden/steel door leaf panel so you can NEVER phase through an open door!
        if (pt.doorW > 0 && pt.doorRec && pt.doorRec.hinge && Math.abs(pt.doorRec.currentAngle) > 0.12) {
          const ang = pt.doorRec.currentAngle;
          const hx = pt.doorOffset - pt.doorW * 0.5 + 0.06;
          const hz = 0;
          const leafLen = Math.max(0.5, pt.doorW - 0.14);
          const ldx = Math.cos(ang) * leafLen;
          const ldz = -Math.sin(ang) * leafLen;
          const proj = THREE.MathUtils.clamp(((plx - hx) * ldx + (plz - hz) * ldz) / (leafLen * leafLen), 0, 1);
          const cx = hx + ldx * proj;
          const cz = hz + ldz * proj;
          const ddx = plx - cx;
          const ddz = plz - cz;
          const dSq = ddx * ddx + ddz * ddz;
          const minD = radius + 0.09;
          if (dSq < minD * minD) {
            let nx = 0;
            let nz = 1;
            if (dSq > 1e-6) {
              const d = Math.sqrt(dSq);
              nx = ddx / d;
              nz = ddz / d;
            } else {
              nx = Math.sin(ang);
              nz = Math.cos(ang);
            }
            plx = cx + nx * minD;
            plz = cz + nz * minD;
            x = pt.worldX + plx * cosR + plz * sinR;
            z = pt.worldZ - plx * sinR + plz * cosR;
          }
        }
      }

      // Enforce ALL solid 3D room furniture, couches, beds, desks, counters, plants, pillars & stair railings across current + adjacent overlapping floor!
      for (const r of this.insideRooms) {
        if (y < r.floorY - 0.6 || y > r.ceilY + 1.25) continue;
        if (r.props && r.props.length > 0) {
          const res = this._resolveBoxes3D(x, z, y, r.props, radius);
          x = res.x;
          z = res.z;
          if (res.hitJumpable) hitJumpable = true;
        }
      }
      // Solid collision against indoor civilians (both seated AND walking -> never walk through people!)
      if (this.indoorCivilians) {
        const minSep = radius + 0.38;
        for (const c of this.indoorCivilians) {
          if (!c.active || Math.abs(y - c.y) > 1.45) continue;
          const dx = x - c.x;
          const dz = z - c.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < minSep * minSep && dSq > 1e-6) {
            const d = Math.sqrt(dSq);
            const overlap = minSep - d;
            const nx = dx / d;
            const nz = dz / d;
            if (c.kind === 'walk') {
              x += nx * overlap * 0.60;
              z += nz * overlap * 0.60;
              c.x -= nx * overlap * 0.45;
              c.z -= nz * overlap * 0.45;
            } else {
              x += nx * overlap;
              z += nz * overlap;
            }
          }
        }
      }
      return { x, z, room, hitJumpable };
    }

    // Outdoors: enforce the exact curved blue Map Boundary Dome + keep outside solid building footprints & Central Fountain!
    const domeMaxR = MAP_DOME.radius - Math.max(radius, 0.85);
    const domeR = Math.hypot(x, z);
    if (domeR > domeMaxR && domeR > 0.001) {
      x = (x / domeR) * domeMaxR;
      z = (z / domeR) * domeMaxR;
    }

    // Central Grand Marble Water Fountain: exact visual outer marble rim (r = 18.60m, top y = 2.06m) + inner tiers (r = 8.4m)!
    const fDist = Math.hypot(x, z);
    const rimR = 18.60 + radius;
    if (y < 1.92 && fDist < rimR && fDist > 0.01) {
      x = (x / fDist) * rimR;
      z = (z / fDist) * rimR;
      hitJumpable = true;
    } else if (y < 13.8 && fDist < 8.35 + radius && fDist > 0.01) {
      x = (x / fDist) * (8.35 + radius);
      z = (z / fDist) * (8.35 + radius);
    }

    for (const bc of this.city.buildingColliders) {
      const resB = this._pushFromBuildingCollider(x, z, y, bc, radius);
      x = resB.x;
      z = resB.z;
    }

    // Enforce ALL solid stone sidewalk jersey barriers (must JUMP over!), hedges, benches, planters, columns & parking walls!
    if (this.city.worldColliders && this.city.worldColliders.length > 0) {
      const resW = this._resolveBoxes3D(x, z, y, this.city.worldColliders, radius);
      x = resW.x;
      z = resW.z;
      if (resW.hitJumpable) hitJumpable = true;
    }

    // Enforce Parking Garage parked civilian cars
    if (this.nav && this.nav.garageProps && this.nav.garageProps.length > 0) {
      const resG = this._resolveBoxes3D(x, z, y, this.nav.garageProps, radius);
      x = resG.x;
      z = resG.z;
      if (resG.hitJumpable) hitJumpable = true;
    }

    // Enforce live parked getaway car, police cruisers, tank/FBI/SWAT & street obstacles!
    const dynBoxes = this._getDynamicOutdoorBoxes();
    if (dynBoxes.length > 0) {
      const resD = this._resolveBoxes3D(x, z, y, dynBoxes, radius);
      x = resD.x;
      z = resD.z;
      if (resD.hitJumpable) hitJumpable = true;
    }

    // Solid collision against outdoor sidewalk civilians (cannot pass through people on foot; bumping shoves them cleanly!)
    if (this.civilians && !autoOpenDoors) {
      const minSep = radius + 0.38;
      for (const c of this.civilians) {
        if (!c.mesh.visible || c.diving || Math.abs(y - c.y) > 1.45) continue;
        const dx = x - c.x;
        const dz = z - c.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < minSep * minSep && dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const overlap = minSep - d;
          const nx = dx / d;
          const nz = dz / d;
          // Player feels solid resistance while bumping the civilian slightly back & startling them!
          x += nx * overlap * 0.58;
          z += nz * overlap * 0.58;
          c.x -= nx * overlap * 0.52;
          c.z -= nz * overlap * 0.52;
          c.pushX = THREE.MathUtils.clamp(c.pushX - nx * overlap * 0.52, -1.1, 1.1);
          c.pushZ = THREE.MathUtils.clamp(c.pushZ - nz * overlap * 0.52, -1.1, 1.1);
          c.panicTimer = Math.max(c.panicTimer, 0.8);
        }
      }
    }

    return { x, z, room: null, hitJumpable };
  }

  _samplePropTopY(x, z, curY, boxes, pad = 0.24) {
    let topY = null;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (b.maxY > curY + 0.34) continue;
      if (x >= b.minX - pad && x <= b.maxX + pad && z >= b.minZ - pad && z <= b.maxZ + pad) {
        if (topY === null || b.maxY > topY) topY = b.maxY;
      }
    }
    return topY;
  }

  _getFloorSupportY(x, z, curY, inBuilding, activeRoom) {
    // 1. Check real walkable 3D staircases first (works both inside buildings & on Parking Garage!)
    const stairY = this._sampleStairElevation(x, z, curY);
    if (stairY !== null) return stairY;

    if (inBuilding && this.insideRooms.length > 0) {
      // Find the highest solid room floor at or slightly above feet (skipping open stairwell cutout holes!)
      let bestFloor = null;
      for (const r of this.insideRooms) {
        if (r.floorY > curY + 1.05) continue;
        // If this room has an open stairwell floor cutout and we're standing over the hole, fall/step to stair or floor below!
        if (r.hasFloorHole && r.holeWorld) {
          const hw = r.holeWorld;
          if (x > hw.minX + 0.15 && x < hw.maxX - 0.15 && z > hw.minZ + 0.15 && z < hw.maxZ - 0.15) {
            continue;
          }
        }
        if (bestFloor === null || r.floorY > bestFloor) {
          bestFloor = r.floorY;
        }
      }
      let base = bestFloor !== null ? bestFloor : (activeRoom ? activeRoom.floorY : this.insidePortal.intY);
      // Allow standing cleanly ON TOP of couches, beds, desks & tables when you jump onto them!
      if (activeRoom && activeRoom.props) {
        const propTop = this._samplePropTopY(x, z, curY, activeRoom.props, 0.22);
        if (propTop !== null && propTop > base) base = propTop;
      }
      return base;
    }

    let baseY = 0.04;

    // Outdoors: check open-air Multi-Level Parking Garage decks & Apex Helipad Rooftop!
    if (this.nav) {
      for (const dk of this.nav.garageDecks) {
        if (x >= dk.minX && x <= dk.maxX && z >= dk.minZ && z <= dk.maxZ && dk.y <= curY + 0.38) {
          if (dk.y > baseY) baseY = dk.y;
        }
      }
      if (this.nav.garageProps) {
        const gpTop = this._samplePropTopY(x, z, curY, this.nav.garageProps, 0.22);
        if (gpTop !== null && gpTop > baseY) baseY = gpTop;
      }
    }

    // Also allow standing on top of flat city rooftops & circular towers/volcano rim if you land the helicopter on them!
    for (const bc of this.city.buildingColliders) {
      if (!bc.maxY || bc.maxY > curY + 0.55) continue;
      if (bc.isCone) {
        const dx = x - bc.cx;
        const dz = z - bc.cz;
        if (dx * dx + dz * dz <= bc.rTop * bc.rTop && bc.maxY > baseY) baseY = bc.maxY;
      } else if (x >= bc.minX && x <= bc.maxX && z >= bc.minZ && z <= bc.maxZ) {
        if (bc.maxY > baseY) baseY = bc.maxY;
      }
    }

    // Central Grand Marble Water Fountain: outer marble step (r=18.55..19.65 -> y=0.50), rim (r=16.7..18.6 -> y=2.06), water pool (r<16.8 -> y=1.24)!
    const fDistSupp = Math.hypot(x, z);
    if (fDistSupp <= 19.65 && fDistSupp >= 18.55) {
      if (0.50 > baseY) baseY = 0.50;
    } else if (fDistSupp < 18.65 && fDistSupp >= 16.65 && curY >= 1.65) {
      if (2.06 > baseY) baseY = 2.06;
    } else if (fDistSupp < 16.65 && fDistSupp >= 8.35 && curY >= 0.90) {
      if (1.24 > baseY) baseY = 1.24;
    }

    // Central Fountain Plaza 4 raised grass lawns (top y = 0.40m) & marble borders (top y = 0.35m) — zero grass phasing!
    for (const [qx, qz] of [
      [-34.2, -34.2],
      [34.2, -34.2],
      [-34.2, 34.2],
      [34.2, 34.2]
    ]) {
      const adx = Math.abs(x - qx);
      const adz = Math.abs(z - qz);
      if (adx <= 9.95 && adz <= 9.95) {
        if (0.40 > baseY) baseY = 0.40;
      } else if (adx <= 10.65 && adz <= 10.65) {
        if (0.35 > baseY) baseY = 0.35;
      }
    }

    // First National Bank: 8 real classical marble front steps (x: -106..-86, z: -78..-72.4) + raised portico platform (y = 1.84m)!
    if (x >= -106.1 && x <= -85.9 && z >= -78.05 && z <= -72.35) {
      const stepIdx = THREE.MathUtils.clamp(Math.floor((-72.4 - z) / 0.70), 0, 7);
      const stepY = 0.04 + (stepIdx + 1) * 0.225;
      if (stepY <= curY + 0.65 && stepY > baseY) baseY = stepY;
    }
    if (x >= -118 && x <= -74 && z >= -114 && z <= -78.0 && curY >= 1.42) {
      if (1.84 > baseY) baseY = 1.84;
    }

    // Allow jumping & standing cleanly ON TOP of concrete sidewalk barriers, hedges, benches, planters & cars!
    const wTop = this._samplePropTopY(x, z, curY, this.city.worldColliders, 0.24);
    if (wTop !== null && wTop > baseY) baseY = wTop;

    const dynTop = this._samplePropTopY(x, z, curY, this._getDynamicOutdoorBoxes(), 0.22);
    if (dynTop !== null && dynTop > baseY) baseY = dynTop;

    return baseY;
  }

  /**
   * Solid overhead concrete ceiling collision for the Multi-Level Parking Garage!
   * Prevents jumping on top of a parked garage car and clipping through the solid concrete deck above.
   */
  _clampOverheadCeiling(x, z, prevY, nextY, vy, inBuilding) {
    if (inBuilding || !this.nav || !this.nav.garageDecks) {
      return { y: nextY, vy };
    }
    let y = nextY;
    let outVy = vy;
    for (const dk of this.nav.garageDecks) {
      if (dk.isLanding) continue;
      if (x < dk.minX || x > dk.maxX || z < dk.minZ || z > dk.maxZ) continue;
      // Only check decks strictly ABOVE our feet before this jump frame!
      if (prevY < dk.y - 0.55) {
        const slabUnderside = dk.y - 0.68;
        const maxFeetY = slabUnderside - 1.66;
        if (y > maxFeetY) {
          y = maxFeetY;
          if (outVy > 0) outVy = 0;
        }
      }
    }
    return { y, vy: outVy };
  }

  _animateDoors(dt) {
    if (!this.nav) return;
    const rate = Math.min(1, dt * 8.0);
    for (const d of this.nav.doors) {
      if (Math.abs(d.targetAngle - d.currentAngle) > 0.002) {
        d.currentAngle += (d.targetAngle - d.currentAngle) * rate;
        d.hinge.rotation.y = d.currentAngle;
      }
    }
    // Smoothly slide open/shut pleated window curtains!
    if (this.nav.curtains) {
      for (const c of this.nav.curtains) {
        if (Math.abs(c.targetScale - c.curScale) > 0.002) {
          c.curScale += (c.targetScale - c.curScale) * rate;
          c.leftPivot.scale.x = c.curScale;
          c.rightPivot.scale.x = c.curScale;
        }
      }
    }
    // Also animate interior commercial EXIT double doors!
    if (this.nav.portals) {
      for (const p of this.nav.portals) {
        const dl = p.exitDoorLeaves;
        if (!dl || !dl.leftHinge || !dl.rightHinge) continue;
        if (dl.closeTimer > 0) {
          dl.closeTimer -= dt;
          if (dl.closeTimer <= 0) dl.targetAngle = 0;
        }
        if (Math.abs(dl.targetAngle - dl.curAngle) > 0.002) {
          dl.curAngle += (dl.targetAngle - dl.curAngle) * rate;
          dl.leftHinge.rotation.y = dl.curAngle;
          dl.rightHinge.rotation.y = -dl.curAngle;
        }
      }
    }
    // Smooth walk-through building entry/exit transition so you watch the double doors visibly swing open!
    if (this.doorTransition) {
      const tr = this.doorTransition;
      tr.timer += dt;
      const t = THREE.MathUtils.clamp(tr.timer / tr.dur, 0, 1);
      const ease = t * t * (3 - 2 * t);
      this.foot.x = THREE.MathUtils.lerp(tr.startX, tr.endX, ease);
      this.foot.y = THREE.MathUtils.lerp(tr.startY, tr.endY, ease);
      this.foot.z = THREE.MathUtils.lerp(tr.startZ, tr.endZ, ease);
      this.foot.vy = 0;
      this.foot.onGround = true;
      this.foot.peakAirY = this.foot.y;
      if (t >= 1) {
        const p = tr.portal;
        this.doorTransition = null;
        this.foot.yaw = tr.endYaw;
        this.foot.pitch = 0;
        if (tr.kind === 'enter') {
          this.insidePortal = p;
          this.insideRooms = this.nav.rooms.filter(
            (r) => Math.hypot(r.x - p.room.x, r.z - p.room.z) < 2.0
          );
          this._populateBuildingCivilians(this.insideRooms);
          for (let i = 0; i < this.footCops.length; i++) {
            const fc = this.footCops[i];
            fc.inBuilding = false;
            fc.breachTimer = 3.2 + i * 2.4;
            fc.stairTarget = null;
            fc.stairPhase = 0;
          }
          if (this.callbacks.onModeChange) {
            this.callbacks.onModeChange({ onFoot: true, insideBuilding: p.name, prompt: '' });
          }
        } else {
          this.insidePortal = null;
    this.doorTransition = null;
          this.insideRooms = [];
          this._clearBuildingCivilians();
          for (let i = 0; i < this.footCops.length; i++) {
            const fc = this.footCops[i];
            fc.inBuilding = false;
            fc.breachTimer = 0;
            fc.stairTarget = null;
            fc.stairPhase = 0;
            fc.x = p.extX - p.extNx * (2.5 + i * 2.0) + (i === 0 ? -1.4 : 1.4);
            fc.y = p.extY;
            fc.z = p.extZ - p.extNz * (2.5 + i * 2.0);
            fc.mesh.position.set(fc.x, fc.y, fc.z);
          }
          if (this.callbacks.onModeChange) {
            this.callbacks.onModeChange({ onFoot: true, insideBuilding: null, prompt: '' });
          }
        }
      }
    }
  }

  _findBestInteractable() {
    const f = this.foot;
    const eyeY = f.y + 1.65;
    const fwdX = -Math.sin(f.yaw);
    const fwdZ = -Math.cos(f.yaw);

    let best = null;
    let bestScore = 999;

    const consider = (cand, x, y, z, maxDist) => {
      const dx = x - f.x;
      const dy = y - eyeY;
      const dz = z - f.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > maxDist) return;
      const horiz = Math.hypot(dx, dz) || 1;
      const dot = (dx * fwdX + dz * fwdZ) / horiz;
      // Favor targets closer AND in front of where the player is looking
      const score = dist - dot * 1.35;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    };

    if (!this.insidePortal) {
      // 0. Flyable Rooftop Getaway Helicopter over Downtown City!
      if (this.playerHeli && Math.abs(f.y - this.heli.y) <= 4.5) {
        consider(
          { type: 'helicopter', prompt: '[E / G] FLY HELICOPTER 🚁' },
          this.heli.x, this.heli.y + 1.4, this.heli.z, 6.4
        );
      }
      // 0b. Roof Stair Access Bulkhead back down into Apex West Tower
      const hp = this.getActiveHelipad();
      if (f.y > hp.y - 4.0 && hp.bulkheadX !== undefined) {
        consider(
          { type: 'enter_roof_stairs', prompt: '[E] TAKE STAIRS DOWN INTO APEX TOWER' },
          hp.bulkheadX, hp.y + 1.4, hp.bulkheadZ, 5.2
        );
      }
      // 1. Get back into parked car
      if (this.parkedCarPos) {
        consider(
          { type: 'car', prompt: '[E / G] GET IN CAR' },
          this.parkedCarPos.x, 1.0, this.parkedCarPos.z, 5.8
        );
      }
      // 1b. Ride ANY of the 100 unique cars parked in the 8 downtown Parking Lots!
      if (this.city && this.city.parkingLotStalls) {
        for (const st of this.city.parkingLotStalls) {
          if (st.taken || st.spec.id === this.activeCarId) continue;
          consider(
            {
              type: 'lot_car',
              stall: st,
              prompt: `[E] DRIVE ${st.spec.name}`
            },
            st.x, 1.0, st.z, 4.7
          );
        }
      }
      // 2. Enter any building through its street-facing entrance door
      if (this.nav) {
        for (const p of this.nav.portals) {
          consider(
            { type: 'enter_building', portal: p, prompt: `[E] ENTER ${p.name}` },
            p.extDoorX, p.extDoorY, p.extDoorZ, 4.8
          );
        }
      }
    } else {
      // Inside a building:
      // 1. Exit to street from the visible ground-floor interior Exit Double Door
      const exX = this.insidePortal.exitDoorX ?? this.insidePortal.intX;
      const exZ = this.insidePortal.exitDoorZ ?? this.insidePortal.intZ;
      consider(
        { type: 'exit_building', prompt: `[E] EXIT ${this.insidePortal.name}` },
        exX, this.insidePortal.intY + 1.4, exZ, 4.6
      );

      // 2. Open / Close interior doors & Bank Vault Door
      if (this.nav) {
        for (const d of this.nav.doors) {
          if (Math.abs(d.worldY - eyeY) > 2.8) continue;
          const lbl = d.isOpen ? d.labelClose : d.labelOpen;
          consider(
            { type: 'door', door: d, prompt: `[E] ${lbl}` },
            d.worldX, d.worldY, d.worldZ, d.isVault ? 4.4 : 3.4
          );
        }

        // 3. Steal Gold Bars, $100 Cash Stacks & Espresso!
        for (const item of this.nav.loot) {
          if (item.stolen || Math.abs(item.worldY - eyeY) > 2.6) continue;
          consider(
            { type: 'loot', loot: item, prompt: `[E] ${item.label}` },
            item.worldX, item.worldY, item.worldZ, 3.6
          );
        }

        // 4. Open / Shut Window Curtains!
        if (this.nav.curtains) {
          for (const c of this.nav.curtains) {
            if (Math.abs(c.worldY - eyeY) > 2.4) continue;
            consider(
              { type: 'curtain', curtain: c, prompt: c.isClosed ? '[E] OPEN CURTAINS' : '[E] SHUT CURTAINS' },
              c.worldX, c.worldY, c.worldZ, 3.8
            );
          }
        }
      }
    }
    return best;
  }

  _updateFootCops(dt) {
    if (this.noPoliceMode) {
      for (const fc of this.footCops) fc.mesh.visible = false;
      this._hideEscalationUnits();
      return 99;
    }
    const f = this.foot;
    let closestCopDist = 99;

    for (let i = 0; i < this.footCops.length; i++) {
      const fc = this.footCops[i];
      if (!fc.mesh.visible) continue;

      // Handle building breach delay when player runs inside a building!
      if (this.insidePortal && !fc.inBuilding) {
        fc.breachTimer -= dt;
        // Visually run toward the exterior entrance door while counting down to breach
        const tx = this.insidePortal.extDoorX;
        const tz = this.insidePortal.extDoorZ;
        const dx = tx - fc.x;
        const dz = tz - fc.z;
        const dist = Math.hypot(dx, dz) || 1;
        if (dist > 1.2) {
          fc.x += (dx / dist) * fc.speed * dt;
          fc.z += (dz / dist) * fc.speed * dt;
          fc.yaw = Math.atan2(-dx, -dz);
        }
        if (fc.breachTimer <= 0) {
          fc.inBuilding = true;
          fc.x = this.insidePortal.intX + (i === 0 ? -0.6 : 0.6);
          fc.y = this.insidePortal.intY;
          fc.z = this.insidePortal.intZ;
          fc.stairTarget = null;
          fc.stairPhase = 0;
          this.sound.playDoorToggle(false);
        }
        fc.mesh.position.set(fc.x, fc.y, fc.z);
        fc.mesh.rotation.set(0, fc.yaw, 0);
        this._animateOfficerStride(fc, dt, true);
        continue;
      }

      // Determine smart navigation target (climb/descend stairs if on a different floor than player!)
      let targetX = f.x;
      let targetZ = f.z;
      const floorGap = f.y - fc.y;

      if (this.insidePortal && Math.abs(floorGap) > 2.2 && this.nav) {
        // Find the building's staircase connecting fc.y toward f.y!
        const goingUp = floorGap > 0;
        let stair = fc.stairTarget;
        if (
          !stair ||
          (goingUp && fc.y >= stair.baseY + stair.rise - 0.35) ||
          (!goingUp && fc.y <= stair.baseY + 0.35)
        ) {
          stair = null;
          let bestD = 999;
          for (const s of this.nav.stairs) {
            if (s.type !== 'switchback') continue;
            if (Math.hypot(s.cx - this.insidePortal.room.x, s.cz - this.insidePortal.room.z) > 24) continue;
            const matchY = goingUp ? Math.abs(s.baseY - fc.y) : Math.abs(s.baseY + s.rise - fc.y);
            if (matchY < 1.8 && matchY < bestD) {
              bestD = matchY;
              stair = s;
            }
          }
          fc.stairTarget = stair;
          fc.stairPhase = 0;
        }

        if (stair) {
          // 3-waypoint switchback climb: Entry -> Mid-Landing -> Opposite Flight Exit!
          const wps = goingUp
            ? [
              { x: stair.cx - stair.offsetX, z: stair.cz + stair.halfRun + 0.3 },
              { x: stair.cx - stair.offsetX, z: stair.cz - stair.halfRun - 0.7 },
              { x: stair.cx + stair.offsetX, z: stair.cz - stair.halfRun - 0.7 },
              { x: stair.cx + stair.offsetX, z: stair.cz + stair.halfRun + 0.8 }
            ]
            : [
              { x: stair.cx + stair.offsetX, z: stair.cz + stair.halfRun + 0.3 },
              { x: stair.cx + stair.offsetX, z: stair.cz - stair.halfRun - 0.7 },
              { x: stair.cx - stair.offsetX, z: stair.cz - stair.halfRun - 0.7 },
              { x: stair.cx - stair.offsetX, z: stair.cz + stair.halfRun + 0.8 }
            ];
          const wp = wps[Math.min(fc.stairPhase, wps.length - 1)];
          targetX = wp.x;
          targetZ = wp.z;
          if (Math.hypot(wp.x - fc.x, wp.z - fc.z) < 0.75) {
            fc.stairPhase = Math.min(wps.length - 1, fc.stairPhase + 1);
          }
        }
      } else if (!this.insidePortal && Math.abs(floorGap) > 1.8 && f.x >= 72 && f.x <= 116 && f.z >= 78 && f.z <= 110 && this.nav) {
        // Outdoors on the Multi-Level Parking Garage Tower: route officers UP/DOWN the 2-lane East Stairwell after you!
        const goingUp = floorGap > 0;
        let stair = fc.stairTarget;
        if (
          !stair ||
          stair.type !== 'single' ||
          (goingUp && fc.y >= stair.baseY + stair.rise - 0.25) ||
          (!goingUp && fc.y <= stair.baseY + 0.25)
        ) {
          stair = null;
          let bestD = 999;
          for (const s of this.nav.stairs) {
            if (s.type !== 'single') continue;
            const matchY = goingUp ? Math.abs(s.baseY - fc.y) : Math.abs(s.baseY + s.rise - fc.y);
            if (matchY < 1.35 && matchY < bestD) {
              bestD = matchY;
              stair = s;
            }
          }
          fc.stairTarget = stair;
          fc.stairPhase = 0;
        }

        if (stair) {
          // ry=0 climbs North (-Z) from +halfRun to -halfRun; ry=PI climbs South (+Z) from -halfRun to +halfRun
          const signZ = Math.abs(stair.ry) < 0.5 ? 1 : -1;
          const botZ = stair.cz + signZ * (stair.halfRun + 0.75);
          const topZ = stair.cz - signZ * (stair.halfRun + 0.95);
          const wps = goingUp
            ? [{ x: stair.cx, z: botZ }, { x: stair.cx, z: topZ }]
            : [{ x: stair.cx, z: topZ }, { x: stair.cx, z: botZ }];
          const wp = wps[Math.min(fc.stairPhase, wps.length - 1)];
          targetX = wp.x;
          targetZ = wp.z;
          if (Math.hypot(wp.x - fc.x, wp.z - fc.z) < 0.9) {
            fc.stairPhase = Math.min(wps.length - 1, fc.stairPhase + 1);
          }
        } else {
          // Officer is on street level outside the tower -> sprint straight to the ground-floor stairwell steps!
          targetX = 110.0;
          targetZ = 100.8;
        }
      } else {
        fc.stairTarget = null;
        fc.stairPhase = 0;
        // Slight flanking offset so the two officers spread around you instead of stacking
        if (i === 1 && Math.hypot(f.x - fc.x, f.z - fc.z) > 3.5) {
          targetX += 1.4;
          targetZ -= 1.2;
        }
      }

      const dx = targetX - fc.x;
      const dz = targetZ - fc.z;
      const dist = Math.hypot(dx, dz) || 1;
      const heatCopMult = this.activeEffects.heat > 0 ? 1.30 : 1.0;
      const moveStep = Math.min(dist, fc.speed * heatCopMult * dt);

      // Anti-stuck detour steering: if a building, wall, or pillar blocks the straight line, steer around it cleanly!
      let dirX = dx / dist;
      let dirZ = dz / dist;
      if (fc.detourTimer > 0) {
        fc.detourTimer = Math.max(0, fc.detourTimer - dt);
        const side = fc.detourSide || 1;
        const perpX = -dirZ * side;
        const perpZ = dirX * side;
        dirX = dirX * 0.22 + perpX * 0.975;
        dirZ = dirZ * 0.22 + perpZ * 0.975;
        const dLen = Math.hypot(dirX, dirZ) || 1;
        dirX /= dLen;
        dirZ /= dLen;
      }

      const prevX = fc.x;
      const prevZ = fc.z;
      const nx = fc.x + dirX * moveStep;
      const nz = fc.z + dirZ * moveStep;

      const resolved = this._resolveFootCollisions(fc.x, fc.z, nx, nz, fc.y, fc.inBuilding, 0.42, true);
      fc.x = resolved.x;
      fc.z = resolved.z;

      const actualMoved = Math.hypot(fc.x - prevX, fc.z - prevZ);
      if (moveStep > 0.025 && actualMoved < moveStep * 0.36) {
        fc.stuckTimer = (fc.stuckTimer || 0) + dt;
        if (fc.detourTimer <= 0) {
          fc.detourTimer = 0.95;
        }
        if (fc.stuckTimer > 1.15 && fc.stuckTimer < 1.35) {
          fc.detourSide = -(fc.detourSide || 1);
          fc.detourTimer = 1.05;
        }
        // If STILL trapped behind a huge wall/building for >2.4s (or stuck below the Parking Garage!), flank smoothly onto your deck!
        if (fc.stuckTimer >= 2.4) {
          fc.stuckTimer = 0;
          fc.detourTimer = 0;
          fc.stairTarget = null;
          fc.stairPhase = 0;
          const onGarageTower = !fc.inBuilding && f.y > 2.0 && f.x >= 72 && f.x <= 116 && f.z >= 78 && f.z <= 110;
          if (onGarageTower) {
            fc.x = 107.4;
            fc.z = THREE.MathUtils.clamp(f.z + (i === 0 ? -5.0 : 5.0), 82, 106);
            fc.y = this._getFloorSupportY(fc.x, fc.z, f.y, false, null);
            fc.vy = 0;
            fc.onGround = true;
          } else {
            const backAng = f.yaw + (i === 0 ? -0.45 : 0.45);
            const flankDist = fc.inBuilding ? 6.5 : 13.5;
            const candX = f.x + Math.sin(backAng) * flankDist;
            const candZ = f.z + Math.cos(backAng) * flankDist;
            const safe = this._resolveFootCollisions(f.x, f.z, candX, candZ, f.y, fc.inBuilding, 0.48, true);
            if (Math.hypot(safe.x - f.x, safe.z - f.z) > 4.2) {
              fc.x = safe.x;
              fc.z = safe.z;
              fc.y = this._getFloorSupportY(fc.x, fc.z, f.y, fc.inBuilding, safe.room);
              fc.vy = 0;
              fc.onGround = true;
            }
          }
        }
      } else {
        fc.stuckTimer = Math.max(0, (fc.stuckTimer || 0) - dt * 1.5);
        // If outdoors and officer fell way behind across city blocks (>48m), sprint-flank back into the chase!
        if (!fc.inBuilding && Math.hypot(f.x - fc.x, f.z - fc.z) > 48) {
          const backAng = f.yaw + (i === 0 ? -0.5 : 0.5);
          const safe = this._resolveFootCollisions(f.x, f.z, f.x + Math.sin(backAng) * 16, f.z + Math.cos(backAng) * 16, f.y, false, 0.48, true);
          if (Math.hypot(safe.x - f.x, safe.z - f.z) > 7.5) {
            fc.x = safe.x;
            fc.z = safe.z;
            fc.y = this._getFloorSupportY(fc.x, fc.z, f.y, false, null);
            fc.vy = 0;
            fc.onGround = true;
          }
        }
      }

      // If a pursuing officer hits a low sidewalk barrier wall or couch, they JUMP cleanly over it after you!
      if (resolved.hitJumpable && fc.onGround) {
        fc.vy = 7.7;
        fc.onGround = false;
      }

      // Officer gravity, solid garage ceiling check & smooth stair/floor/wall-top support!
      const prevCopY = fc.y;
      fc.vy -= 19.5 * dt;
      fc.y += fc.vy * dt;
      const copCeil = this._clampOverheadCeiling(fc.x, fc.z, prevCopY, fc.y, fc.vy, fc.inBuilding);
      fc.y = copCeil.y;
      fc.vy = copCeil.vy;
      const supportY = this._getFloorSupportY(fc.x, fc.z, fc.y, fc.inBuilding, resolved.room);
      if (fc.y <= supportY + 0.06 && fc.vy <= 0.5) {
        fc.y = supportY;
        fc.vy = 0;
        fc.onGround = true;
      } else if (fc.onGround && Math.abs(supportY - fc.y) <= 0.8) {
        fc.y += (supportY - fc.y) * Math.min(1, dt * 16);
        fc.vy = 0;
      } else {
        fc.onGround = false;
      }
      fc.yaw = Math.atan2(-dirX, -dirZ);

      fc.mesh.position.set(fc.x, fc.y, fc.z);
      fc.mesh.rotation.set(0, fc.yaw, 0);
      this._animateOfficerStride(fc, dt, moveStep > 0.01);

      const d3d = Math.hypot(fc.x - f.x, (fc.y - f.y) * 1.4, fc.z - f.z);
      if (d3d < closestCopDist) closestCopDist = d3d;

      // Caught by pursuing officer on foot! (Shield absorbs first; otherwise uses 3-Lives heart system!)
      if (Math.hypot(fc.x - f.x, fc.z - f.z) < 1.32 && Math.abs(fc.y - f.y) < 1.45) {
        if (this.activeEffects.shield > 0) {
          this.activeEffects.shield = 0;
          this.sound.playShieldBreak();
          this.shakeIntensity = 0.45;
          const pushDx = fc.x - f.x;
          const pushDz = fc.z - f.z;
          const pushLen = Math.hypot(pushDx, pushDz) || 1;
          fc.x += (pushDx / pushLen) * 6.5;
          fc.z += (pushDz / pushLen) * 6.5;
          fc.vy = 5.5;
          fc.onGround = false;
          this.fx.spawnSparks(f.x, f.y + 1.0, f.z, 26, { speedMin: 4, speedMax: 11, upMin: 2, upMax: 7, biasZ: 0 });
          this.hudAccum = 1;
          continue;
        }
        const where = this.insidePortal ? `inside ${this.insidePortal.name}` : 'on foot';
        if (this._consumeLifeOrBust({ reason: `The cops chased you down and arrested you ${where}!`, mode: 'foot_cop', hitCop: fc })) {
          return closestCopDist;
        }
      }
    }

    // Keep overhead helicopter tracking you if Wanted Level >= 3 while outdoors!
    if (this.heliUnit && this.heliUnit.visible) {
      const htx = f.x + Math.sin(this.sirenClock * 0.45) * 14;
      const htz = f.z + Math.cos(this.sirenClock * 0.45) * 14;
      this.heliUnit.position.x += (htx - this.heliUnit.position.x) * Math.min(1, dt * 2.0);
      this.heliUnit.position.y += (16 - this.heliUnit.position.y) * Math.min(1, dt * 2.0);
      this.heliUnit.position.z += (htz - this.heliUnit.position.z) * Math.min(1, dt * 2.0);
      this.heliUnit.userData.mainRotor.rotation.y += dt * 36;
      this.heliUnit.userData.tailRotor.rotation.x += dt * 52;
      this.heliUnit.userData.searchHub.lookAt(f.x, f.y + 0.5, f.z);
      this.heliSpot.position.set(f.x, 0.05, f.z);
      this.heliSpot.visible = !this.insidePortal;
    }

    return closestCopDist;
  }

  _animateOfficerStride(fc, dt, moving) {
    const u = fc.mesh.userData;
    if (!u) return;
    u.stridePhase += dt * (moving ? 11.5 : 2.4);
    if (u.bones) {
      // Real 11-bone skeletal leg, knee, arm, elbow, torso & head animation (including realistic velocity-driven jump!)
      animateHumanoidBones(u.bones, u.stridePhase, moving ? 1.02 : 0, !fc.onGround, {
        vy: fc.vy || 0,
        landTimer: 0,
        landPower: 0,
        dt,
        leadSign: Math.sin(u.stridePhase) >= 0 ? 1 : -1
      });
      if (u.modelPivot) {
        u.modelPivot.position.y = 0;
        u.modelPivot.rotation.set(0, 0, 0);
      }
    } else if (u.modelPivot) {
      u.modelPivot.position.y = moving ? Math.abs(Math.sin(u.stridePhase)) * 0.08 : 0;
    }
  }

  _triggerOnFootBust(reason) {
    if (this.state !== 'playing') return;
    this.state = 'busting';
    this.bustTimer = 0;
    this.bustedReason = reason;
    this.shakeIntensity = 0.7;
    this.crashOnFire = false;
    this.sound.playCrashAndBusted();
    // Show your FULL realistic 3D character model (with head & hair) for the cinematic arrest camera!
    if (this.playerAvatar) {
      this.playerAvatar.visible = true;
      this.playerAvatar.position.set(this.foot.x, this.foot.y, this.foot.z);
      this.playerAvatar.rotation.set(0, this.foot.yaw, 0);
      const u = this.playerAvatar.userData;
      if (u.fullMesh) u.fullMesh.visible = true;
      if (u.fullMat) {
        u.fullMat.colorWrite = true;
        u.fullMat.depthWrite = true;
      }
      if (u.fpBodyMesh) u.fpBodyMesh.visible = false;
      if (u.bodyPivot) {
        u.bodyPivot.position.y = 0;
        u.bodyPivot.rotation.set(0, 0, 0);
      }
    }
    if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
      document.exitPointerLock();
    }
    if (this.callbacks.onModeChange) {
      this.callbacks.onModeChange({ onFoot: false, insideBuilding: null, freeDriving: this.freeDriving, prompt: '' });
    }
  }

  _updateOnFoot(dt) {
    const f = this.foot;
    const k = f.keys;

    if (this.caffeineBoostTimer > 0) {
      this.caffeineBoostTimer = Math.max(0, this.caffeineBoostTimer - dt);
    }

    // Smooth keyboard arrow-key look alongside FPS Pointer Lock / Mouse Drag!
    const lookRate = 2.0;
    if (k.lookLeft) f.yaw += lookRate * dt;
    if (k.lookRight) f.yaw -= lookRate * dt;
    if (k.lookUp) f.pitch = THREE.MathUtils.clamp(f.pitch + lookRate * 0.8 * dt, -1.38, 1.38);
    if (k.lookDown) f.pitch = THREE.MathUtils.clamp(f.pitch - lookRate * 0.8 * dt, -1.38, 1.38);

    const sinY = Math.sin(f.yaw);
    const cosY = Math.cos(f.yaw);
    const fwdX = -sinY;
    const fwdZ = -cosY;
    const rightX = cosY;
    const rightZ = -sinY;

    const moveFwd = (k.forward ? 1 : 0) - (k.back ? 1 : 0);
    const invertSign = this.activeEffects.invert > 0 ? -1 : 1;
    const moveRight = ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * invertSign;
    let vx = fwdX * moveFwd + rightX * moveRight;
    let vz = fwdZ * moveFwd + rightZ * moveRight;
    const len = Math.hypot(vx, vz);

    const boostMult =
      (this.caffeineBoostTimer > 0 ? 1.35 : 1.0) *
      (this.activeEffects.turbo > 0 ? 1.45 : 1.0) *
      (this.activeEffects.slow > 0 ? 0.58 : 1.0);
    const moveSpeed = (k.sprint ? 5.4 : 2.2) * boostMult;
    let moving = false;

    // Realistic Countermovement Jump: 0.15s knee-bend + arm-backswing anticipation, then explosive liftoff!
    const prevFootY = f.y;
    const WINDUP_DUR = 0.15;
    if (f.landTimer > 0) f.landTimer = Math.max(0, f.landTimer - dt);

    const activeRoom = this.insidePortal
      ? this.insideRooms.reduce((best, r) => (!best || Math.abs(r.floorY - f.y) < Math.abs(best.floorY - f.y) ? r : best), null)
      : null;

    if (this.doorTransition) {
      // Smoothly walking through visibly swinging entrance/exit double doors!
      moving = true;
      f.vy = 0;
      f.onGround = true;
    } else {
      if (f.jumpWindup > 0) {
        f.jumpWindup += dt;
        if (f.jumpWindup >= WINDUP_DUR) {
          f.jumpWindup = 0;
          if (f.onGround) {
            f.vy = this.activeEffects.turbo > 0 ? 8.8 : this.activeEffects.slow > 0 ? 6.0 : 7.55;
            f.onGround = false;
            f.landTimer = 0;
            const uAv = this.playerAvatar && this.playerAvatar.userData;
            f.jumpLeadSign = uAv && Math.sin(uAv.stridePhase || 0) >= 0 ? 1 : -1;
          }
        }
      } else if (k.jump && f.onGround) {
        f.jumpWindup = 0.001;
        f.landTimer = 0;
      }
      f.vy -= 21.2 * dt;
      f.y += f.vy * dt;

      // Solid overhead concrete ceiling check (blocks jumping on parked garage cars to clip through the floor above!)
      const ceilFix = this._clampOverheadCeiling(f.x, f.z, prevFootY, f.y, f.vy, !!this.insidePortal);
      f.y = ceilFix.y;
      f.vy = ceilFix.vy;

      if (len > 0.001) {
        moving = true;
        vx = (vx / len) * moveSpeed;
        vz = (vz / len) * moveSpeed;
        const res = this._resolveFootCollisions(f.x, f.z, f.x + vx * dt, f.z + vz * dt, f.y, !!this.insidePortal, 0.34, false);
        f.x = res.x;
        f.z = res.z;
      }

      const supportY = this._getFloorSupportY(f.x, f.z, f.y, !!this.insidePortal, activeRoom);

      const wasOnGround = f.onGround;
      if (!wasOnGround) {
        f.peakAirY = Math.max(f.peakAirY ?? f.y, f.y);
      }

      if (f.y <= supportY + 0.06 && f.vy <= 0.5) {
        const dropDist = !wasOnGround ? (f.peakAirY - supportY) : 0;
        const impactVy = !wasOnGround ? Math.abs(f.vy) : 0;
        f.y = supportY;
        f.vy = 0;
        f.onGround = true;
        f.peakAirY = supportY;

        // Trigger realistic knee-bend landing absorption & subtle First-Person touchdown dip!
        if (!wasOnGround && (dropDist >= 0.35 || impactVy >= 3.2)) {
          f.landTimer = 0.24;
          f.landPower = THREE.MathUtils.clamp(0.45 + dropDist * 0.28, 0.45, 1.0);
        }

        // Fall Damage! Drops >= 5.2m (2+ Parking Garage floors or building ledges) cost 1 heart; skyscraper falls >= 18m cost 2 hearts!
        if (dropDist >= 5.2) {
          if (this.activeEffects.shield > 0) {
            this.activeEffects.shield = 0;
            this.sound.playShieldBreak();
            this.shakeIntensity = 0.45;
            this.fx.spawnSparks(f.x, f.y + 0.4, f.z, 22, { speedMin: 3, speedMax: 9, upMin: 1.5, upMax: 5, biasZ: 0 });
            this.hudAccum = 1;
          } else {
            const fallDmg = dropDist >= 18.0 ? 2 : 1;
            if (this._consumeLifeOrBust({ reason: `You fell ${Math.round(dropDist)}m and didn't survive the landing!`, mode: 'fall', damage: fallDmg })) {
              return;
            }
          }
        }
      } else if (f.onGround && Math.abs(supportY - f.y) <= 0.72) {
        // Smoothly hug steps going both UP and DOWN stairs (without auto-climbing 0.94m sidewalk barriers!)
        f.y += (supportY - f.y) * Math.min(1, dt * 22);
        f.vy = 0;
        f.peakAirY = f.y;
      } else {
        f.onGround = false;
        f.peakAirY = Math.max(f.peakAirY ?? f.y, f.y);
      }
    }

    // Seamless rooftop emergence when you climb all floors up to the Helipad Deck (Apex West Tower OR Grand Palm Resort!)
    const hitApexRoof = this.insidePortal && this.insidePortal.name === 'APEX WEST TOWER' && f.y >= 52.35;
    const hitIslandRoof = this.insidePortal && this.insidePortal.name === 'GRAND PALM RESORT' && f.y >= 47.45;
    if (hitApexRoof || hitIslandRoof) {
      const hp = this.getActiveHelipad();
      this.sound.playDoorToggle(false);
      this.insidePortal = null;
    this.doorTransition = null;
      this.insideRooms = [];
      this._clearBuildingCivilians();
      f.x = hp.bulkheadX - 2.2;
      f.y = hp.y;
      f.peakAirY = f.y;
      f.z = hp.bulkheadZ + 1.8;
      f.vy = 0;
      f.onGround = true;
      f.yaw = Math.PI * 0.35;
      for (let i = 0; i < this.footCops.length; i++) {
        const fc = this.footCops[i];
        fc.inBuilding = false;
        fc.breachTimer = 0;
        fc.stairTarget = null;
        fc.stairPhase = 0;
        if (fc.y > hp.y - 14) {
          fc.x = hp.bulkheadX - 0.8;
          fc.y = hp.y;
          fc.z = hp.bulkheadZ + 1.4 + i * 1.4;
        } else {
          fc.x = hp.x + (i === 0 ? -4 : 4);
          fc.y = 0.04;
          fc.z = hp.z + 20;
        }
        fc.mesh.position.set(fc.x, fc.y, fc.z);
      }
      if (this.callbacks.onModeChange) {
        this.callbacks.onModeChange({ onFoot: true, insideBuilding: null, prompt: '' });
      }
    }

    // Smoothly wind down the parked getaway helicopter's rotors while on foot
    if (this.playerHeli && this.heli.rotorSpeed > 0.01) {
      this.heli.rotorSpeed = Math.max(0, this.heli.rotorSpeed - dt * 8.5);
      this.playerHeli.userData.mainRotor.rotation.y += dt * this.heli.rotorSpeed;
      this.playerHeli.userData.tailRotor.rotation.x += dt * this.heli.rotorSpeed * 1.45;
    }

    // Smoothly animate swinging hinged doors & Bank Vault Door + Indoor Building Civilians!
    this._animateDoors(dt);
    this._updateIndoorCivilians(dt);
    this._animateCarDrivers(dt, 0);

    // Subtle realistic first-person walking/sprinting head-bob + tactile landing knee-bend dip!
    if (moving && f.onGround) {
      f.bobPhase += dt * (k.sprint ? 13.5 : 9.2);
    } else {
      f.bobPhase = 0;
    }
    const bobY = moving && f.onGround && f.jumpWindup === 0 ? Math.sin(f.bobPhase) * 0.055 : 0;
    const windupT = f.jumpWindup > 0 ? THREE.MathUtils.clamp(f.jumpWindup / WINDUP_DUR, 0, 1) : 0;
    const windupDip = windupT > 0 ? -Math.sin(windupT * Math.PI * 0.72) * 0.11 : 0;
    const landDip = f.landTimer > 0
      ? -Math.sin(THREE.MathUtils.clamp(f.landTimer / 0.24, 0, 1) * Math.PI) * 0.13 * (f.landPower || 0.7)
      : 0;

    // Sync your sculpted 3D Player Character Avatar with real moving legs, knees, arms, elbows (forward & backward!) & countermovement jump!
    if (this.playerAvatar) {
      this.playerAvatar.visible = true;
      this.playerAvatar.position.set(f.x, f.y, f.z);
      this.playerAvatar.rotation.set(0, f.yaw, 0);
      const u = this.playerAvatar.userData;
      if (u.fullMesh) u.fullMesh.visible = true; // Full 3rd-Person character always visible & casting full shadow with head!
      if (u.fullMat) {
        u.fullMat.colorWrite = true;
        u.fullMat.depthWrite = true;
      }
      if (u.fpBodyMesh) u.fpBodyMesh.visible = false;
      const walkingBack = moving && moveFwd < 0 && Math.abs(moveFwd) >= Math.abs(moveRight);
      const moveDir = walkingBack ? -1 : 1;
      u.stridePhase += dt * (moving ? (k.sprint ? 13.5 : 9.4) * moveDir : 2.2);
      const spdRatio = moving ? (k.sprint ? 1.15 : 0.72) : 0;
      const jumpAnim = {
        vy: f.vy,
        windupT,
        landTimer: f.landTimer,
        landPower: f.landPower,
        dt,
        leadSign: f.jumpLeadSign || 1,
        moveDir
      };
      animateHumanoidBones(u.fullBones, u.stridePhase, spdRatio, !f.onGround, jumpAnim);
      animateHumanoidBones(u.fpBones, u.stridePhase, spdRatio, !f.onGround, jumpAnim);
    }

    // Full 3rd-Person Over-the-Shoulder Camera (clamped cleanly inside rooms AND pulled forward clear of outdoor walls!)
    const cosP = Math.cos(f.pitch);
    const sinP = Math.sin(f.pitch);
    const lookX = -sinY * cosP;
    const lookY = sinP;
    const lookZ = -cosY * cosP;

    this.camera.fov += (68 - this.camera.fov) * Math.min(1, dt * 8);
    this.camera.updateProjectionMatrix();
    let camDist = 2.65;
    let camX = f.x - fwdX * camDist + rightX * 0.42;
    let camZ = f.z - fwdZ * camDist + rightZ * 0.42;
    let camY = f.y + 1.88 - sinP * 1.15;
    if (activeRoom) {
      camX = THREE.MathUtils.clamp(camX, activeRoom.minX + 0.45, activeRoom.maxX - 0.45);
      camZ = THREE.MathUtils.clamp(camZ, activeRoom.minZ + 0.45, activeRoom.maxZ - 0.45);
      camY = THREE.MathUtils.clamp(camY, activeRoom.floorY + 0.65, activeRoom.ceilY - 0.35);
    } else if (this.city && this.city.buildingColliders) {
      // Keep outdoor 3rd-person camera from clipping inside any building wall behind you!
      for (const b of this.city.buildingColliders) {
        if (b.isCone || camY < (b.minY || 0) - 0.3 || camY > (b.maxY || 99) + 0.3) continue;
        if (camX > b.minX - 0.35 && camX < b.maxX + 0.35 && camZ > b.minZ - 0.35 && camZ < b.maxZ + 0.35) {
          camX = THREE.MathUtils.lerp(f.x, camX, 0.32);
          camZ = THREE.MathUtils.lerp(f.z, camZ, 0.32);
          break;
        }
      }
      camY = Math.max(f.y + 0.55, camY);
    }
    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(f.x + lookX * 14, f.y + 1.42 + lookY * 8, f.z + lookZ * 14);

    // Update Road Power-Ups, Depower-Ups & Coins (all grabbable on foot too!)
    this._updatePickupsAndEffects(dt);
    this._updateCoins(dt, null);

    // Keep live moving civilian traffic cruising through the city streets — watch out when crossing roads on foot!
    if (this.obstacles.length < 8 && Math.random() < dt * 2.0) {
      this._spawnAmbientCityTraffic();
    }
    if (this._updateTrafficCars(dt, null)) {
      return;
    }

    // Update active pursuing Police Officers (on street AND breaching buildings & climbing stairs!)
    const closestCop = this._updateFootCops(dt);
    if (this.state !== 'playing') return;

    this.copDistance = this.noPoliceMode ? 45 : Math.min(28, closestCop);
    const copCloseness = this.noPoliceMode ? 0 : THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1);

    // Check closest interactable & send crosshair prompt updates to HUD
    this.activeInteractable = this._findBestInteractable();
    const nextPrompt = this.activeInteractable ? this.activeInteractable.prompt : '';
    if (nextPrompt !== this.lastPromptText) {
      this.lastPromptText = nextPrompt;
      if (this.callbacks.onInteractPrompt) {
        this.callbacks.onInteractPrompt(nextPrompt);
      }
    }

    // Sirens stay live while cops hunt you on foot!
    this.sound.update(dt, {
      active: true,
      speedRatio: 0,
      copCloseness,
      steerIntensity: 0,
      nitroActive: false,
      busted: false
    });

    const curSpeedMph = moving ? Math.round(moveSpeed * 2.24) : 0;
    this._emitHudUpdate(curSpeedMph, copCloseness, dt);
  }

  /**
   * Automatic Cinematic Helicopter Cutscene:
   * Lifts off Apex West Tower in Downtown City -> soars across the skyline -> fades through golden clouds ->
   * swoops in over the turquoise ocean of Palm Bay Island -> seamlessly hands you full helicopter flight controls!
   */
  _updateMapCutscene(dt) {
    const c = this.mapCutscene;
    if (!c) return;
    c.time += dt;
    const h = this.heli;

    // Full-speed spinning rotors during entire flight cutscene!
    h.rotorSpeed = 44;
    if (this.playerHeli) {
      this.playerHeli.userData.mainRotor.rotation.y += dt * h.rotorSpeed;
      this.playerHeli.userData.tailRotor.rotation.x += dt * h.rotorSpeed * 1.45;
    }

    if (c.time < 2.5) {
      // Phase 1: Dramatic lift-off from Downtown City Helipad & climb out toward the horizon!
      const p = THREE.MathUtils.clamp(c.time / 2.5, 0, 1);
      const e = p * p * (3 - 2 * p);
      h.x = c.startX - e * 48;
      h.y = c.startY + e * 56;
      h.z = c.startZ - p * p * 115;
      h.yaw = 0.34 * e;
      h.pitch = -0.22 * p;
      h.roll = 0.14 * Math.sin(p * Math.PI);

      if (this.playerHeli) {
        this.playerHeli.position.set(h.x, h.y + 1.85, h.z);
        this.playerHeli.rotation.order = 'YXZ';
        this.playerHeli.rotation.set(h.pitch, h.yaw, h.roll);
      }

      // Sweeping cinema camera orbiting wide beside the climbing chopper
      const camAng = 0.72 + p * 0.65;
      const camDist = 17.5 + p * 7.0;
      this.camera.position.set(
        h.x + Math.sin(camAng) * camDist,
        h.y + 4.8 + p * 2.5,
        h.z + Math.cos(camAng) * camDist
      );
      this.camera.lookAt(h.x, h.y + 1.5, h.z - 8);

      const fade = THREE.MathUtils.clamp((c.time - 2.0) / 0.48, 0, 1);
      if (this.callbacks.onCutsceneUpdate) {
        this.callbacks.onCutsceneUpdate({
          active: true,
          fade,
          title: '🚁 DEPARTING DOWNTOWN CITY',
          subtitle: 'Flying across the ocean to Palm Bay Island...'
        });
      }
    } else {
      // Midpoint swap (happens completely hidden behind peak cloud fade!)
      if (!c.swapped) {
        c.swapped = true;
        this.setActiveMap(c.toMap);
        this.selectedMapId = c.toMap;
        this._saveProgress();

        // Clear old Downtown traffic/coins/pickups & seed fresh Palm Bay Island streets!
        for (const obs of this.obstacles) this.scene.remove(obs);
        this.obstacles = [];
        for (const coin of this.coins) this.scene.remove(coin);
        this.coins = [];
        for (const pk of this.pickups) this.scene.remove(pk);
        this.pickups = [];
        this.fx.clear();

        // Park your getaway car cleanly on Palm Bay Island's East Boulevard so you can land & drive too!
        this.headingIdx = 0;
        this.roadGridIdx = 2;
        this.laneX = LANES[1];
        this.worldX = gridIndexToWorld(2) + this.laneX;
        this.worldZ = 44;
        this.carYaw = 0;
        this.parkedCarPos = {
          x: this.worldX,
          z: this.worldZ,
          yaw: 0,
          headingIdx: 0,
          roadGridIdx: 2,
          laneX: this.laneX,
          wasFreeDriving: false
        };
        if (this.playerCar) {
          this.playerCar.visible = true;
          this.playerCar.position.set(this.worldX, 0, this.worldZ);
          this.playerCar.rotation.set(0, 0, 0);
        }
        for (let k = 0; k < 5; k++) this._spawnAmbientCityTraffic();
        for (let k = 0; k < 6; k++) this._spawnAmbientRoadPickup();
        this.scene.fog.density = 0.0020;
      }

      // Phase 2: Swooping in over the turquoise ocean & golden beaches of Palm Bay Island!
      const p = THREE.MathUtils.clamp((c.time - 2.5) / 2.5, 0, 1);
      const e = 1 - (1 - p) * (1 - p);
      h.x = THREE.MathUtils.lerp(24, 0, e);
      h.y = THREE.MathUtils.lerp(72, 42, e);
      h.z = THREE.MathUtils.lerp(228, 76, p);
      h.yaw = THREE.MathUtils.lerp(-0.18, 0, e);
      h.pitch = -0.15 * (1 - p * 0.5);
      h.roll = -0.16 * Math.sin(p * Math.PI);

      if (this.playerHeli) {
        this.playerHeli.position.set(h.x, h.y + 1.85, h.z);
        this.playerHeli.rotation.order = 'YXZ';
        this.playerHeli.rotation.set(h.pitch, h.yaw, h.roll);
      }

      // Smoothly transition from dramatic wide side sweep right into the live behind-chopper flight camera!
      const sideBlend = 1 - e;
      const desiredX = h.x + sideBlend * 18.0;
      const desiredY = h.y + 5.4 + sideBlend * 4.5;
      const desiredZ = h.z + 14.5 + sideBlend * 6.0;
      this.camera.position.set(desiredX, desiredY, desiredZ);
      this.camera.lookAt(h.x, h.y + 1.6, h.z - 10);

      const fade = THREE.MathUtils.clamp(1 - (c.time - 2.5) / 0.58, 0, 1);
      if (this.callbacks.onCutsceneUpdate) {
        this.callbacks.onCutsceneUpdate({
          active: true,
          fade,
          title: '🌴 ARRIVING AT PALM BAY ISLAND',
          subtitle: 'Keep flying the helicopter — or land anywhere to explore!'
        });
      }
    }

    this.sound.update(dt, {
      active: true,
      speedRatio: 0.72,
      copCloseness: 0,
      steerIntensity: 0.15,
      nitroActive: false,
      busted: false
    });

    // Seamlessly hand off to live helicopter flight controls over Palm Bay Island!
    if (c.time >= c.duration) {
      this.mapCutscene = null;
      this.flyingHeli = true;
      h.fwdSpeed = 18;
      h.vy = 0;
      h.pitch = -0.1;
      h.roll = 0;
      this.camera.far = 820;
      this.camera.updateProjectionMatrix();
      this.scene.fog.density = 0.0022;
      if (this.callbacks.onCutsceneUpdate) {
        this.callbacks.onCutsceneUpdate({ active: false, fade: 0, title: '', subtitle: '' });
      }
      if (this.callbacks.onModeChange) {
        this.callbacks.onModeChange({ onFoot: false, flyingHeli: true, insideBuilding: null, freeDriving: false, prompt: '' });
      }
    }
  }

  /**
   * Full 3D Flyable Rooftop Helicopter simulation!
   * W/S forward & back, A/D turn, SPACE/E climb, SHIFT/Q/C descend, G exit onto any rooftop/helipad/street!
   */
  _updateFlyingHeli(dt) {
    const h = this.heli;
    const k = h.keys;

    // Spin rotors up to full flight RPM
    h.rotorSpeed = Math.min(40, h.rotorSpeed + dt * 28);
    if (this.playerHeli) {
      this.playerHeli.userData.mainRotor.rotation.y += dt * h.rotorSpeed;
      this.playerHeli.userData.tailRotor.rotation.x += dt * h.rotorSpeed * 1.45;
    }

    // Yaw turning & banked roll
    const turnInput = (k.left ? 1 : 0) - (k.right ? 1 : 0);
    h.yaw += turnInput * 2.05 * dt;

    // Forward/reverse thrust
    const thrustInput = (k.forward ? 1 : 0) - (k.back ? 1 : 0);
    const maxFwd = this.activeEffects.turbo > 0 ? 64 : 48;
    if (thrustInput > 0) {
      h.fwdSpeed = Math.min(maxFwd, h.fwdSpeed + 28 * dt);
    } else if (thrustInput < 0) {
      h.fwdSpeed = Math.max(-18, h.fwdSpeed - 26 * dt);
    } else {
      h.fwdSpeed *= Math.max(0, 1 - dt * 1.85);
      if (Math.abs(h.fwdSpeed) < 0.08) h.fwdSpeed = 0;
    }

    // Vertical climb / descend
    const liftInput = (k.up ? 1 : 0) - (k.down ? 1 : 0);
    const targetVy = liftInput * 19.5;
    h.vy += (targetVy - h.vy) * Math.min(1, dt * 6.5);

    const fwdX = -Math.sin(h.yaw);
    const fwdZ = -Math.cos(h.yaw);
    const domeMaxR = MAP_DOME.radius - 2.8;
    const domeMaxH = MAP_DOME.height - 3.2;
    let nx = h.x + fwdX * h.fwdSpeed * dt;
    let nz = h.z + fwdZ * h.fwdSpeed * dt;
    let ny = THREE.MathUtils.clamp(h.y + h.vy * dt, 0.04, domeMaxH);

    // Smoothly slide along the exact 3D inner curve of the blue Map Boundary Dome!
    const domeNorm = Math.hypot(nx / domeMaxR, nz / domeMaxR, Math.max(0, ny) / domeMaxH);
    if (domeNorm > 1.0 && domeNorm > 0.0001) {
      const inv = 1.0 / domeNorm;
      nx *= inv;
      nz *= inv;
      ny = Math.max(0.04, ny * inv);
      h.fwdSpeed *= 0.82;
      if (h.vy > 0) h.vy *= 0.5;
    }

    // Solid tight-fit skyscraper & conical volcano wall bounce (matches exact visual mesh without 10ft invisible padding!)
    const heliR = 1.75;
    for (const bc of this.city.buildingColliders) {
      const resH = this._pushFromBuildingCollider(nx, nz, ny, bc, heliR);
      if (resH.hit) {
        nx = resH.x;
        nz = resH.z;
        h.fwdSpeed *= 0.45;
      }
    }

    // Sample solid landing deck (Street/Beach, Active Helipad Roof, Parking Garage Roof, or ANY Skyscraper/Volcano Rim!)
    let groundY = 0.04;
    const activeHp = this.getActiveHelipad();
    if (
      nx >= activeHp.x - activeHp.w * 0.5 &&
      nx <= activeHp.x + activeHp.w * 0.5 &&
      nz >= activeHp.z - activeHp.d * 0.5 &&
      nz <= activeHp.z + activeHp.d * 0.5 &&
      h.y >= activeHp.y - 1.5
    ) {
      groundY = Math.max(groundY, activeHp.y);
    }
    if (this.nav && this.nav.garageDecks) {
      for (const dk of this.nav.garageDecks) {
        if (nx >= dk.minX && nx <= dk.maxX && nz >= dk.minZ && nz <= dk.maxZ && h.y >= dk.y - 1.2) {
          groundY = Math.max(groundY, dk.y);
        }
      }
    }
    for (const bc of this.city.buildingColliders) {
      if (!bc.maxY || h.y < bc.maxY - 1.2) continue;
      if (bc.isCone) {
        const dx = nx - bc.cx;
        const dz = nz - bc.cz;
        if (dx * dx + dz * dz <= bc.rTop * bc.rTop) groundY = Math.max(groundY, bc.maxY);
      } else if (nx >= bc.minX && nx <= bc.maxX && nz >= bc.minZ && nz <= bc.maxZ) {
        groundY = Math.max(groundY, bc.maxY);
      }
    }

    if (ny <= groundY) {
      ny = groundY;
      if (h.vy < 0) h.vy = 0;
      h.fwdSpeed *= Math.max(0, 1 - dt * 4.5);
    }

    h.x = nx;
    h.y = ny;
    h.z = nz;

    // Realistic forward pitch & turn banking!
    const airborne = h.y > groundY + 0.35;
    const targetPitch = airborne ? THREE.MathUtils.clamp(-h.fwdSpeed * 0.0068, -0.30, 0.22) : 0;
    const targetRoll = airborne ? turnInput * 0.28 : 0;
    h.pitch += (targetPitch - h.pitch) * Math.min(1, dt * 6.5);
    h.roll += (targetRoll - h.roll) * Math.min(1, dt * 6.5);

    if (this.playerHeli) {
      this.playerHeli.position.set(h.x, h.y + 1.85, h.z);
      this.playerHeli.rotation.order = 'YXZ';
      this.playerHeli.rotation.set(h.pitch, h.yaw, h.roll);
    }

    // Smooth cinematic helicopter chase camera (with Phone Mode touchpad glance support!)
    if (!this.carLookDragging) {
      this.carLookYawOffset *= Math.max(0, 1 - dt * 3.5);
      this.carLookPitchOffset *= Math.max(0, 1 - dt * 3.5);
    }
    const camYaw = h.yaw + this.carLookYawOffset;
    const cFwdX = -Math.sin(camYaw);
    const cFwdZ = -Math.cos(camYaw);
    const camDist = 14.5 + Math.abs(h.fwdSpeed) * 0.07;
    const camHeight = 5.4 + this.carLookPitchOffset * 5.0;
    const desiredCamX = h.x - cFwdX * camDist;
    const desiredCamY = Math.max(1.2, h.y + camHeight);
    const desiredCamZ = h.z - cFwdZ * camDist;

    this.camera.position.x += (desiredCamX - this.camera.position.x) * Math.min(1, dt * 7.5);
    this.camera.position.y += (desiredCamY - this.camera.position.y) * Math.min(1, dt * 7.5);
    this.camera.position.z += (desiredCamZ - this.camera.position.z) * Math.min(1, dt * 7.5);
    this.camera.lookAt(h.x + fwdX * 10, h.y + 1.6, h.z + fwdZ * 10);
    this.camera.fov += (70 - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();

    // Update road pickups / effects & engine audio
    this._updatePickupsAndEffects(dt);
    const totalSpeed = Math.hypot(h.fwdSpeed, h.vy);
    const curMph = Math.round(totalSpeed * 2.24);
    if (curMph > this.topSpeedMph) this.topSpeedMph = curMph;
    this.distance += totalSpeed * dt;
    this.score += Math.round(totalSpeed * dt * 1.2);

    this.sound.update(dt, {
      active: true,
      speedRatio: THREE.MathUtils.clamp(0.45 + totalSpeed / 65, 0.45, 1),
      copCloseness: this.noPoliceMode ? 0 : 0.2,
      steerIntensity: Math.abs(turnInput) * 0.35,
      nitroActive: false,
      busted: false
    });

    this._emitHudUpdate(curMph, this.noPoliceMode ? 0 : 0.15, dt);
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
    // Handle real 2D Parking-Lot Free-Drive Mode (steer, accelerate & reverse out of the lot onto the avenue!)
    if (this.freeDriving) {
      this._updateFreeDriving(dt);
      return;
    }

    // Handle active smooth Bezier 90-degree turn strictly inside the paved intersection!
    if (this.turning) {
      this._updateIntersectionTurn(dt);
      return;
    }

    const h = HEADINGS[this.headingIdx];
    const perf = getCarSpec(this.activeCarId || this.selectedCarId).perf;
    const progression = Math.min(1, this.distance / 3200);
    this.baseSpeed = (40 + progression * 30) * perf.speedMult;

    const wantsNitro = this.keys.nitro && this.nitro > 4;
    this.nitroActive = wantsNitro;

    let targetSpeed = this.baseSpeed;
    if (this.nitroActive) {
      targetSpeed *= 1.40;
      this.nitro = Math.max(0, this.nitro - (36 / perf.nitroMult) * dt);
    } else {
      this.nitro = Math.min(100, this.nitro + (8.5 * perf.nitroMult) * dt);
      if (this.keys.up) targetSpeed += 9.5 * perf.speedMult;
      if (this.keys.down) targetSpeed = Math.max(16, targetSpeed - 18);
    }
    if (this.activeEffects.turbo > 0) targetSpeed *= 1.32;
    if (this.activeEffects.slow > 0) targetSpeed *= 0.62;

    this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 5.5);

    // Brake lights & nitro flames
    this.playerCar.userData.tailMat.emissiveIntensity = this.keys.down ? 8.5 : 3.4;
    for (const flame of this.playerCar.userData.nitroFlames) {
      flame.visible = this.nitroActive || this.activeEffects.turbo > 0;
      if (flame.visible) {
        flame.scale.set(1, 1, 0.8 + Math.random() * 0.55);
      }
    }

    // Steering laterally within the 4-lane avenue (affected by Inverted Steer & Oil Slow-Mo!)
    const invertSign = this.activeEffects.invert > 0 ? -1 : 1;
    const steerInput = ((this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0)) * invertSign;
    const maxLatSpeed = (15.0 + progression * 3.5) * perf.steerMult * (this.activeEffects.slow > 0 ? 0.68 : 1.0);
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

    // Allow smoothly steering right off ANY avenue through an open Parking Tower or Parking Lot driveway!
    const roadCenter = gridIndexToWorld(this.roadGridIdx);
    const lateralWorld = (h.axis === 'ns' ? h.rx : h.rz) * this.laneX;
    const steerWorld = (h.axis === 'ns' ? h.rx : h.rz) * steerInput;
    const alongRoad = h.axis === 'ns' ? this.worldZ : this.worldX;

    for (const op of DRIVEWAY_OPENINGS) {
      if (op.axis !== h.axis || Math.abs(roadCenter - op.coord) > 1.0) continue;
      if (Math.abs(alongRoad - op.center) > op.halfW - 0.4) continue;
      const edgeThreshold = ROAD_HALF_WIDTH - 0.6;
      if (lateralWorld * op.side >= edgeThreshold && steerWorld * op.side > 0) {
        this.freeDriving = true;
        this.freeDriveSpeed = Math.min(20, Math.max(12, this.speed * 0.48));
        this.remergeCooldown = 0.75;
        this.turning = null;
        this.queuedTurn = 0;
        this.laneVX = 0;
        const targetDirX = op.axis === 'ns' ? op.side : (op.center - this.worldX) * 0.14;
        const targetDirZ = op.axis === 'ew' ? op.side : (op.center - this.worldZ) * 0.14;
        const intoYaw = Math.atan2(-targetDirX, -targetDirZ);
        this.carYaw = this.carYaw + shortestAngleDelta(this.carYaw, intoYaw) * 0.65;
        if (op.axis === 'ns') {
          this.worldX = op.coord + op.side * 6.35;
        } else {
          this.worldZ = op.coord + op.side * 6.35;
        }
        this.playerCar.position.set(this.worldX, 0.06, this.worldZ);
        this.playerCar.rotation.set(0, this.carYaw, 0);
        if (this.callbacks.onModeChange) {
          this.callbacks.onModeChange({ onFoot: false, insideBuilding: null, freeDriving: true, prompt: '' });
        }
        this.hudAccum = 1;
        return;
      }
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

    // You're faster than the cops! Clean driving, Gas, Nitro & Turbo pull away; only braking/scraping/slow-mo lets them catch up!
    if (this.noPoliceMode) {
      this.copDistance = 45;
    } else if (this.nitroActive || this.activeEffects.turbo > 0) {
      this.copDistance = Math.min(45, this.copDistance + 10.5 * dt);
    } else if (this.keys.down) {
      this.copDistance = Math.max(0, this.copDistance - 9.0 * dt);
    } else if (this.activeEffects.slow > 0) {
      this.copDistance = Math.max(2.0, this.copDistance - 5.0 * dt);
    } else if (this.keys.up) {
      this.copDistance = Math.min(45, this.copDistance + 5.8 * dt);
    } else {
      this.copDistance = Math.min(45, this.copDistance + 2.4 * dt);
    }

    if (!this.noPoliceMode && this.copDistance <= 0.25) {
      if (this._consumeLifeOrBust({ reason: 'You slowed down too much and the cops boxed you in!', mode: 'car_boxed' })) {
        return;
      }
    }

    this._updatePursuingCops(dt);

    // Spawn moving civilian traffic waves & gold coin rows along current avenue!
    const spacingUnits = Math.max(46, 68 - progression * 18);
    this.spawnDistAccum += distDelta;
    if (this.spawnDistAccum >= spacingUnits) {
      this.spawnDistAccum = 0;
      this._spawnObstacleAhead(144);
    }

    this.coinSpawnAccum += distDelta;
    if (this.coinSpawnAccum >= 52) {
      this.coinSpawnAccum = 0;
      this._spawnCoinRowAhead(126, 3 + Math.floor(Math.random() * 3));
    }

    this.pickupSpawnAccum += distDelta;
    if (this.pickupSpawnAccum >= 84) {
      this.pickupSpawnAccum = 0;
      this._spawnPickupAhead(122);
    }

    this._updatePickupsAndEffects(dt);
    this._updateCoins(dt, h);

    if (this._updateTrafficCars(dt, h)) {
      return;
    }

    const copCloseness = this.noPoliceMode ? 0 : THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1);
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
   * 2-Circle Front+Rear Car Collision Solver for real Parking-Lot Free-Drive Mode:
   * Solidly blocks buildings, concrete sidewalk barriers, streetlights, fountain & other parked cars
   * so you MUST steer cleanly out of your stall and through the 13m open paved driveway onto the avenue!
   */
  _resolveFreeDriveCollisions(nx, nz, yaw) {
    let x = nx;
    let z = nz;
    let bumped = false;
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const r = 0.96;
    const halfSpan = 1.12;

    const pushFromBox = (minX, maxX, minZ, maxZ) => {
      for (const s of [-halfSpan, halfSpan]) {
        const cx = x + fx * s;
        const cz = z + fz * s;
        const clX = THREE.MathUtils.clamp(cx, minX, maxX);
        const clZ = THREE.MathUtils.clamp(cz, minZ, maxZ);
        const dx = cx - clX;
        const dz = cz - clZ;
        const dSq = dx * dx + dz * dz;
        if (dSq < r * r) {
          bumped = true;
          if (dSq > 1e-6) {
            const d = Math.sqrt(dSq);
            const push = r - d + 0.01;
            x += (dx / d) * push;
            z += (dz / d) * push;
          } else {
            const dl = cx - minX;
            const dr = maxX - cx;
            const dt = cz - minZ;
            const db = maxZ - cz;
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) x -= dl + r;
            else if (m === dr) x += dr + r;
            else if (m === dt) z -= dt + r;
            else z += db + r;
          }
        }
      }
    };

    for (let iter = 0; iter < 2; iter++) {
      // Keep inside city road ring & blue Map Boundary Dome
      if (x < -168) { x = -168; bumped = true; }
      if (x > 168) { x = 168; bumped = true; }
      if (z < -168) { z = -168; bumped = true; }
      if (z > 168) { z = 168; bumped = true; }
      const carDomeR = Math.hypot(x, z);
      const carMaxR = MAP_DOME.radius - 2.6;
      if (carDomeR > carMaxR && carDomeR > 0.001) {
        x = (x / carDomeR) * carMaxR;
        z = (z / carDomeR) * carMaxR;
        bumped = true;
      }

      // Central Grand Water Fountain marble basin & outer step (exact visual radius 19.6m + car clearance!)
      const fDist = Math.hypot(x, z);
      if (fDist < 20.5 && fDist > 0.001) {
        x = (x / fDist) * 20.5;
        z = (z / fDist) * 20.5;
        bumped = true;
      }

      // Downtown & Island buildings (both rectangular buildings AND conical landmarks like Volcano/Lighthouse!)
      for (const b of this.city.buildingColliders) {
        if (b.minY && b.minY > 2.0) continue;
        if (b.isCone) {
          const resC = this._pushFromBuildingCollider(x, z, 0.5, b, 1.35);
          if (resC.hit) {
            x = resC.x;
            z = resC.z;
            bumped = true;
          }
          continue;
        }
        if (x < b.minX - 2.6 || x > b.maxX + 2.6 || z < b.minZ - 2.6 || z > b.maxZ + 2.6) continue;
        pushFromBox(b.minX, b.maxX, b.minZ, b.maxZ);
      }

      // Concrete sidewalk jersey barriers, poles, planters & Parking Tower columns
      for (const b of this.city.worldColliders) {
        if (b.minY > 1.8) continue;
        if (x < b.minX - 3.2 || x > b.maxX + 3.2 || z < b.minZ - 3.2 || z > b.maxZ + 3.2) continue;
        pushFromBox(b.minX, b.maxX, b.minZ, b.maxZ);
      }

      // Other parked cars in the nearby parking lot (skip your own stall & active car!)
      if (this.city && this.city.parkingLotStalls) {
        for (const st of this.city.parkingLotStalls) {
          if (st === this.activeStall || st.taken || st.spec.id === this.activeCarId) continue;
          if (!st.mesh || !st.mesh.visible) continue;
          if (Math.abs(st.x - x) > 5.0 || Math.abs(st.z - z) > 5.0) continue;
          pushFromBox(st.x - 0.96, st.x + 0.96, st.z - 2.12, st.z + 2.12);
        }
      }

      // Crashed wrecks AND stopped/slow traffic cars queued behind a crash (never phase through stopped cars!)
      for (const obs of this.obstacles) {
        if (!obs || !obs.visible || !obs.userData || obs.position.y > 1.85) continue;
        const isStoppedOrWreck = !!obs.userData.hit || (obs.userData.curSpeed ?? 16) <= 3.5;
        if (!isStoppedOrWreck) continue;
        if (Math.abs(obs.position.x - x) > 5.5 || Math.abs(obs.position.z - z) > 5.5) continue;
        const c = Math.abs(Math.cos(obs.rotation.y));
        const s = Math.abs(Math.sin(obs.rotation.y));
        const brx = 1.02 * c + 2.22 * s;
        const brz = 1.02 * s + 2.22 * c;
        pushFromBox(obs.position.x - brx, obs.position.x + brx, obs.position.z - brz, obs.position.z + brz);
      }
    }

    return { x, z, bumped };
  }

  /**
   * Real 2D Free-Drive Simulation inside Parking Lots & Driveways:
   * W/↑ Gas, S/↓ Brake & Reverse, A/D or ←/→ Real Wheel Steering, SPACE Nitro — merges seamlessly onto ANY avenue!
   */
  _updateFreeDriving(dt) {
    const perf = getCarSpec(this.activeCarId || this.selectedCarId).perf;
    const wantsNitro = this.keys.nitro && this.nitro > 4 && this.freeDriveSpeed >= -0.2;
    this.nitroActive = wantsNitro;

    if (wantsNitro) {
      this.nitro = Math.max(0, this.nitro - (30 / perf.nitroMult) * dt);
    } else {
      this.nitro = Math.min(100, this.nitro + (8.5 * perf.nitroMult) * dt);
    }

    const maxFwd = (wantsNitro ? 30 : 21) * perf.speedMult * (this.activeEffects.turbo > 0 ? 1.30 : 1.0) * (this.activeEffects.slow > 0 ? 0.65 : 1.0);
    const maxRev = -11.5;

    if (this.keys.up || wantsNitro) {
      const accel = wantsNitro ? 34 : 21;
      this.freeDriveSpeed = Math.min(maxFwd, this.freeDriveSpeed + accel * dt);
    } else if (this.keys.down) {
      if (this.freeDriveSpeed > 0.6) {
        this.freeDriveSpeed = Math.max(0, this.freeDriveSpeed - 38 * dt);
      } else {
        this.freeDriveSpeed = Math.max(maxRev, this.freeDriveSpeed - 16 * dt);
      }
    } else {
      // Smooth rolling drag back to a stop when off the pedals
      const drag = 14.0 * dt;
      if (Math.abs(this.freeDriveSpeed) <= drag) this.freeDriveSpeed = 0;
      else this.freeDriveSpeed -= Math.sign(this.freeDriveSpeed) * drag;
    }

    // Real front-wheel steering (reverses direction when backing up, just like a real car!)
    const invertSign = this.activeEffects.invert > 0 ? -1 : 1;
    const steerInput = ((this.keys.left ? 1 : 0) - (this.keys.right ? 1 : 0)) * invertSign;
    if (Math.abs(this.freeDriveSpeed) > 0.22 && steerInput !== 0) {
      const speedFactor = Math.min(1, Math.abs(this.freeDriveSpeed) / 3.8);
      const dirSign = this.freeDriveSpeed >= 0 ? 1 : -1;
      this.carYaw += steerInput * 2.55 * speedFactor * dirSign * dt;
    }

    // Brake lights & nitro exhaust flames
    this.playerCar.userData.tailMat.emissiveIntensity = this.keys.down ? 8.5 : 3.4;
    for (const flame of this.playerCar.userData.nitroFlames) {
      flame.visible = this.nitroActive;
      if (this.nitroActive) flame.scale.set(1, 1, 0.8 + Math.random() * 0.55);
    }

    const fx = -Math.sin(this.carYaw);
    const fz = -Math.cos(this.carYaw);
    const stepX = this.worldX + fx * this.freeDriveSpeed * dt;
    const stepZ = this.worldZ + fz * this.freeDriveSpeed * dt;

    const col = this._resolveFreeDriveCollisions(stepX, stepZ, this.carYaw);
    this.worldX = col.x;
    this.worldZ = col.z;
    if (col.bumped) {
      this.freeDriveSpeed *= 0.42;
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.14);
    }

    const targetRoll = steerInput * Math.min(1, Math.abs(this.freeDriveSpeed) / 14) * 0.055;
    const targetPitch = this.keys.up ? 0.022 : this.keys.down ? -0.026 : 0;
    this.playerRoll += (targetRoll - this.playerRoll) * Math.min(1, dt * 10);
    this.playerPitch += (targetPitch - this.playerPitch) * Math.min(1, dt * 8);

    this.playerCar.position.set(this.worldX, 0.06, this.worldZ);
    this.playerCar.rotation.set(this.playerPitch, this.carYaw, this.playerRoll);
    this._spinWheels(this.playerCar, this.freeDriveSpeed, dt);
    this.speed = Math.abs(this.freeDriveSpeed);

    // Keep live street traffic rolling past the parking lot driveway & check Parking Tower unlock!
    if (this.obstacles.length < 8 && Math.random() < dt * 1.8) {
      this._spawnAmbientCityTraffic();
    }
    this._updatePickupsAndEffects(dt);
    this._updateCoins(dt, null);
    this._updateTrafficCars(dt, null);

    // Seamlessly merge into high-speed Highway Chase Mode once you drive completely out onto ANY paved avenue!
    if (this.remergeCooldown > 0) {
      this.remergeCooldown = Math.max(0, this.remergeCooldown - dt);
    }
    const ix = worldToNearestGridIndex(this.worldX);
    const iz = worldToNearestGridIndex(this.worldZ);
    const dx = Math.abs(this.worldX - AVENUE_COORDS[ix]);
    const dz = Math.abs(this.worldZ - AVENUE_COORDS[iz]);
    const enteredNS = dx < 5.25 && Math.abs(this.worldZ) <= 165;
    const enteredEW = dz < 5.25 && Math.abs(this.worldX) <= 165;

    if (this.remergeCooldown <= 0 && (enteredNS || enteredEW)) {
      const useNS = enteredNS && (!enteredEW || dx <= dz);
      const axisCandidates = useNS ? [0, 2] : [1, 3];
      const travelSign = this.freeDriveSpeed < -0.5 ? -1 : 1;
      const tvx = fx * travelSign;
      const tvz = fz * travelSign;

      // Pick the street direction closest to how you exited (never heading straight off the outer Ring Boulevard!)
      let chosenH = axisCandidates[0];
      let bestScore = -999;
      for (const hIdx of axisCandidates) {
        const ch = HEADINGS[hIdx];
        let sc = tvx * ch.fx + tvz * ch.fz;
        // Avoid heading immediately into the dead-end cap at +/-162
        const alongCoord = useNS ? this.worldZ : this.worldX;
        const dirSign = useNS ? ch.fz : ch.fx;
        if (alongCoord * dirSign > 142) sc -= 4.0;
        if (sc > bestScore) {
          bestScore = sc;
          chosenH = hIdx;
        }
      }

      this.headingIdx = chosenH;
      this.roadGridIdx = useNS ? ix : iz;
      const h = HEADINGS[this.headingIdx];
      const roadCenter = gridIndexToWorld(this.roadGridIdx);
      const rawLane = useNS
        ? (this.worldX - roadCenter) * h.rx
        : (this.worldZ - roadCenter) * h.rz;
      this.laneX = THREE.MathUtils.clamp(rawLane, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH);
      this.laneVX = 0;
      this.speed = Math.max(24, Math.abs(this.freeDriveSpeed));
      this.freeDriving = false;
      this.freeDriveSpeed = 0;
      this.remergeCooldown = 0;
      this.flyingHeli = false;
      for (const k of Object.keys(this.heli.keys)) this.heli.keys[k] = false;
      this.turning = null;
      this.queuedTurn = 0;
      this.copDistance = Math.max(12, this.copDistance);

      // Seed clean pursuit trail right behind your exit point so the waiting police roar into chase!
      this.playerTrail = [];
      for (let d = 24; d >= 0; d -= 2) {
        this.playerTrail.push({ x: this.worldX - h.fx * d, z: this.worldZ - h.fz * d, yaw: h.yaw });
      }
      this.lastTrailX = this.worldX;
      this.lastTrailZ = this.worldZ;

      if (this.callbacks.onModeChange) {
        this.callbacks.onModeChange({ onFoot: false, insideBuilding: null, freeDriving: false, prompt: '' });
      }
      this.hudAccum = 1;
      return;
    }

    const mph = Math.round(Math.abs(this.freeDriveSpeed) * 2.24);
    const copCloseness = this.noPoliceMode ? 0 : THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1);
    this.sound.update(dt, {
      active: true,
      speedRatio: THREE.MathUtils.clamp(Math.abs(this.freeDriveSpeed) / 45, 0.05, 0.85),
      copCloseness,
      steerIntensity: Math.abs(steerInput) * (Math.abs(this.freeDriveSpeed) > 1 ? 0.5 : 0),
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

    // Distance, traffic & police follow smoothly around the real corner!
    this.distance += this.speed * dt;
    this._updatePickupsAndEffects(dt);
    this._updatePursuingCops(dt);
    if (this._updateTrafficCars(dt, null)) {
      return;
    }

    const mph = Math.round(this.speed * 2.24);
    const copCloseness = this.noPoliceMode ? 0 : THREE.MathUtils.clamp(1 - this.copDistance / 28, 0, 1);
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

    const px = this.onFoot ? this.foot.x : this.worldX;
    const pz = this.onFoot ? this.foot.z : this.worldZ;
    const magnetOn = this.activeEffects.magnet > 0 && !(this.onFoot && this.insidePortal);

    for (let i = this.coins.length - 1; i >= 0; i--) {
      const coin = this.coins[i];
      coin.rotation.y += dt * 3.4;
      coin.position.y = 0.85 + Math.sin(this.sirenClock * 4.2 + coin.userData.phase) * 0.14;

      let relX = coin.position.x - px;
      let relZ = coin.position.z - pz;
      let distSq = relX * relX + relZ * relZ;

      if (distSq > 210 * 210) {
        this.scene.remove(coin);
        this.coins.splice(i, 1);
        continue;
      }

      // Coin Magnet Power-Up pulls nearby gold coins straight into your Car OR Person!
      if (magnetOn && distSq < 18 * 18 && distSq > 0.25) {
        const pull = Math.min(1, dt * 11.5);
        coin.position.x -= relX * pull;
        coin.position.z -= relZ * pull;
        relX = coin.position.x - px;
        relZ = coin.position.z - pz;
        distSq = relX * relX + relZ * relZ;
      }

      let grabbed = false;
      if (h && !this.onFoot) {
        const along = relX * h.fx + relZ * h.fz;
        const across = Math.abs(relX * h.rx + relZ * h.rz);
        grabbed = across < 1.65 && Math.abs(along) < 2.35;
      } else if (!(this.onFoot && this.insidePortal)) {
        const r = this.onFoot ? 1.55 : 2.1;
        grabbed = distSq < r * r;
      }

      // Generous satisfying coin pickup radius!
      if (grabbed) {
        const coinValue = this.activeEffects.magnet > 0 ? 2 : 1;
        this.runCoins += coinValue;
        this.totalCoins += coinValue;
        this.score += 50 * coinValue;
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

      if (h && !this.onFoot && (relX * h.fx + relZ * h.fz) < -28 && coin.userData.headingIdx === this.headingIdx) {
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
    if (this.noPoliceMode) {
      if (this.copLead) this.copLead.visible = false;
      if (this.copWing) this.copWing.visible = false;
      this._hideEscalationUnits();
      return;
    }
    // Gradual, earned Wanted Level escalation as you outrun the law:
    // 1★ Cops (0m+) -> 2★ Tank (900m+) -> 3★ Helicopter (2000m+) -> 4★ FBI SUV (3400m+) -> 5★ SWAT Truck (5000m+)
    const prevWanted = this.wantedLevel;
    let nextWanted = 1;
    if (this.distance >= 5000) nextWanted = 5;
    else if (this.distance >= 3400) nextWanted = 4;
    else if (this.distance >= 2000) nextWanted = 3;
    else if (this.distance >= 900) nextWanted = 2;
    this.wantedLevel = Math.max(prevWanted, nextWanted);

    const t = THREE.MathUtils.clamp(this.copDistance / 45, 0, 1);
    // Row 1: Police Cruisers visibly drop back (4.6m..12.4m behind) as you outrun them!
    const copBack = 4.6 + t * 7.8;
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

    // Row 2 Center: Military M1A2 Tank trails behind the lead police cruisers
    if (this.wantedLevel >= 2) {
      const tankPt = this._sampleTrailBack(9.1 + t * 7.8);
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

    // Row 2 Left Flank: FBI Tactical SUV
    if (this.wantedLevel >= 4) {
      const fbiPt = this._sampleTrailBack(8.6 + t * 7.8);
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

    // Row 2 Right Flank: SWAT BearCat
    if (this.wantedLevel >= 5) {
      const swatPt = this._sampleTrailBack(8.9 + t * 7.8);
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

  /**
   * Drives all live civilian traffic cars along the real 4x4 city grid (turning cleanly at outer intersections!)
   * and checks lethal collisions in BOTH Car Mode (crash -> BUSTED!) AND Running/On-Foot Mode (run over -> KILLED!).
   */
  _updateTrafficCars(dt, playerH) {
    const refX = this.onFoot ? this.foot.x : this.worldX;
    const refZ = this.onFoot ? this.foot.z : this.worldZ;

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const car = this.obstacles[i];
      const u = car.userData;
      if (!u || u.hit) continue;

      const ch = HEADINGS[u.dirHeadingIdx];
      let spd = u.trafficSpeed || 16;

      // Brake smoothly if another traffic car or parked car sits directly ahead in this lane!
      let blockedAhead = false;
      for (let j = 0; j < this.obstacles.length; j++) {
        if (i === j) continue;
        const other = this.obstacles[j];
        const rx = other.position.x - car.position.x;
        const rz = other.position.z - car.position.z;
        const ahead = rx * ch.fx + rz * ch.fz;
        const side = Math.abs(rx * ch.rx + rz * ch.rz);
        if (ahead > 0 && ahead < 11.5 && side < 2.2) {
          blockedAhead = true;
          break;
        }
      }
      if (!blockedAhead && this.onFoot) {
        // Don't plow through the player's parked car or stopped police cruisers while on foot
        for (const pv of [this.playerCar, this.copLead, this.copWing]) {
          if (!pv || !pv.visible) continue;
          const rx = pv.position.x - car.position.x;
          const rz = pv.position.z - car.position.z;
          const ahead = rx * ch.fx + rz * ch.fz;
          const side = Math.abs(rx * ch.rx + rz * ch.rz);
          if (ahead > 0 && ahead < 10.5 && side < 2.3) {
            blockedAhead = true;
            break;
          }
        }
      }

      const curSpd = blockedAhead ? 0 : spd;
      u.curSpeed = curSpd;
      if (u.tailMat) u.tailMat.emissiveIntensity = blockedAhead ? 8.5 : 3.2;

      car.position.x += ch.fx * curSpd * dt;
      car.position.z += ch.fz * curSpd * dt;
      if (u.wheels) this._spinWheels(car, curSpd, dt);

      // Smoothly turn 90° onto a valid perpendicular boulevard at outer Ring Boulevard intersections (ZERO dead ends!)
      const along = ch.axis === 'ns' ? car.position.z : car.position.x;
      const crossIdx = worldToNearestGridIndex(along);
      const crossCoord = AVENUE_COORDS[crossIdx];
      if (Math.abs(along - crossCoord) < 2.4) {
        const interGX = ch.axis === 'ns' ? u.roadGridIdx : crossIdx;
        const interGZ = ch.axis === 'ew' ? u.roadGridIdx : crossIdx;
        const key = `${interGX},${interGZ}`;
        if (key !== u.lastTurnKey) {
          const canGo = (hIdx) => {
            const th = HEADINGS[hIdx];
            const ngx = interGX + th.fx;
            const ngz = interGZ + th.fz;
            return ngx >= GRID_MIN && ngx <= GRID_MAX && ngz >= GRID_MIN && ngz <= GRID_MAX;
          };
          if (!canGo(u.dirHeadingIdx)) {
            u.lastTurnKey = key;
            const leftH = (u.dirHeadingIdx + 3) % 4;
            const rightH = (u.dirHeadingIdx + 1) % 4;
            const turningRight = canGo(rightH);
            const nextHIdx = turningRight ? rightH : leftH;
            const nextH = HEADINGS[nextHIdx];
            u.dirHeadingIdx = nextHIdx;
            u.turnSteer = turningRight ? 1.0 : -1.0;
            u.roadGridIdx = nextH.axis === 'ns' ? interGX : interGZ;
            u.laneOffset = LANES[2 + (i % 2)];
            const newCenter = gridIndexToWorld(u.roadGridIdx);
            car.position.x = nextH.axis === 'ns' ? newCenter + nextH.rx * u.laneOffset : AVENUE_COORDS[interGX] + nextH.fx * 3.0;
            car.position.z = nextH.axis === 'ew' ? newCenter + nextH.rz * u.laneOffset : AVENUE_COORDS[interGZ] + nextH.fz * 3.0;
            car.rotation.y = nextH.yaw;
          }
        }
      }

      // Clean up far-away traffic cars so fresh cars spawn near the player
      const relX = car.position.x - refX;
      const relZ = car.position.z - refZ;
      if (relX * relX + relZ * relZ > 225 * 225) {
        this.scene.remove(car);
        this.obstacles.splice(i, 1);
        continue;
      }

      // 1. CAR MODE COLLISION: slamming into moving traffic crashes & busts you (works straight, turning & free-driving!)
      if (!this.onFoot && !this.flyingHeli) {
        const ph = playerH || {
          fx: -Math.sin(this.carYaw),
          fz: -Math.cos(this.carYaw),
          rx: Math.cos(this.carYaw),
          rz: -Math.sin(this.carYaw)
        };
        const alongP = relX * ph.fx + relZ * ph.fz;
        const acrossP = Math.abs(relX * ph.rx + relZ * ph.rz);
        const crashSpd = this.freeDriving ? Math.max(14, Math.abs(this.freeDriveSpeed)) : this.speed;
        if (acrossP < 1.88 && Math.abs(alongP) < 4.15) {
          if (this.activeEffects.shield > 0) {
            this.activeEffects.shield = 0;
            this.sound.playShieldBreak();
            this.shakeIntensity = 0.55;
            this.copDistance = Math.min(45, this.copDistance + 5);
            this.fx.spawnSparks(car.position.x, 1.0, car.position.z, 34, {
              speedMin: 5,
              speedMax: 14,
              upMin: 3,
              upMax: 9,
              biasZ: 0
            });
            // Fiery explosion + launch the burning car soaring & flipping off your Shield!
            this.fx.spawnExplosion(car.position.x, 0.75, car.position.z, crashSpd);
            this._launchHitCar(car, ph.fx, ph.fz, ph.rx, ph.rz, crashSpd);
            this.hudAccum = 1;
            continue;
          }
          if (this._consumeLifeOrBust({
            reason: `You crashed into a ${u.label} in traffic and the cops caught you!`,
            mode: 'car_crash',
            hitCar: car,
            dir: { fx: ph.fx, fz: ph.fz, rx: ph.rx, rz: ph.rz, speed: crashSpd }
          })) {
            return true;
          }
          continue;
        }
      }

      // 2. RUNNING / ON-FOOT MODE COLLISION: speeding traffic cars RUN YOU OVER & KILL YOU (UNLESS Shield absorbs it!)
      if (this.onFoot && !this.insidePortal && curSpd > 3.5) {
        const dx = this.foot.x - car.position.x;
        const dz = this.foot.z - car.position.z;
        const localAlong = dx * ch.fx + dz * ch.fz;
        const localAcross = Math.abs(dx * ch.rx + dz * ch.rz);
        if (localAcross < 1.24 && Math.abs(localAlong) < 2.48 && this.foot.y < 1.30) {
          if (this.activeEffects.shield > 0) {
            this.activeEffects.shield = 0;
            this.sound.playShieldBreak();
            this.shakeIntensity = 0.45;
            this.foot.vy = 7.4;
            this.foot.onGround = false;
            this.fx.spawnSparks(this.foot.x, this.foot.y + 0.9, this.foot.z, 28, {
              speedMin: 4,
              speedMax: 12,
              upMin: 3,
              upMax: 8,
              biasZ: 0
            });
            // Fiery explosion + blast the burning car flying off your Shield!
            this.fx.spawnExplosion(car.position.x, 0.75, car.position.z, curSpd);
            this._launchHitCar(car, ch.fx, ch.fz, ch.rx, ch.rz, curSpd);
            this.hudAccum = 1;
            continue;
          }
          if (this._consumeLifeOrBust({
            reason: `You got hit by a speeding ${u.label} in traffic!`,
            mode: 'foot_car',
            hitCar: car,
            dir: { fx: ch.fx, fz: ch.fz, rx: ch.rx, rz: ch.rz, speed: curSpd }
          })) {
            return true;
          }
          continue;
        }
      }
    }
    this._updateCrashedCars(dt);
    return false;
  }

  _updateBusting(dt) {
    this.bustTimer += dt;
    if (this.onFoot) {
      // On-foot arrest sequence: keep camera on foot position facing arresting officer & trigger Game Over!
      this.copDistance = 0;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - 0.8 * dt);
      this.sound.update(dt, { active: true, speedRatio: 0, copCloseness: 1, steerIntensity: 0, nitroActive: false, busted: true });
      this._emitHudUpdate(0, 1, dt);
      if (this.bustTimer >= 1.35) {
        this.state = 'gameover';
        const finalScore = Math.floor(this.score);
        const isNewBest = finalScore > this.bestScore;
        if (isNewBest) this.bestScore = finalScore;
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
      return;
    }

    const h = HEADINGS[this.headingIdx];

    // Rapidly skid player car to a halt in true world space (solidly blocked by barriers & buildings!)
    this.speed = Math.max(0, this.speed - 38 * dt);
    const pCol = this._resolveFreeDriveCollisions(
      this.worldX + h.fx * this.speed * dt,
      this.worldZ + h.fz * this.speed * dt,
      this.carYaw
    );
    this.worldX = pCol.x;
    this.worldZ = pCol.z;
    if (pCol.bumped) this.speed *= 0.4;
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

    // Animate crashed traffic car with REAL solid ground, sidewalk barrier & building collisions (ZERO clipping!)
    this._updateCrashedCars(dt);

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

  _updateCrashedCars(dt) {
    if (!this._crashMat) this._crashMat = new THREE.Matrix4();
    const rotMat = this._crashMat;
    const refX = this.onFoot ? this.foot.x : this.worldX;
    const refZ = this.onFoot ? this.foot.z : this.worldZ;

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      const u = obs.userData;
      if (!u || !u.hit) continue;

      if (this.state === 'playing') {
        const rx = obs.position.x - refX;
        const rz = obs.position.z - refZ;
        if (rx * rx + rz * rz > 225 * 225) {
          this.scene.remove(obs);
          this.obstacles.splice(i, 1);
          continue;
        }
        // Never phase through an already-crashed broken car lying on the road ahead of you — punt it cleanly aside!
        if (!this.onFoot && !this.flyingHeli && obs.position.y < 1.95) {
          const fx = -Math.sin(this.carYaw);
          const fz = -Math.cos(this.carYaw);
          const rightX = Math.cos(this.carYaw);
          const rightZ = -Math.sin(this.carYaw);
          const along = rx * fx + rz * fz;
          const across = rx * rightX + rz * rightZ;
          if ((Math.abs(across) < 2.08 && Math.abs(along) < 4.35) || rx * rx + rz * rz < 3.4 * 3.4) {
            const sideSign = across >= 0 ? 1 : -1;
            const pushSpd = Math.max(20, this.speed * 0.85);
            u.vx = fx * pushSpd + rightX * sideSign * 14.5;
            u.vz = fz * pushSpd + rightZ * sideSign * 14.5;
            u.vy = Math.max(u.vy, 9.4);
            u.rx += (Math.random() - 0.5) * 5.0;
            u.ry += sideSign * 5.6;
            obs.position.x = this.worldX + fx * Math.max(along, 2.4) + rightX * sideSign * 2.55;
            obs.position.z = this.worldZ + fz * Math.max(along, 2.4) + rightZ * sideSign * 2.55;
            this.shakeIntensity = Math.max(this.shakeIntensity, 0.35);
            this.fx.spawnSparks(obs.position.x, 0.75, obs.position.z, 18, {
              speedMin: 4,
              speedMax: 12,
              upMin: 2,
              upMax: 7,
              biasZ: 0
            });
          }
        }
      }

      // Exact 3D lowest-corner height for ANY 360° pitch/roll flip (car box: x ±1.02, y 0..1.38, z ±2.28)
      const calcMinGroundY = () => {
        rotMat.makeRotationFromEuler(obs.rotation);
        const e = rotMat.elements; // Column-major: row 1 (Y) is e[1], e[5], e[9]
        const m10 = e[1];
        const m11 = e[5];
        const m12 = e[9];
        const centerY = 0.69 * m11;
        const extentY = Math.abs(m10) * 1.02 + Math.abs(m11) * 0.69 + Math.abs(m12) * 2.28;
        return Math.max(0, extentY - centerY);
      };

      const minGroundBefore = calcMinGroundY();
      const onGroundNow = obs.position.y <= minGroundBefore + 0.08 && Math.abs(u.vy) < 1.2;

      // Light air drag while flying high; stronger skid friction once bouncing/sliding on asphalt!
      const hDrag = Math.exp((onGroundNow ? -2.8 : -0.32) * dt);
      const rDrag = Math.exp((onGroundNow ? -3.4 : -0.35) * dt);
      u.vx *= hDrag;
      u.vz *= hDrag;
      u.rx *= rDrag;
      u.ry *= rDrag;
      u.rz *= rDrag;

      // Advance 3D parabolic flight & full 360° tumbling spin!
      u.vy -= 26 * dt;
      let nx = obs.position.x + u.vx * dt;
      let ny = obs.position.y + u.vy * dt;
      let nz = obs.position.z + u.vz * dt;
      obs.rotation.x += u.rx * dt;
      obs.rotation.y += u.ry * dt;
      obs.rotation.z += u.rz * dt;

      // Solid 3D wall & building bounce (can fly OVER low 0.94m barriers, NEVER passes through buildings!)
      const carR = 1.65;
      let wallHit = false;
      let pushX = 0;
      let pushZ = 0;

      const bounceBox = (minX, maxX, minZ, maxZ) => {
        const clX = THREE.MathUtils.clamp(nx, minX, maxX);
        const clZ = THREE.MathUtils.clamp(nz, minZ, maxZ);
        const dx = nx - clX;
        const dz = nz - clZ;
        const dSq = dx * dx + dz * dz;
        if (dSq < carR * carR) {
          wallHit = true;
          if (dSq > 1e-6) {
            const d = Math.sqrt(dSq);
            const push = carR - d + 0.02;
            const px = (dx / d) * push;
            const pz = (dz / d) * push;
            nx += px;
            nz += pz;
            pushX += px;
            pushZ += pz;
          } else {
            const dl = nx - minX;
            const dr = maxX - nx;
            const dtb = nz - minZ;
            const dbb = maxZ - nz;
            const m = Math.min(dl, dr, dtb, dbb);
            if (m === dl) { nx -= dl + carR; pushX -= 1; }
            else if (m === dr) { nx += dr + carR; pushX += 1; }
            else if (m === dtb) { nz -= dtb + carR; pushZ -= 1; }
            else { nz += dbb + carR; pushZ += 1; }
          }
        }
      };

      // Keep inside city perimeter
      if (nx < -168) { nx = -168; wallHit = true; pushX += 1; }
      if (nx > 168) { nx = 168; wallHit = true; pushX -= 1; }
      if (nz < -168) { nz = -168; wallHit = true; pushZ += 1; }
      if (nz > 168) { nz = 168; wallHit = true; pushZ -= 1; }

      // Central Grand Water Fountain basin (when below 9m)
      if (ny < 9.0) {
        const fDist = Math.hypot(nx, nz);
        if (fDist < 19.6 && fDist > 0.001) {
          const sx = nx / fDist;
          const sz = nz / fDist;
          nx = sx * 19.6;
          nz = sz * 19.6;
          wallHit = true;
          pushX += sx;
          pushZ += sz;
        }
      }

      // ALL Downtown & Island Buildings (rectangular skyscrapers + conical Volcano/Lighthouse!)
      for (const b of this.city.buildingColliders) {
        if (b.isCone) {
          const resC = this._pushFromBuildingCollider(nx, nz, ny, b, carR);
          if (resC.hit) {
            pushX += resC.x - nx;
            pushZ += resC.z - nz;
            nx = resC.x;
            nz = resC.z;
            wallHit = true;
          }
          continue;
        }
        if (b.minY !== undefined && ny + 1.4 < b.minY) continue;
        if (b.maxY !== undefined && ny >= b.maxY - 0.5) continue;
        if (nx < b.minX - 2.2 || nx > b.maxX + 2.2 || nz < b.minZ - 2.2 || nz > b.maxZ + 2.2) continue;
        bounceBox(b.minX, b.maxX, b.minZ, b.maxZ);
      }

      // Concrete sidewalk barriers & pillars (only collide if car is low enough to hit them; can soar cleanly OVER them!)
      for (const b of this.city.worldColliders) {
        if (ny > b.maxY + 0.15) continue;
        if (nx < b.minX - 2.4 || nx > b.maxX + 2.4 || nz < b.minZ - 2.4 || nz > b.maxZ + 2.4) continue;
        bounceBox(b.minX, b.maxX, b.minZ, b.maxZ);
      }

      obs.position.x = nx;
      obs.position.z = nz;

      if (wallHit) {
        const pLen = Math.hypot(pushX, pushZ);
        if (pLen > 0.001) {
          const wnx = pushX / pLen;
          const wnz = pushZ / pLen;
          const vn = u.vx * wnx + u.vz * wnz;
          if (vn < 0) {
            u.vx -= 1.55 * vn * wnx;
            u.vz -= 1.55 * vn * wnz;
          }
        }
        u.vx *= 0.62;
        u.vz *= 0.62;
        u.ry = -u.ry * 0.65;
        u.wallSparksCd = (u.wallSparksCd || 0) - dt;
        if (u.wallSparksCd <= 0 && Math.hypot(u.vx, u.vz) > 2.2) {
          u.wallSparksCd = 0.12;
          this.fx.spawnSparks(obs.position.x, Math.max(0.7, ny), obs.position.z, 12, {
            speedMin: 4,
            speedMax: 12,
            upMin: 2,
            upMax: 7,
            biasZ: 0
          });
        }
      }

      // Keep the flying/bouncing car strictly above the asphalt at ALL 360° flip angles (ZERO underground clipping!)
      let minGroundY = calcMinGroundY();
      if (ny <= minGroundY) {
        ny = minGroundY;
        if (u.vy < -2.2) {
          u.vy = -u.vy * 0.46;
          u.vx *= 0.78;
          u.vz *= 0.78;
          u.rx *= 0.65;
          u.rz *= 0.65;
          this.fx.spawnSparks(obs.position.x, 0.25, obs.position.z, 10, {
            speedMin: 3,
            speedMax: 10,
            upMin: 2,
            upMax: 6,
            biasZ: 0
          });
        } else {
          u.vy = 0;
          // Gravity topples any tilted/nose-standing car naturally flat onto its 4 wheels or flat onto its roof!
          const targetRx = Math.round(obs.rotation.x / Math.PI) * Math.PI;
          const targetRz = Math.round(obs.rotation.z / Math.PI) * Math.PI;
          const settle = Math.min(1, dt * 6.5);
          obs.rotation.x += (targetRx - obs.rotation.x) * settle;
          obs.rotation.z += (targetRz - obs.rotation.z) * settle;
          u.rx *= Math.exp(-8 * dt);
          u.rz *= Math.exp(-8 * dt);
          ny = calcMinGroundY();
        }
      }
      obs.position.y = ny;

      // Trail roaring flames, dark smoke & glowing embers from every burning launched car (in mid-air & on the street!)
      if (u.onFire) {
        const dxCam = obs.position.x - refX;
        const dzCam = obs.position.z - refZ;
        if (dxCam * dxCam + dzCam * dzCam < 95 * 95) {
          this.fx.emitWreckFire(obs.position.x, obs.position.z, dt, obs.position.y + 0.55);
        }
      }
    }
  }

  _updateGameOver(dt) {
    this._updateCrashedCars(dt);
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

    for (const cop of [this.copLead, this.copWing, this.heliUnit, this.fbiUnit, this.swatUnit, ...this.footCops.map((c) => c.mesh)]) {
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

    const copCloseness = this.spectateActive || this.noPoliceMode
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
      if (this.onFoot) {
        const fc = this.footCops[0];
        // Dramatic 3rd-person arrest orbit showing BOTH your realistic 3D character AND the arresting police officer!
        const a = this.foot.yaw + 0.95 + Math.min(0.6, this.bustTimer * 0.35);
        let camX = this.foot.x + Math.sin(a) * 3.4 + sx * 0.3;
        let camZ = this.foot.z + Math.cos(a) * 3.4;
        let camY = this.foot.y + 1.85 + sy * 0.3;
        if (this.insideRooms && this.insideRooms.length > 0) {
          const rm = this.insideRooms.reduce((b, r) => (!b || Math.abs(r.floorY - this.foot.y) < Math.abs(b.floorY - this.foot.y) ? r : b), null);
          if (rm) {
            camX = THREE.MathUtils.clamp(camX, rm.minX + 0.6, rm.maxX - 0.6);
            camZ = THREE.MathUtils.clamp(camZ, rm.minZ + 0.6, rm.maxZ - 0.6);
            camY = Math.min(camY, rm.ceilY - 0.4);
          }
        }
        this.camera.position.set(camX, camY, camZ);
        const midX = fc && fc.mesh.visible ? (this.foot.x + fc.x) * 0.5 : this.foot.x;
        const midZ = fc && fc.mesh.visible ? (this.foot.z + fc.z) * 0.5 : this.foot.z;
        this.camera.lookAt(midX, this.foot.y + 1.15, midZ);
        return;
      }
      const orbit = this.cameraYaw + Math.min(0.65, this.bustTimer * 0.45);
      const camX = this.worldX + Math.sin(orbit) * 11.2 + sx;
      const camZ = this.worldZ + Math.cos(orbit) * 11.2;
      this.camera.position.lerp(new THREE.Vector3(camX, 4.3 + sy, camZ), Math.min(1, dt * 4.5));
      this.camera.lookAt(this.worldX, 0.95, this.worldZ);
      return;
    }

    // Smoothly orbit cameraYaw right behind the car's REAL heading (plus Phone Touchpad look offset!)
    if (!this.carLookDragging) {
      this.carLookYawOffset *= Math.exp(-dt * 4.5);
      this.carLookPitchOffset *= Math.exp(-dt * 4.5);
      if (Math.abs(this.carLookYawOffset) < 0.002) this.carLookYawOffset = 0;
      if (Math.abs(this.carLookPitchOffset) < 0.002) this.carLookPitchOffset = 0;
    }

    const targetYaw = (this.turning || this.freeDriving) ? this.carYaw : HEADINGS[this.headingIdx].yaw;
    const yawRate = this.freeDriving ? 6.4 : this.turning ? 8.5 : 7.0;
    this.cameraYaw += shortestAngleDelta(this.cameraYaw, targetYaw) * Math.min(1, dt * yawRate);

    const viewYaw = this.cameraYaw + this.carLookYawOffset;
    const fx = -Math.sin(viewYaw);
    const fz = -Math.cos(viewYaw);
    // Closer, crisper framing while maneuvering out of a Parking Lot; wide cinematic framing on streets!
    const baseDist = this.freeDriving ? 10.4 : (this.nitroActive ? 18.6 : 17.8);
    const camHeight = (this.freeDriving ? 4.2 : 5.45) - this.carLookPitchOffset * 4.2;
    const lookAhead = this.freeDriving ? 5.2 : 9.5;

    const desiredX = this.worldX - fx * baseDist + sx;
    const desiredZ = this.worldZ - fz * baseDist;

    this.camera.position.x += (desiredX - this.camera.position.x) * Math.min(1, dt * 11);
    this.camera.position.y += (Math.max(1.6, camHeight) - this.camera.position.y) * Math.min(1, dt * 6) + sy;
    this.camera.position.z += (desiredZ - this.camera.position.z) * Math.min(1, dt * 11);

    this.camera.lookAt(
      this.worldX + fx * lookAhead,
      1.35 + this.carLookPitchOffset * 2.5,
      this.worldZ + fz * lookAhead
    );
  }

  _emitHudUpdate(mph, copCloseness, dt = 0.016) {
    if (!this.callbacks.onHudUpdate) return;
    // Throttle DOM updates to ~15 Hz to keep the 3D render loop silky-smooth
    this.hudAccum += dt;
    if (this.hudAccum < 0.065) return;
    this.hudAccum = 0;

    const effects = [];
    for (const [id, timeLeft] of Object.entries(this.activeEffects)) {
      if (timeLeft > 0.05) {
        const def = PICKUP_TYPES[id];
        effects.push({ id, kind: def.kind, label: def.label, hex: def.hex, timeLeft: Number(timeLeft.toFixed(1)) });
      }
    }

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
      lives: this.lives,
      maxLives: this.maxLives,
      onFoot: this.onFoot,
      insideBuilding: this.insidePortal ? this.insidePortal.name : null,
      effects,
      mapState: {
        x: this.onFoot ? this.foot.x : this.worldX,
        z: this.onFoot ? this.foot.z : this.worldZ,
        yaw: this.onFoot ? this.foot.yaw : this.carYaw,
        cop1X: this.onFoot && this.footCops[0]?.mesh.visible ? this.footCops[0].x : this.copLead.position.x,
        cop1Z: this.onFoot && this.footCops[0]?.mesh.visible ? this.footCops[0].z : this.copLead.position.z,
        cop2X: this.onFoot && this.footCops[1]?.mesh.visible ? this.footCops[1].x : this.copWing.position.x,
        cop2Z: this.onFoot && this.footCops[1]?.mesh.visible ? this.footCops[1].z : this.copWing.position.z,
        tank: this.tankUnit && this.tankUnit.visible ? { x: this.tankUnit.position.x, z: this.tankUnit.position.z } : null,
        heli: this.heliUnit && this.heliUnit.visible ? { x: this.heliUnit.position.x, z: this.heliUnit.position.z } : null,
        fbi: this.fbiUnit && this.fbiUnit.visible ? { x: this.fbiUnit.position.x, z: this.fbiUnit.position.z } : null,
        swat: this.swatUnit && this.swatUnit.visible ? { x: this.swatUnit.position.x, z: this.swatUnit.position.z } : null,
        parkingLots: PARKING_LOT_DEFS,
        pickups: this.pickups.map((p) => ({
          x: p.position.x,
          z: p.position.z,
          kind: p.userData.kind
        }))
      }
    });
  }

  _render() {
    this.renderer.render(this.scene, this.camera);
  }

  _onResize() {
    const w = (window.visualViewport && window.visualViewport.width) || document.documentElement.clientWidth || window.innerWidth;
    const h = (window.visualViewport && window.visualViewport.height) || document.documentElement.clientHeight || window.innerHeight;
    if (w < 1 || h < 1) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }
}
