import * as THREE from 'three';
import { CAR_CATALOG } from './cars.js';
import { MONTHLY_EVENT_DEFS, SEASONAL_EVENT_DEFS, getActiveEvents } from './events.js';
import { buildCityInteriors } from './interiors.js';
import { createPlayerCar, mergeGeosSimple, mergeGroupMeshesByMaterial } from './models.js';
import {
  createBarkTexture,
  createBuildingFacadeTextures,
  createCafeAwningTexture,
  createCivicStoneFacadeTexture,
  createConcreteTexture,
  createContactShadowTexture,
  createEasterEggTexture,
  createFountainWaterTexture,
  createGlowTexture,
  createHedgeTexture,
  createHelipadTexture,
  createHospitalFacadeTexture,
  createHyperChristmasWreathTexture,
  createHyperGrassPBRMaps,
  createHyperLeafFoliageTexture,
  createHyperPineBoughTexture,
  createLandmarkSignTexture,
  createMarbleStoneTexture,
  createPalmFrondTexture,
  createPlazaStoneTexture,
  createPodiumStorefrontTexture,
  createRoadPBRMaps,
  createSeasonalWreathTexture,
  createSidewalkTexture,
  createStockTickerTexture,
  createWaterMistTexture,
  createWindowGlassTexture,
  createWoodGrainTexture
} from './textures.js';

export const BLOCK_SIZE = 108;
export const ROAD_WIDTH = 14.8;
export const INTERSECTION_HALF = 8.4;

// 4 NS Avenues and 4 EW Avenues forming a 3x3 handcrafted downtown city map!
// Grid indices 0..3 map cleanly to world coordinates: -162, -54, +54, +162
export const GRID_MIN = 0;
export const GRID_MAX = 3;
export const AVENUE_COORDS = [-162, -54, 54, 162];

export function gridIndexToWorld(idx) {
  return (idx - 1.5) * BLOCK_SIZE;
}

export function worldToNearestGridIndex(coord) {
  return THREE.MathUtils.clamp(Math.round(coord / BLOCK_SIZE + 1.5), GRID_MIN, GRID_MAX);
}

// Metadata for the HUD Mini-Map radar
export const MAP_LANDMARKS = [
  { bx: 0, bz: 0, label: 'FOUNTAIN', color: '#2de2ff', isFountain: true },
  { bx: -108, bz: -108, label: 'NAT BANK', color: '#ffd24d' },
  { bx: 0, bz: -108, label: 'OFFICES', color: '#78b8ff' },
  { bx: 108, bz: -108, label: 'POLICE HQ', color: '#ff4d6d' },
  { bx: -108, bz: 0, label: 'METRO BANK', color: '#ffd24d' },
  { bx: 108, bz: 0, label: 'TECH HUB', color: '#44ffd2' },
  { bx: -108, bz: 108, label: 'HOTEL', color: '#ff8fab' },
  { bx: 0, bz: 108, label: 'HOSPITAL', color: '#ff595e' },
  { bx: 108, bz: 108, label: 'PARKING', color: '#94a3b8' }
];

// 8 Verified Zero-Collision Downtown Surface Parking Lots holding EXACTLY 100 unique cars (1 of each CAR_CATALOG[0..99]!)
export const PARKING_LOT_DEFS = [
  { id: 'tech_lot',     name: 'EAST TECH LOT',        short: 'TECH LOT',     cx: 82,   cz: 0,    w: 28, d: 20, cols: 6, rows: 2, roadIdx: 2, axis: 'ns', headingIdx: 0 }, // 12 cars
  { id: 'apex_w_lot',   name: 'APEX WEST LOT',        short: 'APEX W LOT',   cx: -26,  cz: -76,  w: 28, d: 20, cols: 5, rows: 2, roadIdx: 1, axis: 'ew', headingIdx: 1 }, // 10 cars
  { id: 'apex_e_lot',   name: 'APEX EAST LOT',        short: 'APEX E LOT',   cx: 26,   cz: -76,  w: 34, d: 22, cols: 7, rows: 2, roadIdx: 1, axis: 'ew', headingIdx: 1 }, // 14 cars
  { id: 'metro_lot',    name: 'METRO BANK LOT',       short: 'METRO LOT',    cx: -82,  cz: -34,  w: 34, d: 18, cols: 6, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 2 }, // 12 cars
  { id: 'hosp_lot',     name: 'HOSPITAL LOT',         short: 'HOSP LOT',     cx: 20,   cz: 78,   w: 26, d: 24, cols: 5, rows: 2, roadIdx: 2, axis: 'ew', headingIdx: 1 }, // 10 cars
  { id: 'bank_lot',     name: 'FIRST NAT BANK LOT',   short: 'BANK LOT',     cx: -82,  cz: -138, w: 34, d: 24, cols: 7, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 2 }, // 14 cars
  { id: 'police_lot',   name: 'POLICE HQ LOT',        short: 'POLICE LOT',   cx: 134,  cz: -92,  w: 34, d: 24, cols: 7, rows: 2, roadIdx: 3, axis: 'ns', headingIdx: 2 }, // 14 cars
  { id: 'hotel_lot',    name: 'GRAND HOTEL LOT',      short: 'HOTEL LOT',    cx: -82,  cz: 124,  w: 34, d: 24, cols: 7, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 0 }  // 14 cars
]; // Total: 12 + 10 + 14 + 12 + 10 + 14 + 14 + 14 = EXACTLY 100 CARS!

// Single-source-of-truth open driveway gaps through concrete sidewalk barriers (all 8 Parking Lots!)
export const DRIVEWAY_OPENINGS = [
  { axis: 'ns', coord: 54,   side: 1,  center: 0,    halfW: 6.5 }, // East Tech Lot
  { axis: 'ns', coord: -54,  side: -1, center: -34,  halfW: 6.5 }, // Metro Bank Lot
  { axis: 'ns', coord: -54,  side: -1, center: 124,  halfW: 6.5 }, // Grand Hotel Lot
  { axis: 'ns', coord: 162,  side: -1, center: -92,  halfW: 6.5 }, // Police HQ Lot
  { axis: 'ew', coord: -54,  side: -1, center: -26,  halfW: 6.5 }, // Apex West Lot
  { axis: 'ew', coord: -54,  side: -1, center: 26,   halfW: 6.5 }, // Apex East Lot
  { axis: 'ew', coord: 54,   side: 1,  center: 20,   halfW: 6.5 }, // Hospital Lot
  { axis: 'ns', coord: -54,  side: -1, center: -138, halfW: 6.5 }  // First Nat Bank Lot
];

// Walkable Apex West Tower Helipad Rooftop Deck where the flyable Helicopter spawns!
export const HELIPAD_ROOF = {
  x: -20,
  z: -104,
  y: 53.12,
  w: 18.4,
  d: 19.8,
  padX: -21.8,
  padZ: -103.5,
  bulkheadX: -13.6,
  bulkheadZ: -109.25
};

// Exact playable boundary dome encircling the entire handcrafted 4x4 downtown city & outer perimeter sidewalks
export const MAP_DOME = {
  radius: 256,
  height: 205
};

/**
 * Shared single-source-of-truth architectural window bay layout used by BOTH cityMap.js (exterior walls)
 * and interiors.js (interior room walls) so EVERY building window aligns identically from outside AND inside!
 * Places 2 clean windows flanking the centered entrance doorway on standard walls (>= 16.5m), or 1 on narrower walls.
 */
export function getWindowBayLayout(outerSpan) {
  if (outerSpan < 11.0) return [];
  const nWin = outerSpan >= 16.5 ? 2 : 1;
  if (nWin === 1) {
    const winW = THREE.MathUtils.clamp(outerSpan * 0.34, 2.6, 4.4);
    return [{ cx: 0, w: winW }];
  }
  const winW = THREE.MathUtils.clamp(outerSpan * 0.19, 2.6, 4.4);
  const centerGap = Math.max(6.4, outerSpan * 0.28); // Leaves >= 6.4m clear in the center for double entrance doors & wreaths!
  const maxOffset = outerSpan * 0.5 - winW * 0.5 - 1.65;
  const offset = Math.min(maxOffset, centerGap * 0.5 + winW * 0.5);
  if (offset <= winW * 0.5 + 0.5) return [{ cx: 0, w: winW }];
  return [
    { cx: -offset, w: winW },
    { cx: offset, w: winW }
  ];
}

// Map every car ID (0..99) to its assigned Parking Lot so the Garage can tell players where to find each car!
export const CAR_LOT_LOOKUP = {};
{
  let idx = 0;
  for (const lot of PARKING_LOT_DEFS) {
    const count = lot.cols * lot.rows;
    for (let k = 0; k < count && idx < CAR_CATALOG.length; k++, idx++) {
      CAR_LOT_LOOKUP[CAR_CATALOG[idx].id] = {
        lotId: lot.id,
        lotName: lot.name,
        lotShort: lot.short,
        cx: lot.cx,
        cz: lot.cz
      };
    }
  }
}

/**
 * ONE Handcrafted, Hyper-Realistic Downtown City Map:
 * - Center (0, 0): Grand Animated Marble Water Fountain Plaza with arcing water jets, mist spray, park trees & lamps
 * - 8 Distinct Named Surrounding Blocks: First National Bank, Metro Investment Bank (with scrolling stock ticker!),
 *   Apex Corporate Work Towers (with skybridge & helipad), Police HQ, Tech Work Campus & Coffee Corner,
 *   Grand Hotel & Mall, Metro Hospital & Domed City Hall, Downtown Work Lofts & Multi-Level Parking Garage
 * - Outer InstancedMesh metropolis skyline encircling all 4 edges (zero empty plains!)
 * - Built ONCE at startup with fast InstancedMesh batches for locked 60 FPS!
 */
export class CityMap {
  constructor(scene) {
    this.scene = scene;
    this._dummy = new THREE.Object3D();
    this.stockTickerTex = null;
    this.fountainWaterTex = null;
    this.fountainClock = 0;
    this.extraInteriorBuildings = [];
    this.exteriorDoors = [];
    this.buildingColliders = [];
    this.worldColliders = [];
    this.parkingLots = [];
    this.parkingLotStalls = [];
    this.dropoffBeacon = null;
    this.activeEvents = getActiveEvents();
    this.holidayDecor = {};
    this.plazaHolidayCorners = [];
    this.holidayColliderBoxes = [];
    this.activeSeasonId = null;

    // Remember pre-existing scene objects (skyDome, lights, particle systems) so we ONLY merge static city meshes!
    this._preExistingSceneChildren = new Set(this.scene.children);

    this._initMaterials();
    this._buildRoadNetwork();
    this._buildCentralFountainPlaza();
    this._buildLandmarkDistricts();
    this._buildParkingLots();
    this._buildOuterSkylineBackdrop();
    this._mergeStaticCityByMaterial();
    this._buildInstancedAnimatedDoors();
    this._buildMapBoundaryDome();
    this._buildSeasonalParticles();
    this.setHolidayEvents(this.activeEvents);
    // Lazy-build interiors ONLY when entering Spectate or On-Foot Mode -> 0 startup & driving lag!
    this.interiors = null;
  }

  /**
   * Merges static non-moving city meshes that ALREADY share the exact same Material instance
   * (marble stays marble, concrete stays concrete, glass stays glass, etc.) — cuts ~986 draw calls down to ~35
   * with ZERO visual or gameplay change!
   */
  _mergeStaticCityByMaterial() {
    const lotGroups = new Set(this.parkingLots.map((l) => l.group));
    const holidayGroups = new Set(Object.values(this.holidayDecor));
    const buckets = new Map();
    const toRemove = [];

    const isAnimatedDoorLeaf = (obj) => {
      let cur = obj;
      while (cur) {
        if (cur.userData && cur.userData.isAnimatedDoorLeaf) return true;
        cur = cur.parent;
      }
      return false;
    };

    const visit = (root) => {
      root.updateMatrixWorld(true);
      root.traverse((obj) => {
        if (lotGroups.has(obj) || holidayGroups.has(obj) || isAnimatedDoorLeaf(obj)) return;
        if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh) return;
        if (obj.children && obj.children.length > 0) return; // Never remove a mesh that parents other visible meshes!
        const mat = obj.material;
        if (!mat || Array.isArray(mat)) return;

        let bucket = buckets.get(mat);
        if (!bucket) {
          bucket = { meshes: [], recv: false };
          buckets.set(mat, bucket);
        }
        bucket.meshes.push(obj);
        if (obj.receiveShadow) bucket.recv = true;
      });
    };

    for (const child of this.scene.children) {
      if (this._preExistingSceneChildren.has(child)) continue;
      if (lotGroups.has(child) || holidayGroups.has(child)) continue;
      visit(child);
    }

    for (const [mat, bucket] of buckets.entries()) {
      if (bucket.meshes.length < 2) continue;
      const geos = [];
      for (const m of bucket.meshes) {
        if (!m.geometry || !m.geometry.attributes || !m.geometry.attributes.position) continue;
        const g = m.geometry.clone();
        g.applyMatrix4(m.matrixWorld);
        geos.push(g);
        toRemove.push(m);
      }
      const mergedGeo = mergeGeosSimple(geos);
      for (const g of geos) g.dispose();
      if (!mergedGeo) continue;

      const mergedMesh = new THREE.Mesh(mergedGeo, mat);
      mergedMesh.receiveShadow = bucket.recv;
      mergedMesh.matrixAutoUpdate = false;
      mergedMesh.updateMatrix();
      this.scene.add(mergedMesh);
    }

    for (const m of toRemove) {
      if (m.parent) m.parent.remove(m);
    }

    // Internally merge each toggleable seasonal holiday plaza group by material (only ~5 draw calls per active holiday!)
    for (const grp of holidayGroups) {
      const spriteSkip = new Set();
      grp.traverse((o) => {
        if (o.isSprite) spriteSkip.add(o);
      });
      mergeGroupMeshesByMaterial(grp, spriteSkip, false, false);
    }

    // Freeze static matrices on all remaining static city meshes & InstancedMeshes (keep animated swinging doors live!)
    for (const child of this.scene.children) {
      if (this._preExistingSceneChildren.has(child) || lotGroups.has(child)) continue;
      child.traverse((o) => {
        if (o.isSprite || isAnimatedDoorLeaf(o)) return;
        o.matrixAutoUpdate = false;
        o.updateMatrix();
      });
    }
    this._preExistingSceneChildren = null;
  }

  _getWreathTexture(id) {
    if (!this.wreathTextures) this.wreathTextures = {};
    if (!this.wreathTextures[id]) {
      this.wreathTextures[id] = id === 'christmas'
        ? createHyperChristmasWreathTexture()
        : createSeasonalWreathTexture(id);
    }
    return this.wreathTextures[id];
  }

  /**
   * Builds a single lightweight reusable 3D weather particle system (1 draw call!) for Winter snow,
   * Spring blossom petals, Summer fireflies, and Fall swirling autumn leaves.
   */
  _buildSeasonalParticles() {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 90;
      positions[i * 3 + 1] = Math.random() * 26;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
      phases[i] = Math.random() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: createGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)'),
      size: 0.72,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    this.seasonParticles = new THREE.Points(geo, mat);
    this.seasonParticles.frustumCulled = false;
    this.seasonParticles.visible = false;
    this.seasonParticlePhases = phases;
    this.scene.add(this.seasonParticles);
  }

  /**
   * Lazily builds & internally merges any of the 12 Monthly Holiday Plaza Displays the first time it's activated!
   * Only ~5 draw calls per active holiday -> keeps locked 60 FPS!
   */
  _ensureHolidayPlazaGroup(id) {
    if (this.holidayDecor[id]) return this.holidayDecor[id];

    const grp = new THREE.Group();
    grp.position.set(0, 0.04, 0);
    const corners = this.plazaHolidayCorners || [];

    // Lazy shared materials per holiday
    if (id === 'christmas') {
      const baubleMats = [this.wreathBaubleRedMat, this.wreathGoldMat, this.wreathBaubleSilverMat];
      const tiers = [
        { y: 1.35, nBoughs: 12, len: 2.35, w: 1.55, tilt: 1.16, rGarland: 1.92, rOrb: 2.02 },
        { y: 2.45, nBoughs: 11, len: 1.98, w: 1.35, tilt: 1.08, rGarland: 1.56, rOrb: 1.66 },
        { y: 3.55, nBoughs: 10, len: 1.58, w: 1.12, tilt: 0.98, rGarland: 1.20, rOrb: 1.28 },
        { y: 4.60, nBoughs: 8,  len: 1.18, w: 0.88, tilt: 0.86, rGarland: 0.84, rOrb: 0.90 },
        { y: 5.55, nBoughs: 6,  len: 0.82, w: 0.64, tilt: 0.66, rGarland: 0.48, rOrb: 0.52 }
      ];
      for (const { cx, cz } of corners) {
        const tree = new THREE.Group();
        tree.position.set(cx, 0.36, cz);
        const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.95, 0.12, 16), this.wreathRibbonMat);
        skirt.position.y = 0.06;
        tree.add(skirt);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.36, 5.4, 8), this.oakBarkMat);
        trunk.position.y = 2.7;
        tree.add(trunk);
        for (let ti = 0; ti < tiers.length; ti++) {
          const td = tiers[ti];
          for (let k = 0; k < td.nBoughs; k++) {
            const ang = (k / td.nBoughs) * Math.PI * 2 + ti * 0.42;
            const bough = new THREE.Mesh(this.pineBoughGeo, this.pineBoughMat);
            bough.position.set(0, td.y, 0);
            bough.rotation.order = 'YXZ';
            bough.rotation.y = ang;
            bough.rotation.x = td.tilt + ((k % 2) * 0.10 - 0.05);
            bough.scale.set(td.w, td.len, 1.0);
            tree.add(bough);
            if (k % 2 === 0) {
              const orb = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 8), baubleMats[(k + ti) % 3]);
              orb.position.set(Math.sin(ang) * td.rOrb, td.y - 0.14, Math.cos(ang) * td.rOrb);
              tree.add(orb);
            } else {
              const led = new THREE.Mesh(new THREE.SphereGeometry(0.052, 6, 6), this.wreathLedMat);
              led.position.set(Math.sin(ang) * (td.rOrb * 0.92), td.y + 0.08, Math.cos(ang) * (td.rOrb * 0.92));
              tree.add(led);
            }
          }
          const garland = new THREE.Mesh(new THREE.TorusGeometry(td.rGarland, 0.036, 6, 20), this.wreathGoldMat);
          garland.rotation.x = Math.PI / 2 + 0.08 * (ti % 2 === 0 ? 1 : -1);
          garland.position.y = td.y - 0.05;
          tree.add(garland);
        }
        for (let k = 0; k < 4; k++) {
          const topSprig = new THREE.Mesh(this.pineBoughGeo, this.pineBoughMat);
          topSprig.position.set(0, 6.1, 0);
          topSprig.rotation.y = (k / 4) * Math.PI * 2;
          topSprig.rotation.x = 0.24;
          topSprig.scale.set(0.55, 0.95, 1.0);
          tree.add(topSprig);
        }
        for (const r of [0, Math.PI / 4]) {
          const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), this.wreathStarMat);
          st.position.y = 7.12;
          st.rotation.y = r;
          st.scale.set(1.0, 1.25, 0.45);
          tree.add(st);
        }
        const starHalo = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: this.amberGlowTex, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        starHalo.scale.set(2.4, 2.4, 1);
        starHalo.position.set(0, 7.12, 0);
        tree.add(starHalo);
        for (const [gx, gz, gw, gh, gd, bMat, rMat, ry] of [
          [1.05, 0.85, 0.62, 0.46, 0.56, this.wreathRibbonMat, this.wreathGoldMat, 0.35],
          [-1.08, 0.72, 0.56, 0.52, 0.52, this.wreathPineMat, this.wreathBaubleSilverMat, -0.45],
          [0.12, -1.18, 0.68, 0.42, 0.58, this.wreathGoldMat, this.wreathRibbonMat, 0.18]
        ]) {
          const gift = new THREE.Group();
          gift.position.set(gx, 0.10 + gh * 0.5, gz);
          gift.rotation.y = ry;
          gift.add(new THREE.Mesh(new THREE.BoxGeometry(gw, gh, gd), bMat));
          gift.add(new THREE.Mesh(new THREE.BoxGeometry(gw + 0.02, gh + 0.02, 0.08), rMat));
          gift.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, gh + 0.02, gd + 0.02), rMat));
          for (const bs of [-1, 1]) {
            const bowLoop = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 6, 10), rMat);
            bowLoop.position.set(bs * 0.08, gh * 0.5 + 0.05, 0);
            bowLoop.rotation.z = bs * 0.4;
            gift.add(bowLoop);
          }
          tree.add(gift);
        }
        grp.add(tree);
      }
    } else if (id === 'thanksgiving') {
      const hayMat = new THREE.MeshStandardMaterial({ color: 0xd6a648, roughness: 0.92, metalness: 0.02 });
      const pumpkinMat = new THREE.MeshStandardMaterial({ color: 0xe66212, roughness: 0.44, metalness: 0.06 });
      const creamPumpkinMat = new THREE.MeshStandardMaterial({ color: 0xf0ddc0, roughness: 0.52, metalness: 0.04 });
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x3a4d1e, roughness: 0.88 });
      const autumnLeafMat = new THREE.MeshStandardMaterial({ map: this.leafCanopyMat.map, color: 0xff7b24, alphaTest: 0.36, roughness: 0.78, side: THREE.DoubleSide });
      for (const { cx, cz, rot } of corners) {
        const tg = new THREE.Group();
        tg.position.set(cx, 0.36, cz);
        tg.rotation.y = rot;
        const maple = new THREE.Group();
        maple.position.set(0, 0, -0.45);
        maple.add(new THREE.Mesh(this._oakGeoCache.barkGeo, this.oakBarkMat));
        maple.add(new THREE.Mesh(this._oakGeoCache.leafGeo, autumnLeafMat));
        maple.scale.setScalar(0.92);
        tg.add(maple);
        for (const [hx, hy, hz, ry] of [[-0.95, 0.42, 0.72, 0.18], [0.95, 0.42, 0.70, -0.22], [0.0, 0.42, 1.05, 0.04], [0.0, 1.18, 0.85, 0.12]]) {
          const bale = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.78, 0.84), hayMat);
          bale.position.set(hx, hy, hz);
          bale.rotation.y = ry;
          tg.add(bale);
        }
        const addP = (px, py, pz, r, mat) => {
          const p = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), mat);
          p.scale.set(1.16, 0.82, 1.16);
          p.position.set(px, py + r * 0.74, pz);
          tg.add(p);
          const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, r * 0.55, 6), stemMat);
          st.position.set(px, py + r * 1.55, pz);
          st.rotation.z = 0.25;
          tg.add(st);
        };
        addP(0, 1.56, 0.85, 0.56, pumpkinMat);
        addP(-1.20, 0.80, 0.72, 0.36, creamPumpkinMat);
        addP(1.18, 0.80, 0.70, 0.38, pumpkinMat);
        addP(-0.65, 0.0, 1.62, 0.40, pumpkinMat);
        addP(0.68, 0.0, 1.58, 0.34, creamPumpkinMat);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.amberGlowTex, transparent: true, opacity: 0.70, blending: THREE.AdditiveBlending, depthWrite: false }));
        halo.scale.set(2.8, 2.8, 1);
        halo.position.set(0, 2.5, 0.85);
        tg.add(halo);
        grp.add(tg);
      }
    } else if (id === 'easter') {
      const eggMainMat = new THREE.MeshStandardMaterial({ map: createEasterEggTexture('#5ad8ff', '#ff78b8', '#ffeb5c'), roughness: 0.20, metalness: 0.18 });
      const eggPinkMat = new THREE.MeshStandardMaterial({ map: createEasterEggTexture('#ff94cc', '#fff07c', '#7cf0a8'), roughness: 0.22, metalness: 0.16 });
      const eggMintMat = new THREE.MeshStandardMaterial({ map: createEasterEggTexture('#82f0aa', '#66d0ff', '#ff8ec4'), roughness: 0.22, metalness: 0.16 });
      const bunnyWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfafcff, roughness: 0.32, metalness: 0.10 });
      const bunnyPinkMat = new THREE.MeshStandardMaterial({ color: 0xff8ec4, roughness: 0.36, metalness: 0.06 });
      for (const { cx, cz, rot } of corners) {
        const eg = new THREE.Group();
        eg.position.set(cx, 0.36, cz);
        eg.rotation.y = rot;
        const basePed = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.98, 0.28, 16), this.marbleMat);
        basePed.position.y = 0.14;
        eg.add(basePed);
        const bigEgg = new THREE.Mesh(new THREE.SphereGeometry(1.18, 16, 14), eggMainMat);
        bigEgg.scale.set(0.86, 1.38, 0.86);
        bigEgg.position.set(-0.32, 1.72, -0.20);
        bigEgg.rotation.z = 0.08;
        eg.add(bigEgg);
        const eggL = new THREE.Mesh(new THREE.SphereGeometry(0.66, 12, 12), eggPinkMat);
        eggL.scale.set(0.86, 1.32, 0.86);
        eggL.position.set(-1.18, 1.04, 0.78);
        eggL.rotation.z = 0.16;
        eg.add(eggL);
        const eggR = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 12), eggMintMat);
        eggR.scale.set(0.86, 1.32, 0.86);
        eggR.position.set(0.10, 0.92, 1.10);
        eggR.rotation.z = -0.14;
        eg.add(eggR);
        const bx = 0.96, bz = 0.42;
        const bBody = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), bunnyWhiteMat);
        bBody.scale.set(0.95, 1.18, 0.95);
        bBody.position.set(bx, 0.86, bz);
        eg.add(bBody);
        const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.40, 12, 10), bunnyWhiteMat);
        bHead.position.set(bx, 1.66, bz + 0.08);
        eg.add(bHead);
        const bTail = new THREE.Mesh(new THREE.SphereGeometry(0.20, 8, 8), bunnyWhiteMat);
        bTail.position.set(bx, 0.62, bz - 0.50);
        eg.add(bTail);
        const bNose = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), bunnyPinkMat);
        bNose.position.set(bx, 1.66, bz + 0.47);
        eg.add(bNose);
        for (const es of [-1, 1]) {
          const earOut = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), bunnyWhiteMat);
          earOut.scale.set(0.70, 3.0, 0.48);
          earOut.position.set(bx + es * 0.19, 2.34, bz + 0.04);
          earOut.rotation.z = -es * 0.16;
          eg.add(earOut);
          const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), bunnyPinkMat);
          earIn.scale.set(0.55, 2.4, 0.35);
          earIn.position.set(bx + es * 0.19, 2.32, bz + 0.09);
          earIn.rotation.z = -es * 0.16;
          eg.add(earIn);
        }
        grp.add(eg);
      }
    } else if (id === 'halloween') {
      const pumpkinMat = new THREE.MeshStandardMaterial({ color: 0xe66212, roughness: 0.44, metalness: 0.06 });
      const spookyBarkMat = new THREE.MeshStandardMaterial({ color: 0x1e1824, roughness: 0.94 });
      const jackGlowMat = new THREE.MeshStandardMaterial({ color: 0xffdc52, emissive: 0xff8800, emissiveIntensity: 3.8, roughness: 0.14 });
      const ghostPurpleMat = new THREE.MeshStandardMaterial({ color: 0xc266ff, emissive: 0x9922ff, emissiveIntensity: 3.4, roughness: 0.16 });
      const purpleGlowTex = createGlowTexture('rgba(190,82,255,1)', 'rgba(190,82,255,0)');
      for (const { cx, cz, rot } of corners) {
        const hg = new THREE.Group();
        hg.position.set(cx, 0.36, cz);
        hg.rotation.y = rot;
        const deadTree = new THREE.Mesh(this._oakGeoCache.barkGeo, spookyBarkMat);
        deadTree.position.set(0, 0, -0.50);
        deadTree.scale.set(1.15, 1.25, 1.15);
        hg.add(deadTree);
        for (const [lx, ly, lz, lMat] of [[-1.05, 4.2, -0.15, ghostPurpleMat], [1.08, 4.3, -0.75, jackGlowMat], [0.05, 4.8, 0.30, ghostPurpleMat]]) {
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), lMat);
          orb.position.set(lx, ly, lz);
          hg.add(orb);
        }
        const addJack = (jx, jy, jz, r, ry = 0) => {
          const jg = new THREE.Group();
          jg.position.set(jx, jy + r * 0.78, jz);
          jg.rotation.y = ry;
          const body = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), pumpkinMat);
          body.scale.set(1.16, 0.84, 1.12);
          jg.add(body);
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.14, r * 0.50, 6), spookyBarkMat);
          stem.position.y = r * 0.94;
          stem.rotation.z = 0.24;
          jg.add(stem);
          for (const ex of [-r * 0.36, r * 0.36]) {
            const eye = new THREE.Mesh(new THREE.ConeGeometry(r * 0.17, r * 0.28, 3), jackGlowMat);
            eye.position.set(ex, r * 0.18, r * 1.06);
            jg.add(eye);
          }
          const grin = new THREE.Mesh(new THREE.BoxGeometry(r * 0.82, r * 0.18, r * 0.10), jackGlowMat);
          grin.position.set(0, -r * 0.24, r * 1.06);
          jg.add(grin);
          hg.add(jg);
        };
        addJack(0, 0, 0.55, 1.08, 0);
        addJack(-1.30, 0, 0.98, 0.56, 0.38);
        addJack(1.28, 0, 0.95, 0.62, -0.35);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: purpleGlowTex, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
        halo.scale.set(3.4, 3.4, 1);
        halo.position.set(0, 2.2, 0.55);
        hg.add(halo);
        grp.add(hg);
      }
    } else if (id === 'newyear') {
      const midnightMat = new THREE.MeshStandardMaterial({ color: 0x16203c, roughness: 0.25, metalness: 0.72 });
      const discoMat = new THREE.MeshStandardMaterial({ color: 0xfff0b0, emissive: 0xffc832, emissiveIntensity: 1.4, roughness: 0.08, metalness: 0.96 });
      const silverMat = new THREE.MeshStandardMaterial({ color: 0xeef4ff, roughness: 0.10, metalness: 0.96 });
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.85, 0.65, 16), midnightMat);
        ped.position.y = 0.32;
        g.add(ped);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 5.2, 10), this.wreathGoldMat);
        pole.position.y = 3.1;
        g.add(pole);
        const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), discoMat);
        ball.position.y = 5.8;
        g.add(ball);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.07, 8, 24), silverMat);
        ring.position.y = 5.8;
        ring.rotation.x = 0.55;
        g.add(ring);
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          const burst = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), k % 2 === 0 ? this.wreathStarMat : silverMat);
          burst.position.set(Math.cos(a) * 1.45, 2.6 + (k % 3) * 0.9, Math.sin(a) * 1.45);
          g.add(burst);
        }
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.amberGlowTex, transparent: true, opacity: 0.80, blending: THREE.AdditiveBlending, depthWrite: false }));
        halo.scale.set(3.8, 3.8, 1);
        halo.position.set(0, 5.8, 0);
        g.add(halo);
        grp.add(g);
      }
    } else if (id === 'valentines') {
      const heartMat = new THREE.MeshStandardMaterial({ color: 0xe8144e, emissive: 0x8a082c, emissiveIntensity: 0.85, roughness: 0.20, metalness: 0.25 });
      const rosePinkMat = new THREE.MeshStandardMaterial({ color: 0xff88b8, roughness: 0.35, metalness: 0.12 });
      const pinkGlowTex = createGlowTexture('rgba(255,75,140,1)', 'rgba(255,75,140,0)');
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.9, 0.45, 16), this.marbleMat);
        ped.position.y = 0.22;
        g.add(ped);
        // Giant sculpted 3D crimson heart monument!
        for (const s of [-1, 1]) {
          const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 12), heartMat);
          lobe.position.set(s * 0.68, 3.15, 0);
          g.add(lobe);
        }
        const tip = new THREE.Mesh(new THREE.ConeGeometry(1.42, 2.25, 12), heartMat);
        tip.rotation.x = Math.PI;
        tip.position.set(0, 1.85, 0);
        g.add(tip);
        const arch = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.14, 8, 24, Math.PI), rosePinkMat);
        arch.position.set(0, 0.45, -0.35);
        g.add(arch);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: pinkGlowTex, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
        halo.scale.set(3.6, 3.6, 1);
        halo.position.set(0, 2.9, 0.2);
        g.add(halo);
        grp.add(g);
      }
    } else if (id === 'stpatricks') {
      const potMat = new THREE.MeshStandardMaterial({ color: 0x161a20, roughness: 0.55, metalness: 0.70 });
      const shamrockMat = new THREE.MeshStandardMaterial({ color: 0x18c852, emissive: 0x0a5a24, emissiveIntensity: 0.65, roughness: 0.32 });
      const rainbowHex = [0xff2a38, 0xff8c1a, 0xffdf2b, 0x22d866, 0x2a88ff, 0x9b4dff];
      const rainbowMats = rainbowHex.map((hex) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.55, roughness: 0.25 }));
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        // 6-band glowing rainbow arch
        rainbowMats.forEach((rm, idx) => {
          const band = new THREE.Mesh(new THREE.TorusGeometry(2.35 - idx * 0.16, 0.085, 6, 22, Math.PI), rm);
          band.position.set(0, 0.5, -0.3);
          g.add(band);
        });
        // Cast-iron pot overflowing with 24K gold coins!
        const pot = new THREE.Mesh(new THREE.SphereGeometry(0.92, 12, 10), potMat);
        pot.scale.set(1.0, 0.78, 1.0);
        pot.position.set(0, 0.72, 0.45);
        g.add(pot);
        const goldHeap = new THREE.Mesh(new THREE.SphereGeometry(0.76, 10, 8), this.wreathGoldMat);
        goldHeap.scale.set(1.0, 0.48, 1.0);
        goldHeap.position.set(0, 1.32, 0.45);
        g.add(goldHeap);
        // Giant glowing shamrock emblem behind pot
        for (let k = 0; k < 3; k++) {
          const a = (k / 3) * Math.PI * 2 + Math.PI / 6;
          const lf = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), shamrockMat);
          lf.scale.set(1.0, 1.0, 0.45);
          lf.position.set(Math.cos(a) * 0.44, 3.6 + Math.sin(a) * 0.42, -0.3);
          g.add(lf);
        }
        grp.add(g);
      }
    } else if (id === 'blossom') {
      const sakuraLeafMat = new THREE.MeshStandardMaterial({ map: this.leafCanopyMat.map, color: 0xffa0d0, alphaTest: 0.36, roughness: 0.72, side: THREE.DoubleSide });
      const pinkMat = new THREE.MeshStandardMaterial({ color: 0xff8ec8, roughness: 0.36 });
      const lanternMat = new THREE.MeshStandardMaterial({ color: 0xffe4f0, emissive: 0xff78b8, emissiveIntensity: 2.2, roughness: 0.25 });
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        const sakura = new THREE.Group();
        sakura.add(new THREE.Mesh(this._oakGeoCache.barkGeo, this.oakBarkMat));
        sakura.add(new THREE.Mesh(this._oakGeoCache.leafGeo, sakuraLeafMat));
        sakura.scale.setScalar(1.05);
        g.add(sakura);
        const arch = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.12, 8, 22, Math.PI), pinkMat);
        arch.position.set(0, 0.3, 0.85);
        g.add(arch);
        for (const sx of [-1.2, 1.2]) {
          const lan = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), lanternMat);
          lan.position.set(sx, 2.1, 0.85);
          g.add(lan);
        }
        grp.add(g);
      }
    } else if (id === 'solstice') {
      const sunMat = new THREE.MeshStandardMaterial({ color: 0xffe048, emissive: 0xff9810, emissiveIntensity: 2.2, roughness: 0.16 });
      const sandMat = new THREE.MeshStandardMaterial({ color: 0xe6c88a, roughness: 0.82 });
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.7, 1.4, 12), sandMat);
        ped.position.y = 0.7;
        g.add(ped);
        const sun = new THREE.Mesh(new THREE.SphereGeometry(1.05, 14, 12), sunMat);
        sun.position.y = 3.6;
        g.add(sun);
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          const ray = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.95, 6), sunMat);
          ray.position.set(Math.cos(a) * 1.45, 3.6 + Math.sin(a) * 1.45, 0);
          ray.rotation.z = a - Math.PI / 2;
          g.add(ray);
        }
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.amberGlowTex, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false }));
        halo.scale.set(4.2, 4.2, 1);
        halo.position.set(0, 3.6, 0);
        g.add(halo);
        grp.add(g);
      }
    } else if (id === 'july4th') {
      const blueMat = new THREE.MeshStandardMaterial({ color: 0x1848c8, emissive: 0x0c2478, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.45 });
      const redMat = new THREE.MeshStandardMaterial({ color: 0xe61c2e, emissive: 0x8a0a16, emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.35 });
      const whiteGlowMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xc8e4ff, emissiveIntensity: 2.2, roughness: 0.16 });
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        const b1 = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.85, 0.7, 14), blueMat);
        b1.position.y = 0.35;
        g.add(b1);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 3.2, 12), redMat);
        col.position.y = 2.2;
        g.add(col);
        for (const r of [0, Math.PI / 4]) {
          const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), whiteGlowMat);
          star.position.y = 4.6;
          star.rotation.y = r;
          star.scale.set(1.0, 1.25, 0.45);
          g.add(star);
        }
        for (const [rx, rz, m] of [[-1.15, 0.7, redMat], [1.15, 0.7, blueMat]]) {
          const rocket = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.6, 8), m);
          rocket.position.set(rx, 1.5, rz);
          g.add(rocket);
          const cone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 8), whiteGlowMat);
          cone.position.set(rx, 2.55, rz);
          g.add(cone);
        }
        grp.add(g);
      }
    } else if (id === 'beachbash') {
      const sandMat = new THREE.MeshStandardMaterial({ color: 0xe8cc88, roughness: 0.90 });
      const aquaMat = new THREE.MeshStandardMaterial({ color: 0x08d4d8, roughness: 0.28 });
      const coralMat = new THREE.MeshStandardMaterial({ color: 0xff6248, roughness: 0.32 });
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        // Multi-tower giant beach sandcastle!
        const keep = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 2.2), sandMat);
        keep.position.y = 0.8;
        g.add(keep);
        for (const [tx, tz, th, fMat] of [[-1.0, -1.0, 2.4, aquaMat], [1.0, -1.0, 2.4, coralMat], [-1.0, 1.0, 2.1, coralMat], [1.0, 1.0, 2.1, aquaMat], [0, 0, 3.2, this.wreathGoldMat]]) {
          const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.46, th, 10), sandMat);
          tw.position.set(tx, th * 0.5, tz);
          g.add(tw);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.75, 10), fMat);
          roof.position.set(tx, th + 0.36, tz);
          g.add(roof);
        }
        // Colorful striped beach umbrella beside the sandcastle
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.0, 6), this.woodMat);
        pole.position.set(1.45, 1.5, 0.85);
        pole.rotation.z = -0.18;
        g.add(pole);
        const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.55, 10), aquaMat);
        canopy.position.set(1.70, 2.95, 0.85);
        canopy.rotation.z = -0.18;
        g.add(canopy);
        grp.add(g);
      }
    } else if (id === 'harvestfair') {
      const appleMat = new THREE.MeshStandardMaterial({ color: 0xd81828, roughness: 0.18, metalness: 0.16 });
      const leafGreenMat = new THREE.MeshStandardMaterial({ color: 0x38b848, roughness: 0.55 });
      const balCols = [0xff3b52, 0xffd24d, 0x38a8ff, 0x44e078];
      const balMats = balCols.map((hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.22, metalness: 0.12 }));
      for (const { cx, cz, rot } of corners) {
        const g = new THREE.Group();
        g.position.set(cx, 0.36, cz);
        g.rotation.y = rot;
        const booth = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, 0.9, 14), this.woodMat);
        booth.position.y = 0.45;
        g.add(booth);
        const giantApple = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 12), appleMat);
        giantApple.scale.set(1.06, 0.94, 1.06);
        giantApple.position.y = 1.95;
        g.add(giantApple);
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.42), leafGreenMat);
        leaf.position.set(0.35, 3.15, 0);
        leaf.rotation.z = 0.38;
        g.add(leaf);
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + 0.4;
          const bx = Math.cos(a) * 1.45;
          const bz = Math.sin(a) * 1.45;
          const string = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.2, 4), this.steelMat);
          string.position.set(bx, 2.5, bz);
          g.add(string);
          const bal = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 10), balMats[k]);
          bal.scale.set(0.92, 1.15, 0.92);
          bal.position.set(bx, 4.35 + (k % 2) * 0.4, bz);
          g.add(bal);
        }
        grp.add(g);
      }
    }

    // Internally merge static meshes by material so each active monthly holiday is only ~4-6 draw calls!
    const spriteSkip = new Set();
    grp.traverse((o) => {
      if (o.isSprite) spriteSkip.add(o);
    });
    mergeGroupMeshesByMaterial(grp, spriteSkip, false, false);
    grp.traverse((o) => {
      if (o.isSprite) return;
      o.matrixAutoUpdate = false;
      o.updateMatrix();
    });

    this.scene.add(grp);
    this.holidayDecor[id] = grp;
    return grp;
  }

  /**
   * Instantly activates or deactivates ANY of the 12 Monthly Holidays & 4 Seasons
   * (door wreaths, plaza displays, solid colliders, seasonal snow/petals/fireflies/leaves & park foliage!)
   * live with ZERO reload and locked 60 FPS!
   */
  setHolidayEvents(ev, preferredTheme = null) {
    this.activeEvents = { ...(ev || {}) };

    const monthlyIds = MONTHLY_EVENT_DEFS.map((d) => d.id);
    const seasonalIds = SEASONAL_EVENT_DEFS.map((d) => d.id);

    let anyMonthly = false;
    for (const id of monthlyIds) {
      const on = !!this.activeEvents[id];
      if (on) {
        anyMonthly = true;
        const grp = this._ensureHolidayPlazaGroup(id);
        grp.visible = true;
      } else if (this.holidayDecor[id]) {
        this.holidayDecor[id].visible = false;
      }
    }

    // Update all 90 swinging entrance door wreaths live (1 InstancedMesh draw call!)
    if (this.instDoorWreath && this.wreathCardMat) {
      this.instDoorWreath.visible = anyMonthly;
      if (anyMonthly) {
        let theme = preferredTheme && monthlyIds.includes(preferredTheme) && this.activeEvents[preferredTheme] ? preferredTheme : null;
        if (!theme) {
          for (const id of monthlyIds) {
            if (this.activeEvents[id]) {
              theme = id;
              break;
            }
          }
        }
        if (theme) {
          const tex = this._getWreathTexture(theme);
          if (tex && this.wreathCardMat.map !== tex) {
            this.wreathCardMat.map = tex;
            this.wreathCardMat.needsUpdate = true;
          }
        }
      }
    }

    // Toggle the 4 plaza holiday corner colliders so you NEVER phase through active displays & NEVER hit invisible air when off!
    if (this.holidayColliderBoxes && this.holidayColliderBoxes.length > 0) {
      const set = new Set(this.holidayColliderBoxes);
      this.worldColliders = this.worldColliders.filter((b) => !set.has(b));
      if (anyMonthly) {
        for (const box of this.holidayColliderBoxes) {
          this.worldColliders.push(box);
        }
      }
    }

    // Apply active Season (Winter / Spring / Summer / Fall) park atmosphere & lightweight weather particles!
    let activeSeason = preferredTheme && seasonalIds.includes(preferredTheme) && this.activeEvents[preferredTheme] ? preferredTheme : null;
    if (!activeSeason) {
      for (const sid of seasonalIds) {
        if (this.activeEvents[sid]) {
          activeSeason = sid;
          break;
        }
      }
    }
    this.activeSeasonId = activeSeason;

    const seasonStyles = {
      winter: { grass: 0xdceeff, hedge: 0xa2c4d4, leaves: 0xc2d8e8, partColor: 0xffffff, partSize: 0.72, partOpacity: 0.88 },
      spring: { grass: 0x9ef08c, hedge: 0x8ae088, leaves: 0xffd6e8, partColor: 0xffb4d8, partSize: 0.68, partOpacity: 0.84 },
      summer: { grass: 0xb0f078, hedge: 0x9ae072, leaves: 0xffffff, partColor: 0xffe468, partSize: 0.56, partOpacity: 0.78 },
      fall:   { grass: 0xd8b86a, hedge: 0xc07e46, leaves: 0xff8432, partColor: 0xff7824, partSize: 0.78, partOpacity: 0.88 }
    };
    const st = activeSeason ? seasonStyles[activeSeason] : null;
    if (this.grassMat) this.grassMat.color.setHex(st ? st.grass : 0xffffff);
    if (this.hedgeMat) this.hedgeMat.color.setHex(st ? st.hedge : 0xffffff);
    if (this.leafCanopyMat) this.leafCanopyMat.color.setHex(st ? st.leaves : 0xffffff);
    if (this.seasonParticles) {
      this.seasonParticles.visible = !!st;
      if (st) {
        this.seasonParticles.material.color.setHex(st.partColor);
        this.seasonParticles.material.size = st.partSize;
        this.seasonParticles.material.opacity = st.partOpacity;
      }
    }
  }

  setInteriorsVisible(visible) {
    if (visible && !this.interiors) {
      this.interiors = buildCityInteriors(this.scene, this.extraInteriorBuildings, this.exteriorDoors);
    }
    if (this.interiors) {
      this.interiors.visible = !!visible;
    }
    // Toggle see-through exterior window glass & storefront doors when interiors are active (On-Foot/Spectate),
    // while keeping crisp sky-blue reflective architectural glass (NEVER black, NEVER blown-out white!) in Car Mode!
    if (this.extWindowGlassMat) {
      const wantTrans = !!visible;
      if (this.extWindowGlassMat.transparent !== wantTrans) {
        this.extWindowGlassMat.transparent = wantTrans;
        this.extWindowGlassMat.opacity = wantTrans ? 0.44 : 1.0;
        this.extWindowGlassMat.depthWrite = !wantTrans;
        this.extWindowGlassMat.color.setHex(wantTrans ? 0xaad6f5 : 0x6ea8dc);
        this.extWindowGlassMat.emissive.setHex(wantTrans ? 0x101e2e : 0x3a5c80);
        this.extWindowGlassMat.emissiveIntensity = wantTrans ? 0.14 : 0.56;
        this.extWindowGlassMat.roughness = wantTrans ? 0.08 : 0.16;
        this.extWindowGlassMat.metalness = wantTrans ? 0.30 : 0.38;
        this.extWindowGlassMat.needsUpdate = true;
      }
    }
    if (this.doorGlassMat) {
      const wantTrans = !!visible;
      if (this.doorGlassMat.transparent !== wantTrans) {
        this.doorGlassMat.transparent = wantTrans;
        this.doorGlassMat.opacity = wantTrans ? 0.46 : 1.0;
        this.doorGlassMat.depthWrite = !wantTrans;
        this.doorGlassMat.color.setHex(wantTrans ? 0xaad6f5 : 0x72acdf);
        this.doorGlassMat.emissive.setHex(wantTrans ? 0x101e2e : 0x3e6288);
        this.doorGlassMat.emissiveIntensity = wantTrans ? 0.14 : 0.58;
        this.doorGlassMat.roughness = wantTrans ? 0.08 : 0.16;
        this.doorGlassMat.metalness = wantTrans ? 0.30 : 0.38;
        this.doorGlassMat.needsUpdate = true;
      }
    }
  }

  getInteriorNav() {
    if (!this.interiors) {
      this.interiors = buildCityInteriors(this.scene, this.extraInteriorBuildings, this.exteriorDoors);
    }
    return this.interiors ? this.interiors.userData.nav : null;
  }

  _addWorldBox(cx, minY, cz, w, h, d, jumpable = false) {
    this.worldColliders.push({
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minY,
      maxY: minY + h,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      jumpable
    });
  }

  /**
   * Distance-culls interior building groups (110m radius) AND per-building interactive curtain panels (48m radius) for locked 60 FPS!
   */
  updateInteriors(camX, camZ) {
    if (!this.interiors || !this.interiors.visible) return;
    const maxDistSq = 110 * 110;
    const curtDistSq = 48 * 48;
    for (const grp of this.interiors.children) {
      const cx = grp.userData.cx ?? grp.position.x;
      const cz = grp.userData.cz ?? grp.position.z;
      const dx = cx - camX;
      const dz = cz - camZ;
      const dSq = dx * dx + dz * dz;
      grp.visible = dSq <= maxDistSq;
      if (grp.visible && grp.userData.curtainGroup) {
        grp.userData.curtainGroup.visible = dSq <= curtDistSq;
      }
    }
  }

  /**
   * Swings the nearest exterior double entrance door wide open (and auto-closes smoothly after you walk through!)
   */
  triggerExteriorDoor(wx, wz, holdSeconds = 1.45) {
    let best = null;
    let bestD = 999;
    for (const ed of this.exteriorDoors) {
      if (ed.leafIdxL === undefined) continue;
      const d = Math.hypot(ed.x - wx, ed.z - wz);
      if (d < bestD && d < 5.5) {
        bestD = d;
        best = ed;
      }
    }
    if (best) {
      best.targetAngle = 1.42;
      best.closeTimer = holdSeconds;
    }
    return best;
  }

  _initMaterials() {
    this.roadMaps = createRoadPBRMaps();
    for (const tex of [this.roadMaps.map, this.roadMaps.bumpMap, this.roadMaps.roughnessMap]) {
      tex.repeat.set(1, 6.2);
    }
    this.roadMat = new THREE.MeshStandardMaterial({
      map: this.roadMaps.map,
      bumpMap: this.roadMaps.bumpMap,
      bumpScale: 0.08,
      roughnessMap: this.roadMaps.roughnessMap,
      roughness: 0.92,
      metalness: 0.14
    });

    this.interMat = new THREE.MeshStandardMaterial({
      map: this._createIntersectionTexture(),
      roughness: 0.68,
      metalness: 0.12
    });

    this.sidewalkTex = createSidewalkTexture();
    this.sidewalkTex.repeat.set(6, 6);
    this.sidewalkMat = new THREE.MeshStandardMaterial({ map: this.sidewalkTex, roughness: 0.86, metalness: 0.05 });

    this.concreteTex = createConcreteTexture();
    this.concreteTex.repeat.set(8, 1);
    this.concreteMat = new THREE.MeshStandardMaterial({ map: this.concreteTex, roughness: 0.88, metalness: 0.05 });

    this.marbleTex = createMarbleStoneTexture('#ded8cc');
    this.marbleMat = new THREE.MeshStandardMaterial({
      map: this.marbleTex,
      bumpMap: this.marbleTex,
      bumpScale: 0.06,
      roughness: 0.38,
      metalness: 0.08
    });
    this.darkMarbleMat = new THREE.MeshStandardMaterial({ color: 0x343740, roughness: 0.30, metalness: 0.25 });

    this.civicStoneTex = createCivicStoneFacadeTexture();
    this.civicStoneMat = new THREE.MeshStandardMaterial({
      map: this.civicStoneTex,
      bumpMap: this.marbleTex,
      bumpScale: 0.05,
      roughness: 0.52,
      metalness: 0.06
    });

    this.hospitalTex = createHospitalFacadeTexture();
    this.hospitalMat = new THREE.MeshStandardMaterial({
      map: this.hospitalTex,
      roughness: 0.32,
      metalness: 0.22
    });

    this.cafeAwningMat = new THREE.MeshStandardMaterial({
      map: createCafeAwningTexture(),
      roughness: 0.72
    });

    this.plazaStoneTex = createPlazaStoneTexture();
    this.plazaStoneMat = new THREE.MeshStandardMaterial({
      map: this.plazaStoneTex,
      bumpMap: this.plazaStoneTex,
      bumpScale: 0.06,
      roughness: 0.76,
      metalness: 0.06
    });

    const grassMaps = createHyperGrassPBRMaps();
    this.grassMat = new THREE.MeshStandardMaterial({
      map: grassMaps.map,
      bumpMap: grassMaps.bumpMap,
      bumpScale: 0.14,
      roughness: 0.94
    });

    this.hedgeMat = new THREE.MeshStandardMaterial({
      map: createHedgeTexture(),
      roughness: 0.90
    });

    this.oakBarkMat = new THREE.MeshStandardMaterial({
      map: createBarkTexture(false),
      roughness: 0.95,
      metalness: 0.02
    });
    this.palmBarkMat = new THREE.MeshStandardMaterial({
      map: createBarkTexture(true),
      roughness: 0.92,
      metalness: 0.02
    });
    this.leafCanopyMat = new THREE.MeshStandardMaterial({
      map: createHyperLeafFoliageTexture(),
      alphaTest: 0.36,
      roughness: 0.82,
      side: THREE.DoubleSide
    });
    this.palmFrondMat = new THREE.MeshStandardMaterial({
      map: createPalmFrondTexture(),
      alphaTest: 0.34,
      roughness: 0.72,
      side: THREE.DoubleSide
    });
    this.woodMat = new THREE.MeshStandardMaterial({
      map: createWoodGrainTexture(),
      roughness: 0.78
    });
    this.bronzeMat = new THREE.MeshStandardMaterial({
      color: 0x9e7a3c,
      roughness: 0.24,
      metalness: 0.90
    });
    this.shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
    this.waterMistTex = createWaterMistTexture();

    this.goldMat = new THREE.MeshStandardMaterial({
      color: 0xe6b83e,
      roughness: 0.16,
      metalness: 0.94
    });
    this.steelMat = new THREE.MeshStandardMaterial({ color: 0x566072, roughness: 0.36, metalness: 0.80 });
    this.darkMat = new THREE.MeshStandardMaterial({ color: 0x161a22, roughness: 0.45, metalness: 0.5 });
    this.whiteMat = new THREE.MeshStandardMaterial({ color: 0xeaf0f8, roughness: 0.45, metalness: 0.12 });
    this.glassMat = new THREE.MeshStandardMaterial({
      color: 0x1a3554,
      roughness: 0.06,
      metalness: 0.78
    });
    this.warmWindowMat = new THREE.MeshStandardMaterial({
      color: 0xffe4a8,
      emissive: 0xffb854,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });
    const winGlassTex = createWindowGlassTexture();
    // Crisp sky-blue reflective architectural glass in Car Mode (NEVER black, NEVER solid white!)
    this.doorGlassMat = new THREE.MeshStandardMaterial({
      map: winGlassTex,
      color: 0x72acdf,
      emissive: 0x3e6288,
      emissiveIntensity: 0.58,
      roughness: 0.16,
      metalness: 0.38
    });
    this.extWindowGlassMat = new THREE.MeshStandardMaterial({
      map: winGlassTex,
      color: 0x6ea8dc,
      emissive: 0x3a5c80,
      emissiveIntensity: 0.56,
      roughness: 0.16,
      metalness: 0.38
    });
    // Matching solid sky-blue reflective glass for unfurnished high skyscraper upper floors (windows all the way up!)
    this.upperGlassMat = new THREE.MeshStandardMaterial({
      map: winGlassTex,
      color: 0x6ea8dc,
      emissive: 0x3a5c80,
      emissiveIntensity: 0.54,
      roughness: 0.16,
      metalness: 0.40
    });
    this.wreathTextures = {};
    this.wreathCardMat = new THREE.MeshStandardMaterial({
      map: this._getWreathTexture('christmas'),
      alphaTest: 0.32,
      roughness: 0.56,
      metalness: 0.14,
      side: THREE.DoubleSide
    });
    // Temporary Christmas Event hyper-realistic shared PBR materials (auto-merged across all wreaths & plaza trees -> ~0 FPS cost!)
    this.pineBoughMat = new THREE.MeshStandardMaterial({
      map: createHyperPineBoughTexture(),
      alphaTest: 0.34,
      roughness: 0.78,
      metalness: 0.04,
      side: THREE.DoubleSide
    });
    this.wreathPineMat = new THREE.MeshStandardMaterial({ color: 0x0a3b1b, roughness: 0.88 });
    this.wreathRibbonMat = new THREE.MeshStandardMaterial({
      color: 0xb80e24,
      emissive: 0x260208,
      emissiveIntensity: 0.22,
      roughness: 0.56,
      metalness: 0.06
    });
    this.wreathBaubleRedMat = new THREE.MeshStandardMaterial({
      color: 0xd60e28,
      emissive: 0x2b0308,
      emissiveIntensity: 0.25,
      roughness: 0.09,
      metalness: 0.88
    });
    this.wreathBaubleSilverMat = new THREE.MeshStandardMaterial({
      color: 0xeaf0fa,
      roughness: 0.08,
      metalness: 0.94
    });
    this.wreathGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf4c442,
      emissive: 0x5c3c00,
      emissiveIntensity: 0.32,
      roughness: 0.12,
      metalness: 0.94
    });
    this.wreathPineConeMat = new THREE.MeshStandardMaterial({
      color: 0x563820,
      roughness: 0.92,
      metalness: 0.02
    });
    this.wreathLedMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
    this.wreathStarMat = new THREE.MeshStandardMaterial({
      color: 0xfff4b0,
      emissive: 0xffd23c,
      emissiveIntensity: 3.4,
      roughness: 0.16,
      metalness: 0.85
    });
    // Naturally arched 3D pine-needle bough geometry for hyper-realistic wreaths & spruce trees!
    this.pineBoughGeo = new THREE.PlaneGeometry(1.0, 1.0, 2, 3);
    this.pineBoughGeo.translate(0, 0.48, 0);
    const pbPos = this.pineBoughGeo.attributes.position;
    for (let i = 0; i < pbPos.count; i++) {
      const px = pbPos.getX(i);
      const py = pbPos.getY(i);
      const pt = py;
      pbPos.setZ(i, Math.sin(pt * Math.PI * 0.85) * 0.14 - pt * pt * 0.16 - Math.abs(px) * 0.08);
    }
    this.pineBoughGeo.computeVertexNormals();
    this.bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe4b0 });
    this.greenLampMat = new THREE.MeshBasicMaterial({ color: 0x22ff88 });
    this.redLampMat = new THREE.MeshBasicMaterial({ color: 0xff2233 });
    this.cyanAccentMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });

    // Shared arched feathered palm frond geometry (wider for pinnate alpha-cutout leaflets)
    this.palmFrondGeo = new THREE.PlaneGeometry(2.15, 4.3, 3, 6);
    this.palmFrondGeo.translate(0, 2.15, 0);
    const fPos = this.palmFrondGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const fx = fPos.getX(i);
      const fy = fPos.getY(i);
      const ft = fy / 4.3;
      fPos.setZ(i, Math.sin(ft * Math.PI * 0.85) * 0.96 - ft * ft * 1.48 - Math.abs(fx) * 0.14);
    }
    this.palmFrondGeo.computeVertexNormals();
    this.leafCardGeo = new THREE.PlaneGeometry(1, 1);

    this.amberGlowTex = createGlowTexture('rgba(255,186,62,1)', 'rgba(255,186,62,0)');
    this.poolMat = new THREE.MeshBasicMaterial({
      map: this.amberGlowTex,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.facadeTexs = createBuildingFacadeTextures();
    this.facadeMats = this.facadeTexs.map((tex, idx) => {
      const m = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: idx < 2 ? 0.66 : 0.84,
        metalness: idx < 2 ? 0.16 : 0.05
      });
      return m;
    });

    this.podiumStorefrontTex = createPodiumStorefrontTexture();
    this.podiumStorefrontMat = new THREE.MeshStandardMaterial({
      map: this.podiumStorefrontTex,
      roughness: 0.28,
      metalness: 0.26
    });
    this.podiumStorefrontMat.userData = { windowAlphaMap: this.podiumStorefrontTex.userData.windowAlphaMap };

    this.civicStoneMat.userData = { windowAlphaMap: this.civicStoneTex.userData ? this.civicStoneTex.userData.windowAlphaMap : null };
    this.hospitalMat.userData = { windowAlphaMap: this.hospitalTex.userData ? this.hospitalTex.userData.windowAlphaMap : null };

    // ONLY toggle see-through cutouts on grounded 2-bay ground-floor storefront podiums (keeps upper skyscrapers 100% solid & grounded, zero Swiss-cheese or floating buildings!)
    this.windowedExteriorMats = [
      this.podiumStorefrontMat
    ];
  }

  _createIntersectionTexture() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#22262e';
    ctx.fillRect(0, 0, size, size);

    let s = 1337;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < 12000; i++) {
      const v = 26 + Math.floor(rand() * 32);
      ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 5})`;
      ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 2);
    }

    ctx.fillStyle = 'rgba(232, 237, 245, 0.88)';
    for (let p = 68; p < size - 68; p += 40) {
      ctx.fillRect(p, 14, 20, 42);
      ctx.fillRect(p, size - 56, 20, 42);
      ctx.fillRect(14, p, 42, 20);
      ctx.fillRect(size - 56, p, 42, 20);
    }

    ctx.fillStyle = 'rgba(240, 244, 250, 0.72)';
    ctx.fillRect(62, 62, size - 124, 5);
    ctx.fillRect(62, size - 67, size - 124, 5);
    ctx.fillRect(62, 62, 5, size - 124);
    ctx.fillRect(size - 67, 62, 5, size - 124);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  _addSign(parent, title, subtitle, w, h, x, y, z, ry = 0, bg = '#101828', accent = '#ffcf48', textCol = '#ffffff', doubleSided = false) {
    const tex = createLandmarkSignTexture(title, subtitle, bg, accent, textCol);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: 0xffffff,
      emissiveIntensity: 0.55,
      roughness: 0.28
    });
    // Use a Group wrapper so _mergeStaticCityByMaterial merges ONLY the dark frame without EVER deleting the textured sign face!
    const grp = new THREE.Group();
    grp.position.set(x, y, z);
    grp.rotation.y = ry;
    parent.add(grp);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, h + 0.35, 0.25), this.darkMat);
    grp.add(frame);

    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    face.position.set(0, 0, 0.14);
    grp.add(face);

    if (doubleSided) {
      const faceBack = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      faceBack.position.set(0, 0, -0.14);
      faceBack.rotation.y = Math.PI;
      grp.add(faceBack);
    }
    return grp;
  }

  /**
   * Builds all 4x4 avenues, 16 intersections, Jersey barriers, traffic lights & streetlamps using InstancedMesh!
   */
  _buildRoadNetwork() {
    // Ground urban asphalt slab under entire map so zero seams ever appear
    const baseGround = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 900),
      new THREE.MeshStandardMaterial({ color: 0x1d2129, roughness: 0.94 })
    );
    baseGround.rotation.x = -Math.PI / 2;
    baseGround.position.y = -0.05;
    baseGround.receiveShadow = true;
    this.scene.add(baseGround);

    const segLen = BLOCK_SIZE - ROAD_WIDTH; // 93.2m
    const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, segLen);
    roadGeo.rotateX(-Math.PI / 2);

    const interGeo = new THREE.PlaneGeometry(ROAD_WIDTH + 0.4, ROAD_WIDTH + 0.4);
    interGeo.rotateX(-Math.PI / 2);

    const barrierLen = BLOCK_SIZE - INTERSECTION_HALF * 2 - 2.0;
    const jShape = new THREE.Shape();
    jShape.moveTo(-0.34, 0);
    jShape.lineTo(0.34, 0);
    jShape.lineTo(0.24, 0.34);
    jShape.lineTo(0.14, 0.94);
    jShape.lineTo(-0.14, 0.94);
    jShape.lineTo(-0.24, 0.34);
    jShape.closePath();
    const barrierGeo = new THREE.ExtrudeGeometry(jShape, { depth: barrierLen, bevelEnabled: false });
    barrierGeo.translate(0, 0, -barrierLen * 0.5);

    const poleGeo = new THREE.CylinderGeometry(0.10, 0.15, 8.0, 6);
    const armGeo = new THREE.BoxGeometry(2.6, 0.12, 0.14);
    const bulbGeo = new THREE.BoxGeometry(0.54, 0.08, 0.24);
    const poolGeo = new THREE.PlaneGeometry(8.2, 10.5);
    poolGeo.rotateX(-Math.PI / 2);
    const sigBoxGeo = new THREE.BoxGeometry(0.42, 1.0, 0.36);
    const sigLampGeo = new THREE.BoxGeometry(0.20, 0.20, 0.40);

    const makeInst = (geo, mat, max, recv = false) => {
      const m = new THREE.InstancedMesh(geo, mat, max);
      m.count = 0;
      m.frustumCulled = false;
      m.receiveShadow = recv;
      this.scene.add(m);
      return m;
    };

    const instRoad = makeInst(roadGeo, this.roadMat, 24, true);
    const instInter = makeInst(interGeo, this.interMat, 16, true);
    const instBarrier = makeInst(barrierGeo, this.concreteMat, 96, false);
    const instPole = makeInst(poleGeo, this.steelMat, 140, false);
    const instArm = makeInst(armGeo, this.steelMat, 140, false);
    const instBulb = makeInst(bulbGeo, this.bulbMat, 120, false);
    const instPool = makeInst(poolGeo, this.poolMat, 120, false);
    const instSig = makeInst(sigBoxGeo, this.darkMat, 32, false);
    const instSigLamp = makeInst(sigLampGeo, this.greenLampMat, 32, false);

    const push = (inst, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
      if (inst.count >= inst.instanceMatrix.count) return;
      this._dummy.position.set(x, y, z);
      this._dummy.rotation.set(rx, ry, rz);
      this._dummy.scale.set(sx, sy, sz);
      this._dummy.updateMatrix();
      inst.setMatrixAt(inst.count++, this._dummy.matrix);
    };

    // 16 Intersections
    for (let ix = 0; ix <= 3; ix++) {
      for (let iz = 0; iz <= 3; iz++) {
        const x = AVENUE_COORDS[ix];
        const z = AVENUE_COORDS[iz];
        push(instInter, x, 0.01, z);

        // Corner traffic signals
        for (const [cx, cz] of [
          [-8.3, -8.3],
          [8.3, 8.3]
        ]) {
          push(instPole, x + cx, 3.1, z + cz, 0, 0, 0, 1, 0.78, 1);
          push(instArm, x + cx - Math.sign(cx) * 1.4, 5.9, z + cz);
          push(instSig, x + cx - Math.sign(cx) * 2.5, 5.5, z + cz);
          push(instSigLamp, x + cx - Math.sign(cx) * 2.5, 5.25, z + cz);
        }
      }
    }

    // Open paved driveway openings through the sidewalk barriers (all 8 Parking Lots + BOTH SE Parking Tower Circles!)
    const drivewayGaps = DRIVEWAY_OPENINGS;

    const splitBarrier = (axis, coord, side, segMin, segMax) => {
      let pieces = [[segMin, segMax]];
      for (const g of drivewayGaps) {
        if (g.axis !== axis || g.coord !== coord || g.side !== side) continue;
        const gMin = g.center - g.halfW;
        const gMax = g.center + g.halfW;
        const next = [];
        for (const [a, b] of pieces) {
          if (gMax <= a || gMin >= b) {
            next.push([a, b]);
          } else {
            if (gMin - a >= 1.5) next.push([a, gMin]);
            if (b - gMax >= 1.5) next.push([gMax, b]);
          }
        }
        pieces = next;
      }
      return pieces;
    };

    const hitsDriveway = (axis, coord, side, posAlong) =>
      drivewayGaps.some((g) => g.axis === axis && g.coord === coord && g.side === side && Math.abs(posAlong - g.center) < g.halfW + 1.5);

    // 12 North-South road segments (4 avenues x 3 block spans)
    for (let ix = 0; ix <= 3; ix++) {
      const x = AVENUE_COORDS[ix];
      for (let seg = 0; seg < 3; seg++) {
        const cz = (AVENUE_COORDS[seg] + AVENUE_COORDS[seg + 1]) * 0.5;
        push(instRoad, x, 0, cz);
        for (const side of [-1, 1]) {
          const bx = x + side * 7.72;
          const pieces = splitBarrier('ns', x, side, cz - barrierLen * 0.5, cz + barrierLen * 0.5);
          for (const [z0, z1] of pieces) {
            const len = z1 - z0;
            const midZ = (z0 + z1) * 0.5;
            push(instBarrier, bx, 0, midZ, 0, 0, 0, 1, 1, len / barrierLen);
            this._addWorldBox(bx, 0, midZ, 0.72, 0.94, len, true);
          }
          for (const dz of [-26, 26]) {
            if (hitsDriveway('ns', x, side, cz + dz)) continue;
            push(instPole, x + side * 8.45, 4.0, cz + dz);
            this._addWorldBox(x + side * 8.45, 0, cz + dz, 0.34, 4.0, 0.34, false);
            push(instArm, x + side * 7.15, 7.95, cz + dz);
            push(instBulb, x + side * 5.95, 7.86, cz + dz);
            push(instPool, x + side * 5.6, 0.025, cz + dz);
          }
        }
      }
    }

    // 12 East-West road segments (4 streets x 3 block spans)
    for (let iz = 0; iz <= 3; iz++) {
      const z = AVENUE_COORDS[iz];
      for (let seg = 0; seg < 3; seg++) {
        const cx = (AVENUE_COORDS[seg] + AVENUE_COORDS[seg + 1]) * 0.5;
        push(instRoad, cx, 0, z, 0, Math.PI * 0.5, 0);
        for (const side of [-1, 1]) {
          const bz = z + side * 7.72;
          const pieces = splitBarrier('ew', z, side, cx - barrierLen * 0.5, cx + barrierLen * 0.5);
          for (const [x0, x1] of pieces) {
            const len = x1 - x0;
            const midX = (x0 + x1) * 0.5;
            push(instBarrier, midX, 0, bz, 0, Math.PI * 0.5, 0, 1, 1, len / barrierLen);
            this._addWorldBox(midX, 0, bz, len, 0.94, 0.72, true);
          }
          for (const dx of [-26, 26]) {
            if (hitsDriveway('ew', z, side, cx + dx)) continue;
            push(instPole, cx + dx, 4.0, z + side * 8.45);
            this._addWorldBox(cx + dx, 0, z + side * 8.45, 0.34, 4.0, 0.34, false);
            push(instArm, cx + dx, 7.95, z + side * 7.15, 0, Math.PI * 0.5, 0);
            push(instBulb, cx + dx, 7.86, z + side * 5.95, 0, Math.PI * 0.5, 0);
            push(instPool, cx + dx, 0.025, z + side * 5.6);
          }
        }
      }
    }

    // Solid outer perimeter concrete curb/barriers blocking the dead ends cleanly outside the Ring Boulevard!
    const capGeo = new THREE.BoxGeometry(15.6, 1.0, 0.8);
    for (let i = 0; i <= 3; i++) {
      const c = AVENUE_COORDS[i];
      // North & South outer road ends (z = -170.5 and +170.5)
      for (const ez of [-170.5, 170.5]) {
        const cap = new THREE.Mesh(capGeo, this.concreteMat);
        cap.position.set(c, 0.5, ez);
        this.scene.add(cap);
        this._addWorldBox(c, 0, ez, 15.6, 1.0, 0.85, true);
      }
      // West & East outer road ends (x = -170.5 and +170.5)
      for (const ex of [-170.5, 170.5]) {
        const cap = new THREE.Mesh(capGeo, this.concreteMat);
        cap.rotation.y = Math.PI * 0.5;
        cap.position.set(ex, 0.5, c);
        this.scene.add(cap);
        this._addWorldBox(ex, 0, c, 0.85, 1.0, 15.6, true);
      }
    }

    for (const m of [instRoad, instInter, instBarrier, instPole, instArm, instBulb, instPool, instSig, instSigLamp]) {
      m.instanceMatrix.needsUpdate = true;
    }
  }

  /**
   * Hyper-realistic branching Oak/Maple park tree (merged into ONLY 3 cached meshes instead of 24!)
   */
  _createHyperOakTree(scale = 1.0) {
    if (!this._oakGeoCache) {
      const barkParts = [];
      const trunk = new THREE.CylinderGeometry(0.18, 0.38, 4.4, 8);
      trunk.translate(0, 2.2, 0);
      barkParts.push(trunk);

      const limbs = [
        [-0.85, 4.1, 0.35, 0.52, 0.32],
        [0.88, 4.2, -0.35, -0.50, -0.34],
        [0.15, 4.5, 0.82, 0.14, -0.52],
        [-0.25, 4.4, -0.80, -0.18, 0.48]
      ];
      for (const [bx, by, bz, rz, rx] of limbs) {
        const limb = new THREE.CylinderGeometry(0.07, 0.14, 2.3, 6);
        limb.rotateX(rx);
        limb.rotateZ(rz);
        limb.translate(bx * 0.55, by - 0.55, bz * 0.55);
        barkParts.push(limb);
      }
      const barkGeo = mergeGeosSimple(barkParts);
      for (const g of barkParts) g.dispose();

      const leafParts = [];
      const clusters = [
        [0, 5.7, 0, 4.8],
        [-1.6, 4.9, 0.65, 3.6],
        [1.6, 5.0, -0.55, 3.7],
        [0.3, 5.1, 1.5, 3.4],
        [-0.35, 5.15, -1.45, 3.4],
        [0.1, 6.9, 0.1, 3.3]
      ];
      const mat4 = new THREE.Matrix4();
      const quat = new THREE.Quaternion();
      const euler = new THREE.Euler();
      const posV = new THREE.Vector3();
      const sclV = new THREE.Vector3();
      for (const [cx, cy, cz, sz] of clusters) {
        for (let k = 0; k < 3; k++) {
          const card = this.leafCardGeo.clone();
          euler.set((k - 1) * 0.32, (k / 3) * Math.PI + cx * 0.4, (k - 1) * 0.2);
          quat.setFromEuler(euler);
          posV.set(cx, cy, cz);
          sclV.set(sz, sz, 1);
          mat4.compose(posV, quat, sclV);
          card.applyMatrix4(mat4);
          leafParts.push(card);
        }
      }
      const leafGeo = mergeGeosSimple(leafParts);
      for (const g of leafParts) g.dispose();

      const shGeo = new THREE.PlaneGeometry(5.6, 5.6);
      shGeo.rotateX(-Math.PI / 2);
      shGeo.translate(0, 0.03, 0);

      this._oakGeoCache = { barkGeo, leafGeo, shGeo };
    }

    const group = new THREE.Group();
    group.add(new THREE.Mesh(this._oakGeoCache.shGeo, this.shadowPlaneMat));
    group.add(new THREE.Mesh(this._oakGeoCache.barkGeo, this.oakBarkMat));
    group.add(new THREE.Mesh(this._oakGeoCache.leafGeo, this.leafCanopyMat));
    group.scale.setScalar(scale);
    return group;
  }

  /**
   * Hyper-realistic California Highway Palm Tree (merged into ONLY 2 meshes instead of 11!)
   */
  _createHyperPalmTree(height = 10.5) {
    if (!this._palmCrownGeo) {
      const frondParts = [];
      const mat4 = new THREE.Matrix4();
      const quat = new THREE.Quaternion();
      const euler = new THREE.Euler();
      const zero = new THREE.Vector3();
      const one = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < 10; i++) {
        const f = this.palmFrondGeo.clone();
        euler.set(0.56 + (i % 3) * 0.22, (i / 10) * Math.PI * 2, 0);
        quat.setFromEuler(euler);
        mat4.compose(zero, quat, one);
        f.applyMatrix4(mat4);
        frondParts.push(f);
      }
      this._palmCrownGeo = mergeGeosSimple(frondParts);
      for (const g of frondParts) g.dispose();
    }

    const group = new THREE.Group();
    const leanX = 0.75;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(leanX * 0.35, height * 0.42, 0.2),
      new THREE.Vector3(leanX, height, 0.35)
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.22, 6, false), this.palmBarkMat);
    group.add(trunk);

    const crown = new THREE.Mesh(this._palmCrownGeo, this.palmFrondMat);
    crown.position.set(leanX, height, 0.35);
    group.add(crown);
    return group;
  }

  /**
   * Wooden slat & wrought-iron park bench for Central Fountain Plaza
   */
  _createParkBench() {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.56), this.woodMat);
    seat.position.set(0, 0.52, 0);
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 0.07), this.woodMat);
    back.position.set(0, 0.80, -0.26);
    back.rotation.x = -0.18;
    g.add(back);
    for (const lx of [-0.95, 0.95]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.52, 0.58), this.darkMat);
      leg.position.set(lx, 0.26, 0);
      g.add(leg);
    }
    return g;
  }

  /**
   * CENTER BLOCK (0, 0): GRAND MARBLE WATER FOUNTAIN PLAZA!
   * Hyper-realistic branching oaks, palms, mowed grass lawns, leafy hedges, wooden benches,
   * cascading water curtains, and soft misty water spray!
   */
  _buildCentralFountainPlaza() {
    const plaza = new THREE.Group();
    plaza.position.set(0, 0.04, 0);

    // Warm granite travertine cobblestone square
    const base = new THREE.Mesh(new THREE.PlaneGeometry(93.2, 93.2), this.plazaStoneMat);
    base.rotation.x = -Math.PI / 2;
    base.receiveShadow = true;
    plaza.add(base);

    // Subtle dark granite circular drive promenade inlay around the Central Water Fountain (r = 22.0..29.6m)
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x3b404c,
      bumpMap: this.plazaStoneTex,
      bumpScale: 0.05,
      roughness: 0.72,
      metalness: 0.08
    });
    const driveRing = new THREE.Mesh(new THREE.RingGeometry(22.0, 29.6, 56), ringMat);
    driveRing.rotation.x = -Math.PI / 2;
    driveRing.position.y = 0.025;
    driveRing.receiveShadow = true;
    plaza.add(driveRing);

    const ringInnerCurb = new THREE.Mesh(new THREE.RingGeometry(21.6, 22.05, 56), this.marbleMat);
    ringInnerCurb.rotation.x = -Math.PI / 2;
    ringInnerCurb.position.y = 0.032;
    plaza.add(ringInnerCurb);

    const ringOuterCurb = new THREE.Mesh(new THREE.RingGeometry(29.55, 30.05, 56), this.marbleMat);
    ringOuterCurb.rotation.x = -Math.PI / 2;
    ringOuterCurb.position.y = 0.032;
    plaza.add(ringOuterCurb);

    // 4 Manicured PBR mowed park lawn quadrants cleanly outside the circular fountain promenade (inner corner at r = 33.4m!)
    for (const [qx, qz] of [
      [-34.2, -34.2],
      [34.2, -34.2],
      [-34.2, 34.2],
      [34.2, 34.2]
    ]) {
      const border = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.34, 21.2), this.marbleMat);
      border.position.set(qx, 0.14, qz);
      plaza.add(border);

      const lawn = new THREE.Mesh(new THREE.BoxGeometry(19.8, 0.36, 19.8), this.grassMat);
      lawn.position.set(qx, 0.18, qz);
      lawn.receiveShadow = true;
      plaza.add(lawn);

      // Low trimmed leafy boxwood hedges framing the lawn edges facing the fountain
      const hInX = qx > 0 ? -9.6 : 9.6;
      const hInZ = qz > 0 ? -9.6 : 9.6;
      const hedge1 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.82, 16.0), this.hedgeMat);
      hedge1.position.set(qx + hInX, 0.72, qz);
      plaza.add(hedge1);
      this._addWorldBox(qx + hInX, 0.04, qz, 0.96, 1.12, 16.0, true);
      const hedge2 = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.82, 0.92), this.hedgeMat);
      hedge2.position.set(qx, 0.72, qz + hInZ);
      plaza.add(hedge2);
      this._addWorldBox(qx, 0.04, qz + hInZ, 16.0, 1.12, 0.96, true);

      // Hyper-realistic branching Oak trees (always leave the inner seasonal display corner clear so toggling any holiday never overlaps oaks!)
      const xmasRelX = qx > 0 ? -5.0 : 5.0;
      const xmasRelZ = qz > 0 ? -5.0 : 5.0;
      for (const [tx, tz, sc] of [
        [-4.8, -4.6, 1.12],
        [4.8, 4.6, 1.02],
        [-4.6, 4.8, 0.94]
      ]) {
        if (Math.hypot(tx - xmasRelX, tz - xmasRelZ) < 6.2) continue;
        const oak = this._createHyperOakTree(sc);
        oak.position.set(qx + tx, 0.36, qz + tz);
        plaza.add(oak);
        this._addWorldBox(qx + tx, 0.04, qz + tz, 0.9 * sc, 4.2, 0.9 * sc, false);
      }

      // Corner graceful California Palm Tree greeting traffic at each plaza corner
      const palm = this._createHyperPalmTree(11.0);
      const px = qx + (qx > 0 ? 7.2 : -7.2);
      const pz = qz + (qz > 0 ? 7.2 : -7.2);
      palm.position.set(px, 0.36, pz);
      palm.rotation.y = Math.atan2(qx, qz);
      plaza.add(palm);
      this._addWorldBox(px, 0.04, pz, 0.75, 4.5, 0.75, false);

      // Register clear plaza lawn corner & tiered solid collider for lazy 12-Month Holiday Displays!
      const cx = qx + xmasRelX;
      const cz = qz + xmasRelZ;
      this.plazaHolidayCorners.push({ cx, cz, rot: Math.atan2(-cx, -cz) });
      this.holidayColliderBoxes.push(
        { minX: cx - 1.92, maxX: cx + 1.92, minY: 0.36, maxY: 2.81, minZ: cz - 1.92, maxZ: cz + 1.92, jumpable: false },
        { minX: cx - 1.28, maxX: cx + 1.28, minY: 2.80, maxY: 5.70, minZ: cz - 1.28, maxZ: cz + 1.28, jumpable: false }
      );
    }

    // --- GRAND 3-TIER MARBLE WATER FOUNTAIN AT (0, 0) ---
    const step1 = new THREE.Mesh(new THREE.CylinderGeometry(18.8, 19.6, 0.46, 32), this.marbleMat);
    step1.position.y = 0.23;
    plaza.add(step1);

    const basinWall = new THREE.Mesh(new THREE.TorusGeometry(17.6, 0.98, 12, 32), this.marbleMat);
    basinWall.rotation.x = Math.PI / 2;
    basinWall.position.y = 1.08;
    plaza.add(basinWall);

    const basinBase = new THREE.Mesh(new THREE.CylinderGeometry(18.0, 18.5, 1.04, 32), this.marbleMat);
    basinBase.position.y = 0.56;
    plaza.add(basinBase);

    // Shimmering illuminated turquoise water pool!
    this.fountainWaterTex = createFountainWaterTexture();
    const waterMat = new THREE.MeshPhysicalMaterial({
      map: this.fountainWaterTex,
      color: 0x3be4ff,
      emissive: 0x0b5878,
      emissiveIntensity: 0.65,
      roughness: 0.06,
      metalness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      transparent: true,
      opacity: 0.92
    });
    const waterDisc = new THREE.Mesh(new THREE.CylinderGeometry(17.2, 17.2, 0.2, 32), waterMat);
    waterDisc.position.y = 1.16;
    plaza.add(waterDisc);

    // 3 Tiered carved marble pedestals, bowls & translucent cascading water curtains!
    const cascadeMat = new THREE.MeshBasicMaterial({
      color: 0xcff8ff,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const ped1 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.6, 3.2, 16), this.marbleMat);
    ped1.position.y = 2.6;
    plaza.add(ped1);
    const bowl1 = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 3.2, 1.2, 24), this.marbleMat);
    bowl1.position.y = 4.4;
    plaza.add(bowl1);
    const bowlWater1 = new THREE.Mesh(new THREE.CylinderGeometry(7.7, 7.7, 0.15, 24), waterMat);
    bowlWater1.position.y = 4.98;
    plaza.add(bowlWater1);
    const curtain1 = new THREE.Mesh(new THREE.CylinderGeometry(8.15, 8.65, 3.8, 24, 1, true), cascadeMat);
    curtain1.position.y = 3.05;
    plaza.add(curtain1);

    const ped2 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.1, 3.0, 14), this.marbleMat);
    ped2.position.y = 6.2;
    plaza.add(ped2);
    const bowl2 = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 1.8, 0.95, 20), this.marbleMat);
    bowl2.position.y = 7.9;
    plaza.add(bowl2);
    const bowlWater2 = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.0, 0.15, 20), waterMat);
    bowlWater2.position.y = 8.36;
    plaza.add(bowlWater2);
    const curtain2 = new THREE.Mesh(new THREE.CylinderGeometry(4.35, 4.75, 3.3, 20, 1, true), cascadeMat);
    curtain2.position.y = 6.65;
    plaza.add(curtain2);

    // Sculpted Neoclassical Bronze Civic Urn & Finial (smooth LatheGeometry!)
    const crownPed = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.15, 2.5, 14), this.marbleMat);
    crownPed.position.y = 9.45;
    plaza.add(crownPed);

    const finialPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.85, 0.12),
      new THREE.Vector2(0.55, 0.42),
      new THREE.Vector2(1.05, 1.05),
      new THREE.Vector2(0.92, 1.62),
      new THREE.Vector2(0.38, 2.05),
      new THREE.Vector2(0.52, 2.38),
      new THREE.Vector2(0.14, 2.85),
      new THREE.Vector2(0.0, 3.15)
    ];
    const bronzeFinial = new THREE.Mesh(new THREE.LatheGeometry(finialPts, 18), this.bronzeMat);
    bronzeFinial.position.y = 10.6;
    plaza.add(bronzeFinial);

    // 16 Graceful Arcing Water Jet Streams + Foaming Splash Rings on the Pool!
    const jetMat = new THREE.MeshBasicMaterial({
      color: 0xd8faff,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const splashMat = new THREE.MeshBasicMaterial({
      map: this.waterMistTex,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const jetCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ca * 14.5, 1.25, sa * 14.5),
        new THREE.Vector3(ca * 10.2, 6.5, sa * 10.2),
        new THREE.Vector3(ca * 5.8, 4.9, sa * 5.8)
      ]);
      plaza.add(new THREE.Mesh(new THREE.TubeGeometry(jetCurve, 14, 0.13, 6, false), jetMat));

      // White foaming water splash ring at jet nozzle/landing
      const foam = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), splashMat);
      foam.rotation.x = -Math.PI / 2;
      foam.position.set(ca * 14.5, 1.28, sa * 14.5);
      plaza.add(foam);
    }

    const fountainLight = new THREE.PointLight(0x38e4ff, 44, 52, 1.4);
    fountainLight.position.set(0, 6.8, 0);
    plaza.add(fountainLight);

    // Soft Misty Water-Spray Sprites (replaces hard opaque balls with realistic sparkling fountain mist!)
    this.fountainMistSprites = [];
    const mistCount = 44;
    for (let i = 0; i < mistCount; i++) {
      const isCenter = i < 18;
      const mat = new THREE.SpriteMaterial({
        map: this.waterMistTex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(mat);
      plaza.add(sprite);
      this.fountainMistSprites.push({
        sprite,
        isCenter,
        angle: (i / (isCenter ? 18 : 26)) * Math.PI * 2 + Math.random() * 0.4,
        phase: Math.random(),
        speed: isCenter ? 0.58 + Math.random() * 0.32 : 0.44 + Math.random() * 0.28
      });
    }

    // Vintage Plaza Globe Lamps (with warm glow halos!) & Wooden Park Benches neatly lining the inner fountain rim (r = 20.8m)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const lx = Math.cos(a) * 21.0;
      const lz = Math.sin(a) * 21.0;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.16, 4.6, 8), this.darkMat);
      post.position.set(lx, 2.3, lz);
      plaza.add(post);
      this._addWorldBox(lx, 0.04, lz, 0.42, 4.5, 0.42, false);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), this.bulbMat);
      globe.position.set(lx, 4.75, lz);
      plaza.add(globe);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: this.amberGlowTex, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      halo.scale.set(2.8, 2.8, 1);
      halo.position.set(lx, 4.75, lz);
      plaza.add(halo);

      // Wooden park bench facing the fountain right between lamps!
      const ba = a + Math.PI / 8;
      const bx = Math.cos(ba) * 20.6;
      const bz = Math.sin(ba) * 20.6;
      const bench = this._createParkBench();
      bench.position.set(bx, 0, bz);
      const bRot = Math.atan2(-Math.cos(ba), -Math.sin(ba));
      bench.rotation.y = bRot;
      plaza.add(bench);
      // Tight oriented footprint matching the actual 2.2m x 0.58m wooden bench (zero invisible air wall!)
      const bCos = Math.abs(Math.cos(bRot));
      const bSin = Math.abs(Math.sin(bRot));
      this._addWorldBox(bx, 0.04, bz, 2.20 * bCos + 0.58 * bSin, 0.92, 2.20 * bSin + 0.58 * bCos, true);
    }

    this.scene.add(plaza);
  }

  _addExteriorDoor(parent, x, y, z, ry = 0, w = 4.2, h = 3.3, frameMat = null) {
    const fMat = frameMat || this.steelMat;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;

    // Open perimeter doorway frame (left jamb, right jamb, top lintel + projecting awning -> statically merged for 0 extra draw calls!)
    const jambW = 0.26;
    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(jambW, h + 0.15, 0.32), fMat);
      jamb.position.set(side * (w * 0.5 + jambW * 0.5), (h + 0.15) * 0.5, 0);
      g.add(jamb);
    }
    const header = new THREE.Mesh(new THREE.BoxGeometry(w + jambW * 2, 0.28, 0.32), fMat);
    header.position.set(0, h + 0.14, 0);
    g.add(header);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(w + 1.1, 0.22, 1.35), fMat);
    awning.position.set(0, h + 0.18, 0.65);
    g.add(awning);

    parent.add(g);

    // Register real world-space entrance door (batched into ONLY 3 InstancedMeshes for ALL 45 swinging double doors + 90 hyper-realistic wreaths -> 60 FPS!)
    const px = parent.position ? parent.position.x : 0;
    const py = parent.position ? parent.position.y : 0;
    const pz = parent.position ? parent.position.z : 0;
    this.exteriorDoors.push({
      x: px + x,
      y: py + y,
      z: pz + z,
      ry,
      w,
      h,
      nx: Math.sin(ry),
      nz: Math.cos(ry),
      curAngle: 0,
      targetAngle: 0,
      closeTimer: 0
    });
    return g;
  }

  /**
   * Batches ALL 45 animated swinging double entrance doors + ALL 90 hyper-realistic Christmas Wreaths
   * into JUST 3 InstancedMesh draw calls (down from 3,060 draw calls -> restores locked 60 FPS!).
   */
  _buildInstancedAnimatedDoors() {
    const count = this.exteriorDoors.length * 2;
    if (count === 0) return;

    const glassGeo = new THREE.PlaneGeometry(1, 1);
    const handleGeo = new THREE.BoxGeometry(0.06, 0.72, 0.10);
    const wreathGeo = new THREE.PlaneGeometry(0.96, 0.96);

    this.instDoorGlass = new THREE.InstancedMesh(glassGeo, this.doorGlassMat, count);
    this.instDoorHandle = new THREE.InstancedMesh(handleGeo, this.goldMat, count);
    this.instDoorWreath = new THREE.InstancedMesh(wreathGeo, this.wreathCardMat, count);

    this.instDoorGlass.frustumCulled = false;
    this.instDoorHandle.frustumCulled = false;
    this.instDoorWreath.frustumCulled = false;
    this.scene.add(this.instDoorGlass);
    this.scene.add(this.instDoorHandle);
    this.scene.add(this.instDoorWreath);

    this._doorM4 = new THREE.Matrix4();
    this._doorHingeM4 = new THREE.Matrix4();
    this._doorLocalM4 = new THREE.Matrix4();
    this._doorPosV = new THREE.Vector3();
    this._doorQuat = new THREE.Quaternion();
    this._doorScaleV = new THREE.Vector3();
    this._doorEuler = new THREE.Euler();

    for (let i = 0; i < this.exteriorDoors.length; i++) {
      const ed = this.exteriorDoors[i];
      ed.leafIdxL = i * 2;
      ed.leafIdxR = i * 2 + 1;
      this._updateExteriorDoorInstance(ed);
    }
    this.instDoorGlass.instanceMatrix.needsUpdate = true;
    this.instDoorHandle.instanceMatrix.needsUpdate = true;
    if (this.instDoorWreath) this.instDoorWreath.instanceMatrix.needsUpdate = true;
  }

  _updateExteriorDoorInstance(ed) {
    const leafW = ed.w * 0.5 - 0.04;
    const leafH = ed.h - 0.10;
    const cosD = Math.cos(ed.ry);
    const sinD = Math.sin(ed.ry);

    const writeLeaf = (instIdx, side, swingAngle) => {
      // Hinge pivot in world space at door frame edge (x = side * w/2, z = 0.14 in door local frame)
      const hxLocal = side * (ed.w * 0.5);
      const hzLocal = 0.14;
      const wx = ed.x + hxLocal * cosD + hzLocal * sinD;
      const wy = ed.y;
      const wz = ed.z - hxLocal * sinD + hzLocal * cosD;

      this._doorEuler.set(0, ed.ry + swingAngle, 0);
      this._doorQuat.setFromEuler(this._doorEuler);
      this._doorHingeM4.compose(this._doorPosV.set(wx, wy, wz), this._doorQuat, this._doorScaleV.set(1, 1, 1));

      const innerX = -side * (leafW * 0.5);

      // 1. Glass pane
      this._doorLocalM4.compose(
        this._doorPosV.set(innerX, leafH * 0.5, 0.02),
        this._doorQuat.identity(),
        this._doorScaleV.set(leafW, leafH, 1)
      );
      this._doorM4.multiplyMatrices(this._doorHingeM4, this._doorLocalM4);
      this.instDoorGlass.setMatrixAt(instIdx, this._doorM4);

      // 2. Gold push/pull handle
      this._doorLocalM4.compose(
        this._doorPosV.set(-side * (leafW - 0.24), ed.h * 0.46, 0.07),
        this._doorQuat.identity(),
        this._doorScaleV.set(1, 1, 1)
      );
      this._doorM4.multiplyMatrices(this._doorHingeM4, this._doorLocalM4);
      this.instDoorHandle.setMatrixAt(instIdx, this._doorM4);

      // 3. Hyper-realistic Christmas Wreath mounted on the swinging door leaf!
      if (this.instDoorWreath) {
        const wyOff = Math.min(ed.h - 0.72, Math.max(1.65, ed.h * 0.58));
        this._doorLocalM4.compose(
          this._doorPosV.set(innerX, wyOff, 0.09),
          this._doorQuat.identity(),
          this._doorScaleV.set(1, 1, 1)
        );
        this._doorM4.multiplyMatrices(this._doorHingeM4, this._doorLocalM4);
        this.instDoorWreath.setMatrixAt(instIdx, this._doorM4);
      }
    };

    writeLeaf(ed.leafIdxL, -1, ed.curAngle);
    writeLeaf(ed.leafIdxR, 1, -ed.curAngle);
  }

  /**
   * Builds all 8 handcrafted named city blocks surrounding Central Fountain Plaza!
   */
  _buildLandmarkDistricts() {
    const makeBlockBase = (bx, bz) => {
      const g = new THREE.Group();
      g.position.set(bx, 0.04, bz);
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(93.2, 93.2), this.sidewalkMat);
      pad.rotation.x = -Math.PI / 2;
      pad.receiveShadow = true;
      g.add(pad);
      this.scene.add(g);
      return g;
    };

    // Helper: BoxGeometry with optional top/bottom internal face removal so stacked podium+shaft shells stay hollow inside!
    const makeHollowBoxGeo = (bw, bh, bd, skipTop = false, skipBottom = false) => {
      const geo = new THREE.BoxGeometry(bw, bh, bd);
      const srcIdx = geo.getIndex().array;
      const kept = [];
      // BoxGeometry groups: 0=+x, 1=-x, 2=+y(top), 3=-y(bottom), 4=+z, 5=-z (6 indices per face)
      for (let f = 0; f < 6; f++) {
        if (f === 2 && skipTop) continue;
        if (f === 3 && skipBottom) continue;
        const base = f * 6;
        for (let k = 0; k < 6; k++) kept.push(srcIdx[base + k]);
      }
      geo.setIndex(kept);
      geo.clearGroups();
      return geo;
    };

    /**
     * Builds an outward-facing exterior building shell (4 walls + optional roof cap) with REAL geometric
     * framed glass windows that match interiors.js 1:1 from BOTH the outside AND the inside!
     * `floorBands` = array of { y0, y1 } in local wall coordinates (0..h) where windows are cut.
     */
    const makeWindowedShell = (w, h, d, wallMat, floorBands, opts = {}) => {
      const grp = new THREE.Group();
      const skipTop = !!opts.skipTop;
      const refW = opts.refW || w;
      const refD = opts.refD || d;
      const doorFace = opts.doorFace || null; // 'n' | 's' | 'e' | 'w'
      const revealDepth = opts.revealDepth || 0.26;
      const frameMat = opts.frameMat || this.darkMat;
      const revealMat = opts.revealMat || wallMat;
      const upperDecorBands = opts.upperDecorBands || [];

      const buildFace = (faceW, refSpan, faceKey, posX, posZ, ry) => {
        const hw = faceW * 0.5;
        const sh = new THREE.Shape();
        sh.moveTo(-hw, 0);
        sh.lineTo(hw, 0);
        sh.lineTo(hw, h);
        sh.lineTo(-hw, h);
        sh.closePath();

        const bays = getWindowBayLayout(refSpan);
        const cutRects = [];
        for (const band of floorBands) {
          const y0 = Math.max(0.45, band.y0);
          const y1 = Math.min(h - 0.35, band.y1);
          if (y1 - y0 < 1.2) continue;
          for (const bay of bays) {
            // If a single centered window sits right over the ground-floor entrance door, skip that one opening!
            if (faceKey === doorFace && y0 < 3.5 && Math.abs(bay.cx) < 2.2) continue;
            const x0 = bay.cx - bay.w * 0.5;
            const x1 = bay.cx + bay.w * 0.5;
            if (x0 < -hw + 0.5 || x1 > hw - 0.5) continue;
            const hole = new THREE.Path();
            hole.moveTo(x0, y0);
            hole.lineTo(x1, y0);
            hole.lineTo(x1, y1);
            hole.lineTo(x0, y1);
            hole.closePath();
            sh.holes.push(hole);
            cutRects.push({ cx: bay.cx, w: bay.w, y0, y1, isCut: true });
          }
        }
        // Matching framed windows on higher unfurnished skyscraper floors (mounted flush on solid wall -> windows ALL the way up!)
        for (const band of upperDecorBands) {
          const y0 = Math.max(0.45, band.y0);
          const y1 = Math.min(h - 0.35, band.y1);
          if (y1 - y0 < 1.2) continue;
          for (const bay of bays) {
            const x0 = bay.cx - bay.w * 0.5;
            const x1 = bay.cx + bay.w * 0.5;
            if (x0 < -hw + 0.5 || x1 > hw - 0.5) continue;
            cutRects.push({ cx: bay.cx, w: bay.w, y0, y1, isCut: false });
          }
        }

        const geo = new THREE.ShapeGeometry(sh);
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        const tileScale = 14.0; // Natural real-world brick/stone/cement scale regardless of building height!
        for (let i = 0; i < pos.count; i++) {
          uv.setXY(i, (pos.getX(i) + hw) / tileScale, pos.getY(i) / (tileScale * 2.0));
        }
        uv.needsUpdate = true;

        const faceGrp = new THREE.Group();
        faceGrp.position.set(posX, 0, posZ);
        faceGrp.rotation.y = ry;
        faceGrp.add(new THREE.Mesh(geo, wallMat));

        // Building-matched sleek ~2-inch architectural window frames, 2x2 mullions, single visible glass pane,
        // PLUS wall-matched solid recessed window reveal liners bridging cleanly to the interior room!
        for (const r of cutRects) {
          const wh = r.y1 - r.y0;
          const cy = (r.y0 + r.y1) * 0.5;
          const paneZ = r.isCut ? -0.015 : 0.025;
          const pane = new THREE.Mesh(new THREE.PlaneGeometry(r.w, wh), r.isCut ? this.extWindowGlassMat : this.upperGlassMat);
          pane.position.set(r.cx, cy, paneZ);
          faceGrp.add(pane);

          // Sleek 2-inch slim outer window frame matched to the building's architectural style!
          const fz = r.isCut ? 0.015 : 0.035;
          const sill = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.16, 0.09, 0.08), frameMat);
          sill.position.set(r.cx, r.y0, fz);
          faceGrp.add(sill);
          const head = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.16, 0.08, 0.07), frameMat);
          head.position.set(r.cx, r.y1, fz);
          faceGrp.add(head);
          for (const side of [-1, 1]) {
            const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.075, wh + 0.08, 0.07), frameMat);
            jamb.position.set(r.cx + side * (r.w * 0.5), cy, fz);
            faceGrp.add(jamb);
          }
          const mV = new THREE.Mesh(new THREE.BoxGeometry(0.045, wh, 0.035), frameMat);
          mV.position.set(r.cx, cy, fz - 0.005);
          faceGrp.add(mV);
          const mH = new THREE.Mesh(new THREE.BoxGeometry(r.w, 0.045, 0.035), frameMat);
          mH.position.set(r.cx, cy, fz - 0.005);
          faceGrp.add(mH);

          // Solid wall-matched window reveal liner ONLY on cut-out furnished floors!
          if (r.isCut) {
            const revBot = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.08, 0.05, revealDepth), revealMat);
            revBot.position.set(r.cx, r.y0 - 0.02, -revealDepth * 0.5 - 0.01);
            faceGrp.add(revBot);
            const revTop = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.08, 0.05, revealDepth), revealMat);
            revTop.position.set(r.cx, r.y1 + 0.02, -revealDepth * 0.5 - 0.01);
            faceGrp.add(revTop);
            for (const side of [-1, 1]) {
              const revSide = new THREE.Mesh(new THREE.BoxGeometry(0.05, wh + 0.08, revealDepth), revealMat);
              revSide.position.set(r.cx + side * (r.w * 0.5 + 0.02), cy, -revealDepth * 0.5 - 0.01);
              faceGrp.add(revSide);
            }
          }
        }
        grp.add(faceGrp);
      };

      buildFace(w, refW, 's', 0, d * 0.5, 0);
      buildFace(w, refW, 'n', 0, -d * 0.5, Math.PI);
      buildFace(d, refD, 'e', w * 0.5, 0, Math.PI / 2);
      buildFace(d, refD, 'w', -w * 0.5, 0, -Math.PI / 2);

      if (!skipTop) {
        const roof = new THREE.Mesh(new THREE.PlaneGeometry(w, d), wallMat);
        roof.rotation.x = -Math.PI / 2;
        roof.position.y = h;
        grp.add(roof);
      }
      return grp;
    };
    this._makeWindowedShell = makeWindowedShell;

    const addOfficeBuilding = (parent, x, z, w, h, d, facadeIdx = 0, setback = true, skipMech = false, maxWinFloors = 3) => {
      this.extraInteriorBuildings.push({
        x: parent.position.x + x,
        z: parent.position.z + z,
        w,
        d,
        h,
        isOuter: false
      });
      const podiumH = Math.min(4.2, h * 0.2);
      const pwFull = w * 1.012;
      const pdFull = d * 1.012;
      // Exact ground-floor podium collider matching the 1.04x podium skirt flush to the inch!
      this.buildingColliders.push({
        minX: parent.position.x + x - pwFull * 0.5,
        maxX: parent.position.x + x + pwFull * 0.5,
        minZ: parent.position.z + z - pdFull * 0.5,
        maxZ: parent.position.z + z + pdFull * 0.5,
        minY: 0,
        maxY: podiumH
      });
      // Tower shaft collider above the podium
      this.buildingColliders.push({
        minX: parent.position.x + x - w * 0.5,
        maxX: parent.position.x + x + w * 0.5,
        minZ: parent.position.z + z - d * 0.5,
        maxZ: parent.position.z + z + d * 0.5,
        minY: podiumH,
        maxY: h + 0.5
      });
      if (setback && h > 24) {
        this.buildingColliders.push({
          minX: parent.position.x + x - w * 0.36,
          maxX: parent.position.x + x + w * 0.36,
          minZ: parent.position.z + z - d * 0.36,
          maxZ: parent.position.z + z + d * 0.36,
          minY: h + 0.3,
          maxY: h + 7.0
        });
      }
      const isGlass = facadeIdx < 2;
      const doorFace = Math.abs(z) >= Math.abs(x) ? (z >= 0 ? 's' : 'n') : (x >= 0 ? 'e' : 'w');
      // Match each office/brick building's window frames to its material (slate cement -> dark steel, limestone -> bronze, warm brick -> walnut wood, grey brick -> brushed steel!)
      const bldgFrameMat =
        facadeIdx === 0 ? this.darkMat
          : facadeIdx === 1 ? this.bronzeMat
            : facadeIdx === 2 ? this.woodMat
              : this.steelMat;

      // Slim dark marble ground-floor podium with building-matched framed windows (same sleek depth as upper windows — NOT thick!)
      const podium = makeWindowedShell(
        pwFull,
        podiumH,
        pdFull,
        this.darkMarbleMat,
        [{ y0: 1.20, y1: Math.min(3.60, podiumH - 0.38) }],
        { skipTop: true, refW: w, refD: d, doorFace, revealDepth: 0.26, frameMat: bldgFrameMat, revealMat: this.darkMarbleMat }
      );
      podium.position.set(x, 0, z);
      parent.add(podium);

      const ledgeW = Math.max(0.25, (pwFull - w) * 0.5 + 0.06);
      const ledgeD = Math.max(0.25, (pdFull - d) * 0.5 + 0.06);
      for (const sz of [-1, 1]) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(pwFull, 0.14, ledgeD), this.darkMarbleMat);
        cap.position.set(x, podiumH - 0.07, z + sz * (pdFull * 0.5 - ledgeD * 0.5));
        parent.add(cap);
      }
      for (const sx of [-1, 1]) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(ledgeW, 0.14, d), this.darkMarbleMat);
        cap.position.set(x + sx * (pwFull * 0.5 - ledgeW * 0.5), podiumH - 0.07, z);
        parent.add(cap);
      }

      // Street-facing framed glass double entrance doors on EVERY office/loft building!
      const pw = w * 0.52;
      const pd = d * 0.52;
      if (doorFace === 's') this._addExteriorDoor(parent, x, 0, z + pd + 0.08, 0, 4.4, Math.min(3.3, podiumH - 0.35));
      else if (doorFace === 'n') this._addExteriorDoor(parent, x, 0, z - pd - 0.08, Math.PI, 4.4, Math.min(3.3, podiumH - 0.35));
      else if (doorFace === 'e') this._addExteriorDoor(parent, x + pw + 0.08, 0, z, Math.PI / 2, 4.4, Math.min(3.3, podiumH - 0.35));
      else this._addExteriorDoor(parent, x - pw - 0.08, 0, z, -Math.PI / 2, 4.4, Math.min(3.3, podiumH - 0.35));

      // Upper tower shaft: real cut-out see-through windows on furnished floors + matching framed glass windows ALL THE WAY UP to the roof!
      const shaftH = h - podiumH;
      const upperBands = [];
      const upperDecorBands = [];
      const totalFloors = Math.floor((h - 0.15) / 8.0);
      const maxFurnFloors = Math.min(maxWinFloors, totalFloors);
      for (let fl = 1; fl < totalFloors; fl++) {
        const fy = 0.15 + fl * 8.0 - podiumH;
        if (fy + 1.15 >= 0.45 && fy + 3.75 <= shaftH - 0.45) {
          if (fl < maxFurnFloors) upperBands.push({ y0: fy + 1.15, y1: fy + 3.75 });
          else upperDecorBands.push({ y0: fy + 1.15, y1: fy + 3.75 });
        }
      }
      const shaft = makeWindowedShell(w, shaftH, d, this.facadeMats[facadeIdx], upperBands, {
        skipTop: skipMech,
        refW: w,
        refD: d,
        revealDepth: 0.26,
        frameMat: bldgFrameMat,
        revealMat: this.darkMarbleMat,
        upperDecorBands
      });
      shaft.position.set(x, podiumH, z);
      parent.add(shaft);

      if (skipMech) {
        // Hollow outer perimeter cornice rim so Floor 5 stairs rise cleanly with ZERO solid slab blocking them!
        const cMat = isGlass ? this.steelMat : this.marbleMat;
        const cw = w * 1.05;
        const cd = d * 1.05;
        const rimT = Math.max(0.6, (cw - w * 0.72) * 0.5 + 0.12);
        const rimD = Math.max(0.6, (cd - d * 0.72) * 0.5 + 0.12);
        for (const sz of [-1, 1]) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(cw, 0.6, rimD), cMat);
          strip.position.set(x, h + 0.2, z + sz * (cd * 0.5 - rimD * 0.5));
          parent.add(strip);
        }
        for (const sx of [-1, 1]) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(rimT, 0.6, d * 0.74), cMat);
          strip.position.set(x + sx * (cw * 0.5 - rimT * 0.5), h + 0.2, z);
          parent.add(strip);
        }
      } else {
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(w * 1.05, 0.6, d * 1.05), isGlass ? this.steelMat : this.marbleMat);
        cornice.position.set(x, h + 0.2, z);
        parent.add(cornice);
      }

      let topY = h + 0.5;
      if (setback && h > 24) {
        const th = 6.5;
        const tier = makeWindowedShell(
          w * 0.72,
          th,
          d * 0.72,
          this.facadeMats[facadeIdx],
          [],
          {
            skipTop: skipMech,
            refW: w * 0.72,
            refD: d * 0.72,
            frameMat: bldgFrameMat,
            upperDecorBands: [{ y0: 1.5, y1: 4.1 }]
          }
        );
        tier.position.set(x, topY, z);
        parent.add(tier);
        topY += th;
      }
      if (!skipMech) {
        const mech = new THREE.Mesh(new THREE.BoxGeometry(w * 0.38, 2.2, d * 0.38), this.darkMat);
        mech.position.set(x, topY + 1.1, z);
        parent.add(mech);
      }
      return topY;
    };

    // =====================================================================
    // 1. NORTH-WEST (-108, -108): FIRST NATIONAL BANK (Classical Columns!)
    // =====================================================================
    {
      const blk = makeBlockBase(-108, -108);

      // Grand raised classical marble platform (world X: -118..-74, Z: -114..-78, top y = 1.84m)
      const steps = new THREE.Mesh(new THREE.BoxGeometry(44, 1.8, 36), this.marbleMat);
      steps.position.set(12, 0.9, 12);
      blk.add(steps);

      // 8 Real Sculpted Classical Marble Front Stairs descending South from portico (z=-78, y=1.84m) down to sidewalk (z=-72.4, y=0.04m)!
      const bankStepsN = 8;
      const bankStepH = 1.80 / bankStepsN; // 0.225m per riser
      const bankStepD = 0.70;              // 5.6m total run (local z: 30.0 .. 35.6 -> world z: -78.0 .. -72.4)
      for (let si = 0; si < bankStepsN; si++) {
        const sh = (bankStepsN - si) * bankStepH;
        const sz = 30.0 + (si + 0.5) * bankStepD;
        const riser = new THREE.Mesh(new THREE.BoxGeometry(20.0, sh, bankStepD + 0.04), this.marbleMat);
        riser.position.set(12, sh * 0.5, sz);
        blk.add(riser);
      }
      // Flanking classical marble cheek-wall balustrades bordering the grand front staircase
      for (const side of [-1, 1]) {
        const bx = 12 + side * 10.6;
        const cheek = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.85, 5.8), this.marbleMat);
        cheek.position.set(bx, 0.925, 32.9);
        blk.add(cheek);
        this._addWorldBox(blk.position.x + bx, 0.04, blk.position.z + 32.9, 1.25, 1.90, 5.8, true);
      }

      // Main classical Bank Hall: carved ashlar limestone with warm antique bronze windows matching Floor 1 & Floor 2!
      const bankHall = makeWindowedShell(36, 17, 26, this.civicStoneMat, [
        { y0: 1.20, y1: 3.80 },
        { y0: 9.75, y1: 12.35 }
      ], { doorFace: 's', frameMat: this.bronzeMat, revealMat: this.marbleMat });
      bankHall.position.set(12, 1.8, 8);
      blk.add(bankHall);
      this.buildingColliders.push({ minX: -114, maxX: -78, minZ: -113, maxZ: -87, minY: 0, maxY: 20.5 });
      // Solid West, East, North & flanking South marble platform walls (center 20m South staircase stays open to climb cleanly!)
      this._addWorldBox(-117.7, 0.04, -96.0, 0.7, 1.80, 36.0, true);
      this._addWorldBox(-74.3, 0.04, -96.0, 0.7, 1.80, 36.0, true);
      this._addWorldBox(-96.0, 0.04, -113.7, 44.0, 1.80, 0.7, true);
      this._addWorldBox(-112.2, 0.04, -78.3, 11.6, 1.80, 0.7, true);
      this._addWorldBox(-79.8, 0.04, -78.3, 11.6, 1.80, 0.7, true);

      // Recessed glowing bronze grand bank double lobby doorway with handles
      this._addExteriorDoor(blk, 12, 1.8, 21.05, 0, 5.2, 5.6, this.bronzeMat);

      // 6 Towering Fluted Classical Bank Columns along the grand portico facing South (+Z)!
      for (let i = 0; i < 6; i++) {
        const cx = 12 - 15 + i * 6;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.88, 15.5, 12), this.marbleMat);
        col.position.set(cx, 9.6, 26.2);
        blk.add(col);
        this._addWorldBox(blk.position.x + cx, 1.8, blk.position.z + 26.2, 1.7, 15.5, 1.7, false);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.9, 2.1), this.marbleMat);
        cap.position.set(cx, 17.5, 26.2);
        blk.add(cap);
      }

      // Classical Triangular Marble Pediment Gable facing straight South (+Z) over the columns & sign!
      const architrave = new THREE.Mesh(new THREE.BoxGeometry(38, 2.4, 31), this.marbleMat);
      architrave.position.set(12, 19.2, 13);
      blk.add(architrave);

      const pedShape = new THREE.Shape();
      pedShape.moveTo(-19.4, 0);
      pedShape.lineTo(19.4, 0);
      pedShape.lineTo(0, 6.4);
      pedShape.closePath();
      const pedGeo = new THREE.ExtrudeGeometry(pedShape, {
        depth: 3.8,
        bevelEnabled: true,
        bevelThickness: 0.28,
        bevelSize: 0.24,
        bevelSegments: 2
      });
      const pediment = new THREE.Mesh(pedGeo, this.marbleMat);
      pediment.position.set(12, 20.4, 24.4);
      blk.add(pediment);

      // Recessed dark-stone tympanum detail inside the front pediment triangle
      const tympShape = new THREE.Shape();
      tympShape.moveTo(-15.5, 0.55);
      tympShape.lineTo(15.5, 0.55);
      tympShape.lineTo(0, 5.1);
      tympShape.closePath();
      const tympanum = new THREE.Mesh(new THREE.ShapeGeometry(tympShape), this.darkMarbleMat);
      tympanum.position.set(12, 20.4, 28.52);
      blk.add(tympanum);

      const bankDome = new THREE.Mesh(new THREE.SphereGeometry(8.5, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), this.goldMat);
      bankDome.position.set(12, 20.3, 8);
      blk.add(bankDome);

      this._addSign(blk, 'FIRST NATIONAL BANK', 'FEDERAL RESERVE VAULT', 18, 4.4, 12, 20.0, 29.0, 0, '#102418', '#ffd24d');
      this._addSign(blk, 'FIRST NATIONAL BANK', 'EST. 1924', 16, 4.0, 31.4, 16.5, 12, Math.PI / 2, '#102418', '#ffd24d');

      // Adjacent Reserve Office Annex & Vault Tower
      addOfficeBuilding(blk, -24, -18, 26, 34, 28, 0);
      addOfficeBuilding(blk, -24, 20, 22, 20, 22, 2, false);

      // Framed marble street planters with realistic Oak trees flanking the Bank steps
      for (const [px, pz] of [
        [36, 34],
        [-10, 36]
      ]) {
        const planter = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.65, 3.4), this.marbleMat);
        planter.position.set(px, 0.32, pz);
        blk.add(planter);
        this._addWorldBox(blk.position.x + px, 0.04, blk.position.z + pz, 3.4, 0.72, 3.4, true);
        const tree = this._createHyperOakTree(0.92);
        tree.position.set(px, 0.62, pz);
        blk.add(tree);
        this._addWorldBox(blk.position.x + px, 0.62, blk.position.z + pz, 0.85, 4.0, 0.85, false);
      }
    }

    // =====================================================================
    // 2. NORTH (0, -108): APEX CORPORATE WORK TOWERS (Skybridge & Helipad!)
    // =====================================================================
    {
      const blk = makeBlockBase(0, -108);

      const topLeft = addOfficeBuilding(blk, -20, 4, 26, 46, 28, 0, true, true, 5);
      const topRight = addOfficeBuilding(blk, 22, 4, 26, 38, 28, 1, true, false, 4);

      // Iconic Illuminated Glass Skybridge linking the twin corporate work towers flush between x=-7 and x=+9!
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(16.0, 4.2, 6.5), this.glassMat);
      bridge.position.set(1, 22, 4);
      blk.add(bridge);
      const bridgeTrim = new THREE.Mesh(new THREE.BoxGeometry(16.04, 0.45, 7.0), this.cyanAccentMat);
      bridgeTrim.position.set(1, 19.9, 4);
      blk.add(bridgeTrim);

      // Perforated Walkable Rooftop Deck with REAL OPEN STAIRWELL CUTOUT directly above Floor 6's Helipad Stairs!
      const rw = 18.72;
      const rd = 20.16;
      const roofShape = new THREE.Shape();
      roofShape.moveTo(-rw * 0.5, -rd * 0.5);
      roofShape.lineTo(rw * 0.5, -rd * 0.5);
      roofShape.lineTo(rw * 0.5, rd * 0.5);
      roofShape.lineTo(-rw * 0.5, rd * 0.5);
      roofShape.closePath();
      // Open CW cutout hole matching Floor 6 roofHole at local (x = +6.4, z = -5.25 -> shapeY = +5.25, w = 3.4, d = 6.7)!
      const rHole = new THREE.Path();
      rHole.moveTo(6.4 - 1.7, 5.25 - 3.35);
      rHole.lineTo(6.4 - 1.7, 5.25 + 3.35);
      rHole.lineTo(6.4 + 1.7, 5.25 + 3.35);
      rHole.lineTo(6.4 + 1.7, 5.25 - 3.35);
      rHole.closePath();
      roofShape.holes.push(rHole);
      const roofDeck = new THREE.Mesh(new THREE.ShapeGeometry(roofShape), this.darkMarbleMat);
      roofDeck.rotation.x = -Math.PI / 2;
      roofDeck.position.set(-20, topLeft + 0.04, 4);
      blk.add(roofDeck);

      // Walkable Flat Rooftop Helipad ("H") cleanly positioned West of the open stair cutout!
      const heliPad = new THREE.Mesh(
        new THREE.PlaneGeometry(12.2, 12.2),
        new THREE.MeshStandardMaterial({ map: createHelipadTexture(), roughness: 0.7 })
      );
      heliPad.rotation.x = -Math.PI / 2;
      heliPad.position.set(-21.8, topLeft + 0.14, 4.5);
      blk.add(heliPad);

      // Low perimeter safety parapet around the Helipad Rooftop (keeps player safe while still jumpable!)
      const pH = 0.85;
      for (const sz of [-1, 1]) {
        const pBar = new THREE.Mesh(new THREE.BoxGeometry(rw, pH, 0.35), this.steelMat);
        pBar.position.set(-20, topLeft + pH * 0.5, 4 + sz * (rd * 0.5 - 0.18));
        blk.add(pBar);
        this._addWorldBox(-20, topLeft, -104 + sz * (rd * 0.5 - 0.18), rw, pH, 0.42, true);
      }
      for (const sx of [-1, 1]) {
        const pBar = new THREE.Mesh(new THREE.BoxGeometry(0.35, pH, rd), this.steelMat);
        pBar.position.set(-20 + sx * (rw * 0.5 - 0.18), topLeft + pH * 0.5, 4);
        blk.add(pBar);
        this._addWorldBox(-20 + sx * (rw * 0.5 - 0.18), topLeft, -104, 0.42, pH, rd, true);
      }

      // Open-sky 3-sided steel safety railing framing the roof stair cutout (leaves South-Right stair exit open onto the Helipad!)
      const hx = -20 + 6.4;
      const hz = 4 - 5.25;
      const hhw = 1.72;
      const hhd = 3.38;
      const addRoofRail = (x1, z1, x2, z2, nPosts) => {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const len = Math.hypot(dx, dz);
        const ang = Math.atan2(dx, dz);
        for (const [ry, rad] of [[0.96, 0.032], [0.50, 0.020]]) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len + 0.05, 8), this.steelMat);
          bar.rotation.x = Math.PI / 2;
          bar.rotation.z = -ang;
          bar.position.set((x1 + x2) * 0.5, topLeft + ry, (z1 + z2) * 0.5);
          blk.add(bar);
        }
        for (let i = 0; i <= nPosts; i++) {
          const t = i / nPosts;
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.98, 6), this.steelMat);
          post.position.set(x1 + dx * t, topLeft + 0.49, z1 + dz * t);
          blk.add(post);
        }
      };
      addRoofRail(hx - hhw, hz - hhd, hx + hhw, hz - hhd, 3);
      addRoofRail(hx - hhw, hz - hhd, hx - hhw, hz + hhd, 4);
      addRoofRail(hx + hhw, hz - hhd, hx + hhw, hz + hhd, 4);
      addRoofRail(hx - hhw, hz + hhd, hx, hz + hhd, 2);
      this._addSign(blk, '🚁 HELIPAD STAIRS', 'STAIRS DOWN TO LOBBY', 3.4, 0.95, hx - hhw - 0.12, topLeft + 1.55, hz, -Math.PI / 2, '#0a2238', '#00e5ff');

      this._addSign(blk, 'APEX CORP', 'CORPORATE WORK TOWERS', 18, 4.6, 1, 26.5, 8.2, 0, '#0a182e', '#00e5ff');
      this._addSign(blk, 'WORLD TRADE OFFICES', 'EXECUTIVE CENTER', 16, 4.0, 22, 16, 18.6, 0, '#0e1726', '#ffd24d');

      // Rear office annex
      addOfficeBuilding(blk, 0, -28, 52, 26, 20, 3, false);
      void topRight;
    }

    // =====================================================================
    // 3. NORTH-EAST (+108, -108): METRO POLICE HQ & CIVIC COURTHOUSE
    // =====================================================================
    {
      const blk = makeBlockBase(108, -108);

      // Imposing Granite & Blue-Glass Police HQ
      addOfficeBuilding(blk, -16, 14, 34, 28, 28, 0, true);
      this._addSign(blk, 'METRO POLICE HQ', 'HIGHWAY PATROL PRECINCT 01', 18, 4.8, -16, 16.5, 28.6, 0, '#0c1c3b', '#3b9eff');
      this._addSign(blk, 'POLICE HQ', 'DISPATCH CENTER', 15, 4.2, -33.6, 16.5, 14, -Math.PI / 2, '#0c1c3b', '#ff3b5c');

      // Rooftop steel radio communications mast with glowing red beacon
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.85, 22, 6), this.steelMat);
      mast.position.set(-16, 44, 14);
      blk.add(mast);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 8), this.redLampMat);
      beacon.position.set(-16, 55.2, 14);
      blk.add(beacon);

      // Civic Courthouse & Precinct Tower
      addOfficeBuilding(blk, 22, -16, 28, 34, 32, 3, true);
      addOfficeBuilding(blk, -18, -24, 26, 22, 20, 2, false);
    }

    // =====================================================================
    // 4. WEST (-108, 0): METRO INVESTMENT BANK & STOCK EXCHANGE (LED Ticker!)
    // =====================================================================
    {
      const blk = makeBlockBase(-108, 0);

      // Sleek Obsidian & Gold Investment Bank Tower facing East toward Central Fountain Plaza!
      addOfficeBuilding(blk, 14, -8, 30, 50, 30, 1, true, false, 4);

      // Live scrolling glowing LED financial stock ticker wrapping the bank podium!
      this.stockTickerTex = createStockTickerTexture();
      const tickerMat = new THREE.MeshBasicMaterial({ map: this.stockTickerTex });
      const tickerEast = new THREE.Mesh(new THREE.PlaneGeometry(31.6, 3.0), tickerMat);
      tickerEast.rotation.y = Math.PI / 2;
      tickerEast.position.set(29.8, 7.2, -8);
      blk.add(tickerEast);

      const tickerSouth = new THREE.Mesh(new THREE.PlaneGeometry(31.6, 3.0), tickerMat);
      tickerSouth.position.set(14, 7.2, 7.8);
      blk.add(tickerSouth);

      this._addSign(blk, 'METRO BANK', 'GLOBAL INVESTMENT TOWER', 18, 4.8, 29.8, 17, -8, Math.PI / 2, '#0b101d', '#ffd24d');
      this._addSign(blk, 'STOCK EXCHANGE', 'WALL PLAZA', 15, 3.8, 14, 15, 7.8, 0, '#0b101d', '#24ff88');

      // Adjacent Brick Law & Accounting Work Buildings
      addOfficeBuilding(blk, -22, 18, 28, 24, 28, 2, false);
      addOfficeBuilding(blk, -22, -22, 26, 32, 26, 0, true);
      addOfficeBuilding(blk, 18, 26, 24, 18, 22, 3, false);
    }

    // =====================================================================
    // 5. EAST (+108, 0): TECH WORK CAMPUS & 24H COFFEE CORNER
    // =====================================================================
    {
      const blk = makeBlockBase(108, 0);

      // Futuristic Stepped Glass Tech Hub with hollow exterior perimeter cyan architectural LED ribs!
      addOfficeBuilding(blk, 8, -10, 34, 42, 32, 0, true, false, 4);
      for (const cy of [12, 24, 36]) {
        for (const sz of [-1, 1]) {
          const ribNS = new THREE.Mesh(new THREE.BoxGeometry(34.6, 0.45, 0.32), this.cyanAccentMat);
          ribNS.position.set(8, cy, -10 + sz * 16.16);
          blk.add(ribNS);
        }
        for (const sx of [-1, 1]) {
          const ribEW = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 32.6), this.cyanAccentMat);
          ribEW.position.set(8 + sx * 17.16, cy, -10);
          blk.add(ribEW);
        }
      }
      this._addSign(blk, 'TECH HUB', 'INNOVATION WORK CAMPUS', 18, 4.6, -9.4, 18, -10, -Math.PI / 2, '#081b26', '#00e5ff');

      // Cozy Corner 24H Metro Coffee & Work Café: warm red-brown brick with matching walnut wood framed windows!
      const cafe = makeWindowedShell(20, 9.5, 20, this.facadeMats[2], [{ y0: 1.20, y1: 3.80 }], { doorFace: 's', frameMat: this.woodMat, revealMat: this.woodMat });
      cafe.position.set(-24, 0, 24);
      blk.add(cafe);
      this.buildingColliders.push({ minX: 74, maxX: 94, minZ: 14, maxZ: 34, minY: 0, maxY: 9.6 });
      const awning = new THREE.Mesh(new THREE.BoxGeometry(21.4, 0.45, 3.6), this.cafeAwningMat);
      awning.position.set(-24, 4.3, 34.8);
      awning.rotation.x = 0.28;
      blk.add(awning);
      this._addExteriorDoor(blk, -24, 0, 34.18, 0, 3.4, 3.0, this.woodMat);
      this._addExteriorDoor(blk, -34.15, 0, 24, -Math.PI / 2, 3.4, 3.0, this.woodMat);
      this._addSign(blk, '24H COFFEE', 'METRO BISTRO', 12, 3.2, -34.3, 7.2, 24, -Math.PI / 2, '#2b1610', '#ffcf70');

      const cafePalm = this._createHyperPalmTree(9.5);
      cafePalm.position.set(-37, 0, 37);
      blk.add(cafePalm);
      this._addWorldBox(blk.position.x - 37, 0.04, blk.position.z + 37, 0.7, 4.5, 0.7, false);

      // Rear Office Tower
      addOfficeBuilding(blk, 16, 26, 26, 28, 24, 1, true);
      addOfficeBuilding(blk, -24, -24, 22, 22, 22, 3, false);
    }

    // =====================================================================
    // 6. SOUTH-WEST (-108, +108): GRAND HOTEL & SHOPPING GALLERIA
    // =====================================================================
    {
      const blk = makeBlockBase(-108, 108);

      // Luxury Art-Deco Grand Hotel Tower
      addOfficeBuilding(blk, 14, -14, 30, 44, 28, 2, true, false, 4);
      const marquee = new THREE.Mesh(
        new THREE.BoxGeometry(16, 1.4, 6),
        new THREE.MeshStandardMaterial({ color: 0x8a1024, roughness: 0.35 })
      );
      marquee.position.set(14, 5.2, -30.5);
      blk.add(marquee);
      this._addSign(blk, 'GRAND HOTEL', '★★★★★ LUXURY SUITES', 16, 4.4, 14, 14, -28.6, Math.PI, '#380914', '#ffd24d');
      this._addSign(blk, 'GRAND HOTEL', 'DOWNTOWN', 15, 4.0, 29.6, 16, -14, Math.PI / 2, '#380914', '#ffd24d');

      // Glass-Domed City Shopping Galleria: urban grey brick with brushed steel architectural windows!
      const mall = makeWindowedShell(36, 13, 30, this.facadeMats[3], [{ y0: 1.20, y1: 3.80 }], { doorFace: 'n', frameMat: this.steelMat, revealMat: this.darkMarbleMat });
      mall.position.set(-20, 0, 16);
      blk.add(mall);
      this.buildingColliders.push({ minX: -146, maxX: -110, minZ: 109, maxZ: 139, minY: 0, maxY: 13.1 });
      this._addExteriorDoor(blk, -20, 0, 0.9, Math.PI, 6.2, 3.8, this.steelMat);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(12, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), this.glassMat);
      dome.position.set(-20, 13, 16);
      blk.add(dome);
      this._addSign(blk, 'CITY GALLERIA', 'SHOPPING & DINING', 16, 3.8, -20, 11, 0.5, Math.PI, '#122238', '#ff8fab');

      // Palms & oaks framing the Luxury Grand Hotel porte-cochère entrance
      for (const [px, pz] of [
        [32, -35],
        [-4, -35]
      ]) {
        const palm = this._createHyperPalmTree(10.5);
        palm.position.set(px, 0, pz);
        blk.add(palm);
        this._addWorldBox(blk.position.x + px, 0.04, blk.position.z + pz, 0.7, 4.5, 0.7, false);
      }
    }

    // =====================================================================
    // 7. SOUTH (0, +108): METRO GENERAL HOSPITAL & DOMED CITY HALL
    // =====================================================================
    {
      const blk = makeBlockBase(0, 108);

      // Crisp Modern Precast White Concrete Metro Hospital with brushed silver aluminum clinical windows on all 3 floors!
      const hosp = makeWindowedShell(32, 24, 26, this.hospitalMat, [
        { y0: 1.25, y1: 3.85 },
        { y0: 9.25, y1: 11.85 },
        { y0: 17.25, y1: 19.85 }
      ], { doorFace: 'n', frameMat: this.steelMat, revealMat: this.whiteMat });
      hosp.position.set(20, 0, 8);
      blk.add(hosp);
      this.buildingColliders.push({ minX: 4, maxX: 36, minZ: 103, maxZ: 129, minY: 0, maxY: 24.1 });
      this._addExteriorDoor(blk, 20, 0, -5.12, Math.PI, 5.6, 3.5, this.steelMat);
      const ambCanopy = new THREE.Mesh(new THREE.BoxGeometry(14, 0.6, 7), this.steelMat);
      ambCanopy.position.set(20, 4.6, -8.5);
      blk.add(ambCanopy);
      for (const sx of [14, 26]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.6, 8), this.steelMat);
        post.position.set(sx, 2.3, -11.5);
        blk.add(post);
        this._addWorldBox(blk.position.x + sx, 0.04, blk.position.z - 11.5, 0.55, 4.6, 0.55, false);
      }
      // Glowing Red Medical Cross on facade
      const crossH = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.0, 0.5), this.redLampMat);
      crossH.position.set(20, 19, -5.2);
      blk.add(crossH);
      const crossV = new THREE.Mesh(new THREE.BoxGeometry(2.0, 6.5, 0.5), this.redLampMat);
      crossV.position.set(20, 19, -5.2);
      blk.add(crossV);
      this._addSign(blk, 'METRO HOSPITAL', '24H EMERGENCY CENTER', 16, 4.0, 20, 11.5, -5.3, Math.PI, '#ffffff', '#e61c2e', '#101828');

      // Neoclassical Domed City Hall: carved ashlar limestone with warm antique bronze windows!
      const hall = makeWindowedShell(34, 16, 26, this.civicStoneMat, [{ y0: 1.25, y1: 3.85 }], { doorFace: 'n', frameMat: this.bronzeMat, revealMat: this.marbleMat });
      hall.position.set(-20, 0, -12);
      blk.add(hall);
      this.buildingColliders.push({ minX: -37, maxX: -3, minZ: 83, maxZ: 109, minY: 0, maxY: 16.1 });
      this._addExteriorDoor(blk, -20, 0, -25.12, Math.PI, 5.2, 4.4, this.bronzeMat);
      for (let c = 0; c < 4; c++) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 14, 10), this.marbleMat);
        col.position.set(-29 + c * 6, 7, -26.2);
        blk.add(col);
        this._addWorldBox(blk.position.x - 29 + c * 6, 0.04, blk.position.z - 26.2, 1.5, 14, 1.5, false);
      }
      const hallDome = new THREE.Mesh(new THREE.SphereGeometry(9.5, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), this.marbleMat);
      hallDome.position.set(-20, 16, -12);
      blk.add(hallDome);
      const cupola = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 3.2, 10), this.warmWindowMat);
      cupola.position.set(-20, 25.5, -12);
      blk.add(cupola);
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.55, 5.5, 8), this.goldMat);
      spire.position.set(-20, 29.8, -12);
      blk.add(spire);
      this._addSign(blk, 'CITY HALL', 'CIVIC PLAZA SOUTH', 16, 4.0, -20, 13.5, -26.8, Math.PI, '#182232', '#ffd24d');

      addOfficeBuilding(blk, -18, 24, 26, 22, 20, 3, false);

      // Civic plaza oaks flanking City Hall & Hospital approach facing the Fountain
      for (const [px, pz] of [
        [-38, -34],
        [4, -34],
        [36, -34]
      ]) {
        const planter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.6, 3.2), this.marbleMat);
        planter.position.set(px, 0.3, pz);
        blk.add(planter);
        this._addWorldBox(blk.position.x + px, 0.04, blk.position.z + pz, 3.2, 0.65, 3.2, true);
        const oak = this._createHyperOakTree(0.88);
        oak.position.set(px, 0.58, pz);
        blk.add(oak);
        this._addWorldBox(blk.position.x + px, 0.58, blk.position.z + pz, 0.8, 4.0, 0.8, false);
      }
    }

    // =====================================================================
    // 8. SOUTH-EAST (+108, +108): MULTI-LEVEL PARKING GARAGE & WORK LOFTS
    // =====================================================================
    {
      const blk = makeBlockBase(108, 108);

      // Realistic Open Multi-Level Concrete Parking Garage with interior fluorescent deck lighting!
      const deckW = 34;
      const deckD = 28;
      for (let f = 0; f < 5; f++) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.7, deckD), this.concreteMat);
        slab.position.set(-16, f * 3.6 + 0.35, -14);
        blk.add(slab);
        const wallF = new THREE.Mesh(new THREE.BoxGeometry(deckW, 1.15, 0.45), this.concreteMat);
        wallF.position.set(-16, f * 3.6 + 1.0, -14 - deckD * 0.5 + 0.25);
        blk.add(wallF);
        this._addWorldBox(blk.position.x - 16, f * 3.6 + 0.45, blk.position.z - 14 - deckD * 0.5 + 0.25, deckW, 1.15, 0.55, true);
        const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, deckD), this.concreteMat);
        wallL.position.set(-16 - deckW * 0.5 + 0.25, f * 3.6 + 1.0, -14);
        blk.add(wallL);
        this._addWorldBox(blk.position.x - 16 - deckW * 0.5 + 0.25, f * 3.6 + 0.45, blk.position.z - 14, 0.55, 1.15, deckD, true);
        if (f < 4) {
          // Warm glowing interior garage light strip visible between decks
          const deckLight = new THREE.Mesh(new THREE.BoxGeometry(24, 0.22, 1.2), this.bulbMat);
          deckLight.position.set(-16, f * 3.6 + 3.2, -24);
          blk.add(deckLight);
        }
      }
      // Corner concrete columns of the parking deck
      for (const px of [-32, -16, 0]) {
        for (const pz of [-27, -1]) {
          const col = new THREE.Mesh(new THREE.BoxGeometry(1.1, 16, 1.1), this.concreteMat);
          col.position.set(px, 8, pz);
          blk.add(col);
          this._addWorldBox(blk.position.x + px, 0, blk.position.z + pz, 1.2, 16, 1.2, false);
        }
      }
      this._addSign(blk, 'P  PARKING TOWER', 'DOWNTOWN MULTI-LEVEL GARAGE', 16, 4.2, -33.4, 12.5, -14, -Math.PI / 2, '#0c2448', '#78d2ff');

      // Brick Work Lofts & Business Center
      addOfficeBuilding(blk, 22, -10, 26, 30, 32, 2, true);
      addOfficeBuilding(blk, 14, 26, 34, 24, 22, 0, false);
      addOfficeBuilding(blk, -22, 24, 24, 20, 24, 3, false);
    }
  }

  /**
   * Builds 8 realistic paved downtown Surface Parking Lots holding 1 of EACH of the 100 unique cars!
   * Car 3D meshes are lazy-built & distance-culled per lot (140m) for locked 60 FPS driving!
   */
  _buildParkingLots() {
    const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.90, metalness: 0.06 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xe6b822, roughness: 0.65 });
    const unlockRingGeo = new THREE.RingGeometry(1.75, 2.08, 24);
    unlockRingGeo.rotateX(-Math.PI / 2);
    const unlockRingMat = new THREE.MeshBasicMaterial({
      color: 0xffcf38,
      transparent: true,
      opacity: 0.80,
      side: THREE.DoubleSide
    });

    const lotPlates = [
      'LOT-001', 'PKN-102', 'CTY-203', 'URB-304', 'DWT-405', 'MTR-506', 'STR-607', 'GTW-708', 'SPD-809', 'VEL-910'
    ];

    // Batch ALL stall stripes & wheel stops across all 8 lots into just 2 InstancedMeshes (saves ~220 draw calls!)
    const stripeGeo = new THREE.PlaneGeometry(0.14, 5.2);
    stripeGeo.rotateX(-Math.PI / 2);
    const instStripes = new THREE.InstancedMesh(stripeGeo, lineMat, 220);
    instStripes.count = 0;
    this.scene.add(instStripes);

    const stopGeo = new THREE.BoxGeometry(1.75, 0.14, 0.22);
    const instStops = new THREE.InstancedMesh(stopGeo, curbMat, 120);
    instStops.count = 0;
    this.scene.add(instStops);

    const pushBatch = (inst, x, y, z) => {
      this._dummy.position.set(x, y, z);
      this._dummy.rotation.set(0, 0, 0);
      this._dummy.scale.set(1, 1, 1);
      this._dummy.updateMatrix();
      inst.setMatrixAt(inst.count++, this._dummy.matrix);
    };

    let carCursor = 0;
    for (const def of PARKING_LOT_DEFS) {
      // Static paved asphalt surface + crisp white painted stall stripes (always visible & ultra-cheap!)
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(def.w, def.d), asphaltMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(def.cx, 0.065, def.cz);
      pad.receiveShadow = true;
      this.scene.add(pad);

      // Paved Driveway Apron connecting this Parking Lot straight out through the open road barrier onto the avenue!
      const roadCoord = gridIndexToWorld(def.roadIdx);
      if (def.axis === 'ns') {
        const edgeX = def.cx > roadCoord ? def.cx - def.w * 0.5 : def.cx + def.w * 0.5;
        const roadEdgeX = def.cx > roadCoord ? roadCoord + 6.8 : roadCoord - 6.8;
        const apLen = Math.abs(edgeX - roadEdgeX) + 1.0;
        const apron = new THREE.Mesh(new THREE.PlaneGeometry(apLen, 12.2), asphaltMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set((edgeX + roadEdgeX) * 0.5, 0.062, def.cz);
        this.scene.add(apron);
        for (const ez of [-5.8, 5.8]) {
          const line = new THREE.Mesh(new THREE.PlaneGeometry(apLen, 0.22), lineMat);
          line.rotation.x = -Math.PI / 2;
          line.position.set((edgeX + roadEdgeX) * 0.5, 0.074, def.cz + ez);
          this.scene.add(line);
        }
      } else {
        const edgeZ = def.cz > roadCoord ? def.cz - def.d * 0.5 : def.cz + def.d * 0.5;
        const roadEdgeZ = def.cz > roadCoord ? roadCoord + 6.8 : roadCoord - 6.8;
        const apLen = Math.abs(edgeZ - roadEdgeZ) + 1.0;
        const apron = new THREE.Mesh(new THREE.PlaneGeometry(12.2, apLen), asphaltMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set(def.cx, 0.062, (edgeZ + roadEdgeZ) * 0.5);
        this.scene.add(apron);
        for (const ex of [-5.8, 5.8]) {
          const line = new THREE.Mesh(new THREE.PlaneGeometry(0.22, apLen), lineMat);
          line.rotation.x = -Math.PI / 2;
          line.position.set(def.cx + ex, 0.074, (edgeZ + roadEdgeZ) * 0.5);
          this.scene.add(line);
        }
      }

      // Painted stall stripes & lazy-built car group (for E-W lots, carve a 6.8m exit lane right through the street-facing row!)
      const usableW = def.w - 2.0;
      const rowOffset = def.d * 0.27;
      const roadSideRow = def.axis === 'ew' ? (def.cz < roadCoord ? 1 : 0) : -1;

      const getRowStallCenters = (r) => {
        const centers = [];
        if (r === roadSideRow) {
          const gapHalf = 3.45; // 6.9m clear exit throat right onto the driveway apron!
          const leftCount = Math.floor(def.cols / 2);
          const rightCount = def.cols - leftCount;
          const halfSpan = usableW * 0.5 - gapHalf;
          const leftStep = halfSpan / leftCount;
          const rightStep = halfSpan / rightCount;
          for (let c = 0; c < leftCount; c++) {
            centers.push(def.cx - usableW * 0.5 + (c + 0.5) * leftStep);
          }
          for (let c = 0; c < rightCount; c++) {
            centers.push(def.cx + gapHalf + (c + 0.5) * rightStep);
          }
          return { centers, leftCount, leftStep, rightStep, gapHalf };
        }
        const step = usableW / def.cols;
        for (let c = 0; c < def.cols; c++) {
          centers.push(def.cx - usableW * 0.5 + (c + 0.5) * step);
        }
        return { centers, step };
      };

      for (let r = 0; r < def.rows; r++) {
        const rz = r === 0 ? -rowOffset : rowOffset;
        const layout = getRowStallCenters(r);
        if (r === roadSideRow) {
          for (let c = 0; c <= layout.leftCount; c++) {
            const lx = def.cx - usableW * 0.5 + c * layout.leftStep;
            pushBatch(instStripes, lx, 0.075, def.cz + rz);
          }
          const rightCount = def.cols - layout.leftCount;
          for (let c = 0; c <= rightCount; c++) {
            const lx = def.cx + layout.gapHalf + c * layout.rightStep;
            pushBatch(instStripes, lx, 0.075, def.cz + rz);
          }
        } else {
          for (let c = 0; c <= def.cols; c++) {
            const lx = def.cx - usableW * 0.5 + c * layout.step;
            pushBatch(instStripes, lx, 0.075, def.cz + rz);
          }
        }
      }

      // Parking lot sign post at corner
      const signPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 3.6, 6), this.steelMat);
      signPole.position.set(def.cx - def.w * 0.5 + 0.8, 1.8, def.cz - def.d * 0.5 + 0.8);
      this.scene.add(signPole);
      this._addSign(
        this.scene,
        `P  ${def.short}`,
        `${def.cols * def.rows} CARS • PUBLIC PARKING`,
        4.6, 1.45,
        def.cx - def.w * 0.5 + 0.8, 3.7, def.cz - def.d * 0.5 + 0.8,
        0, '#0c2d68', '#ffcf38', '#ffffff', true
      );

      // Lazy-built car group for this parking lot (zero startup lag!)
      const carGroup = new THREE.Group();
      carGroup.visible = false;
      this.scene.add(carGroup);

      const stalls = [];
      for (let r = 0; r < def.rows; r++) {
        const rz = r === 0 ? -rowOffset : rowOffset;
        const yaw = r === 0 ? Math.PI : 0; // Both rows nose-in cleanly facing the central aisle!
        const { centers } = getRowStallCenters(r);
        for (let c = 0; c < centers.length && carCursor < CAR_CATALOG.length; c++) {
          const spec = CAR_CATALOG[carCursor];
          const sx = centers[c];
          const sz = def.cz + rz;

          // Yellow concrete wheel stop in front of each stall (batched InstancedMesh!)
          pushBatch(instStops, sx, 0.11, sz + (r === 0 ? -2.25 : 2.25));

          const stall = {
            spec,
            carIdx: carCursor,
            plate: `${lotPlates[carCursor % lotPlates.length].slice(0, 4)}${String(100 + carCursor).slice(-3)}`,
            x: sx,
            z: sz,
            yaw,
            lot: def,
            mesh: null,
            ring: null,
            taken: false
          };
          stalls.push(stall);
          this.parkingLotStalls.push(stall);
          carCursor++;
        }
      }

      this.parkingLots.push({
        def,
        group: carGroup,
        built: false,
        stalls
      });
    }
    instStripes.instanceMatrix.needsUpdate = true;
    instStops.instanceMatrix.needsUpdate = true;
  }

  /**
   * Lazily spawns & distance-culls the 8 downtown parking lots (100 unique cars total!) at locked 60 FPS!
   */
  updateParkingLots(camX, camZ, ownedSet, hiddenCarId = null) {
    const maxDistSq = 96 * 96;
    for (const lot of this.parkingLots) {
      const dx = lot.def.cx - camX;
      const dz = lot.def.cz - camZ;
      const near = dx * dx + dz * dz <= maxDistSq;
      if (near && !lot.built) {
        lot.built = true;
        for (const st of lot.stalls) {
          const car = createPlayerCar(st.spec, st.plate, { lite: true, staticParked: true });
          car.position.set(st.x, 0.06, st.z);
          car.rotation.set(0, st.yaw, 0);
          car.matrixAutoUpdate = false;
          car.updateMatrix();
          car.traverse((ch) => {
            ch.matrixAutoUpdate = false;
            ch.updateMatrix();
          });
          lot.group.add(car);
          st.mesh = car;
        }
      }
      lot.group.visible = near;
      if (near && lot.built) {
        for (const st of lot.stalls) {
          const isHidden = st.taken || st.spec.id === hiddenCarId;
          if (st.mesh) st.mesh.visible = !isHidden;
        }
      }
    }
  }

  /**
   * Outer perimeter buildings strictly INSIDE the blue Map Boundary Dome (zero buildings past or poking through the dome!).
   */
  _buildOuterSkylineBackdrop() {
    const ringCoords = [];

    // Candidate first-ring perimeter slots lining the outer Ring Boulevards (+/-210)
    for (let x = -220; x <= 220; x += 36) {
      for (const z of [-210, 210]) {
        ringCoords.push([x, z]);
      }
    }
    for (let z = -175; z <= 175; z += 36) {
      for (const x of [-210, 210]) {
        ringCoords.push([x, z]);
      }
    }

    const maxR = MAP_DOME.radius - 3.0;
    const maxH = MAP_DOME.height - 3.0;

    ringCoords.forEach(([x, z], idx) => {
      const mIdx = idx % this.facadeMats.length;
      const w = 22 + ((idx * 37) % 12);
      const d = 22 + ((idx * 53) % 12);
      const h = 26 + ((idx * 71) % 44);

      // Exclude ANY building whose footprint or roof corner extends past or pokes through the blue dome!
      const farX = Math.abs(x) + w * 0.5;
      const farZ = Math.abs(z) + d * 0.5;
      if (Math.hypot(farX / maxR, farZ / maxR, h / maxH) > 1.0) return;

      const doorFace = z === -210 ? 's' : z === 210 ? 'n' : x === -210 ? 'e' : 'w';
      const totalFloors = Math.max(1, Math.floor((h - 0.15) / 8.0));
      const furnFloors = Math.min(3, totalFloors);
      const bands = [];
      const upperDecorBands = [];
      for (let fl = 0; fl < totalFloors; fl++) {
        const band = { y0: 0.15 + fl * 8.0 + 1.15, y1: 0.15 + fl * 8.0 + 3.75 };
        if (fl < furnFloors) bands.push(band);
        else upperDecorBands.push(band);
      }
      const outerFrameMat =
        mIdx === 0 ? this.darkMat
          : mIdx === 1 ? this.bronzeMat
            : mIdx === 2 ? this.woodMat
              : this.steelMat;
      const bldg = this._makeWindowedShell(w, h, d, this.facadeMats[mIdx], bands, { doorFace, frameMat: outerFrameMat, revealMat: this.darkMarbleMat, upperDecorBands });
      bldg.position.set(x, 0, z);
      this.scene.add(bldg);

      this.extraInteriorBuildings.push({ x, z, w, d, h, isOuter: true });
      this.buildingColliders.push({ minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, minY: 0, maxY: h });
      // Add an exterior entrance door facing inward toward the outer Ring Boulevard!
      if (z === -210) this._addExteriorDoor(this.scene, x, 0.04, z + d * 0.5 + 0.06, 0, 4.2, 3.3);
      else if (z === 210) this._addExteriorDoor(this.scene, x, 0.04, z - d * 0.5 - 0.06, Math.PI, 4.2, 3.3);
      else if (x === -210) this._addExteriorDoor(this.scene, x + w * 0.5 + 0.06, 0.04, z, Math.PI / 2, 4.2, 3.3);
      else if (x === 210) this._addExteriorDoor(this.scene, x - w * 0.5 - 0.06, 0.04, z, -Math.PI / 2, 4.2, 3.3);
    });
  }

  /**
   * Builds a smooth, clean translucent blue boundary dome marking the exact playable map zone (zero grid lines, 1 draw call!).
   */
  _buildMapBoundaryDome() {
    const R = MAP_DOME.radius;
    const H = MAP_DOME.height;

    this.domeUniforms = {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector3(0, 1.5, 42) },
      uRadius: { value: R },
      uHeight: { value: H }
    };

    const domeMat = new THREE.ShaderMaterial({
      uniforms: this.domeUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
      fog: false,
      vertexShader: `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uPlayerPos;
        uniform float uHeight;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          float elev = clamp(vWorldPos.y / uHeight, 0.0, 1.0);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 N = normalize(vWorldNormal);

          // Crisp smooth Fresnel glass rim glow so the curved blue dome is unmistakable from anywhere on the map (zero lines!)
          float fresnel = pow(1.0 - abs(dot(N, V)), 1.55) * 0.42;

          // Rich luminous sky-blue base transition where the dome meets the ground
          float baseGlow = pow(1.0 - elev, 4.0) * 0.44;

          // Vivid cyan-blue proximity bloom as you approach the boundary wall
          float pDist = length(vWorldPos - uPlayerPos);
          float prox = smoothstep(48.0, 3.0, pDist) * 0.38;

          vec3 baseBlue = vec3(0.06, 0.56, 1.0);
          vec3 glowCyan = vec3(0.38, 0.86, 1.0);
          vec3 col = mix(baseBlue, glowCyan, clamp(fresnel * 0.8 + baseGlow * 0.9 + prox, 0.0, 1.0));

          float baseAlpha = mix(0.42, 0.24, elev);
          float alpha = clamp(baseAlpha + fresnel + baseGlow + prox, 0.0, 0.84);

          gl_FragColor = vec4(col, alpha);
        }
      `
    });

    const domeGeo = new THREE.SphereGeometry(1, 56, 28, 0, Math.PI * 2, 0, Math.PI * 0.505);
    this.boundaryDome = new THREE.Mesh(domeGeo, domeMat);
    this.boundaryDome.scale.set(R, H, R);
    this.boundaryDome.position.set(0, -0.5, 0);
    this.boundaryDome.renderOrder = 12;
    this.boundaryDome.frustumCulled = false;
    this.boundaryDome.matrixAutoUpdate = false;
    this.boundaryDome.updateMatrix();
    this.scene.add(this.boundaryDome);
  }

  /**
   * Smoothly animates the Central Water Fountain jets/ripples, scrolls the Bank LED Stock Ticker,
   * and updates the blue Map Boundary Dome proximity glow (< 0.1ms/frame!)
   */
  update(dt, px = 0, py = 1.5, pz = 0) {
    this.fountainClock += dt;

    if (this.domeUniforms) {
      this.domeUniforms.uTime.value = this.fountainClock;
      this.domeUniforms.uPlayerPos.value.set(px, py, pz);
    }

    // Animate lightweight seasonal weather particles (Winter snow, Spring petals, Summer fireflies, Fall leaves — 1 draw call!)
    if (this.seasonParticles && this.seasonParticles.visible) {
      const posAttr = this.seasonParticles.geometry.attributes.position;
      const arr = posAttr.array;
      const ph = this.seasonParticlePhases;
      const sid = this.activeSeasonId;
      const vy = sid === 'summer' ? 1.15 : sid === 'winter' ? -4.2 : sid === 'spring' ? -2.4 : -3.4;
      const sway = sid === 'fall' ? 3.2 : sid === 'spring' ? 2.4 : 1.4;
      const clk = this.fountainClock;
      for (let i = 0; i < ph.length; i++) {
        const i3 = i * 3;
        arr[i3] += Math.sin(clk * 1.4 + ph[i]) * sway * dt;
        arr[i3 + 1] += vy * dt;
        arr[i3 + 2] += Math.cos(clk * 1.2 + ph[i] * 1.3) * sway * dt;
        if (arr[i3 + 1] < 0.2) arr[i3 + 1] = 26.0;
        else if (arr[i3 + 1] > 26.5) arr[i3 + 1] = 0.4;
        // Keep particle volume centered softly around the player's current world position
        const dx = arr[i3] - px;
        if (dx > 45) arr[i3] -= 90;
        else if (dx < -45) arr[i3] += 90;
        const dz = arr[i3 + 2] - pz;
        if (dz > 45) arr[i3 + 2] -= 90;
        else if (dz < -45) arr[i3 + 2] += 90;
      }
      posAttr.needsUpdate = true;
    }

    // Smoothly animate swinging exterior double entrance doors (updates ONLY the active swinging door's 2 instances -> 0 FPS cost!)
    const doorRate = Math.min(1, dt * 8.5);
    let doorMoved = false;
    for (let i = 0; i < this.exteriorDoors.length; i++) {
      const ed = this.exteriorDoors[i];
      if (ed.leafIdxL === undefined) continue;
      if (ed.closeTimer > 0) {
        ed.closeTimer -= dt;
        if (ed.closeTimer <= 0) ed.targetAngle = 0;
      }
      if (Math.abs(ed.targetAngle - ed.curAngle) > 0.002) {
        ed.curAngle += (ed.targetAngle - ed.curAngle) * doorRate;
        this._updateExteriorDoorInstance(ed);
        doorMoved = true;
      }
    }
    if (doorMoved) {
      this.instDoorGlass.instanceMatrix.needsUpdate = true;
      this.instDoorHandle.instanceMatrix.needsUpdate = true;
      if (this.instDoorWreath) this.instDoorWreath.instanceMatrix.needsUpdate = true;
    }

    if (this.fountainWaterTex) {
      this.fountainWaterTex.rotation = this.fountainClock * 0.18;
      this.fountainWaterTex.center.set(0.5, 0.5);
    }

    if (this.stockTickerTex) {
      this.stockTickerTex.offset.x += dt * 0.16;
    }

    if (this.fountainMistSprites) {
      for (let i = 0; i < this.fountainMistSprites.length; i++) {
        const p = this.fountainMistSprites[i];
        p.phase = (p.phase + dt * p.speed) % 1;
        const t = p.phase;
        const ca = Math.cos(p.angle);
        const sa = Math.sin(p.angle);

        if (p.isCenter) {
          const r = 0.25 + t * 3.6;
          const y = 11.4 + Math.sin(t * Math.PI) * 7.6 - t * 3.2;
          p.sprite.position.set(ca * r, y, sa * r);
          const sc = 1.4 + Math.sin(t * Math.PI) * 2.4;
          p.sprite.scale.set(sc, sc, 1);
          p.sprite.material.opacity = Math.sin(t * Math.PI) * 0.68;
        } else {
          const r = THREE.MathUtils.lerp(14.5, 5.6, t);
          const y = 1.35 + Math.sin(t * Math.PI) * 6.0 + t * 3.5;
          p.sprite.position.set(ca * r, y, sa * r);
          const sc = 1.1 + Math.sin(t * Math.PI) * 1.9;
          p.sprite.scale.set(sc, sc, 1);
          p.sprite.material.opacity = Math.sin(t * Math.PI) * 0.58;
        }
      }
    }
  }
}
