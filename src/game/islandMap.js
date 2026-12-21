import * as THREE from 'three';
import { CAR_CATALOG } from './cars.js';
import { AVENUE_COORDS, DRIVEWAY_OPENINGS, INTERSECTION_HALF, ROAD_WIDTH } from './cityMap.js';
import { createPlayerCar, mergeGeosSimple } from './models.js';
import {
  createBarkTexture,
  createConcreteTexture,
  createFountainWaterTexture,
  createHelipadTexture,
  createHyperGrassPBRMaps,
  createLandmarkSignTexture,
  createPalmFrondTexture,
  createRoadPBRMaps,
  createSidewalkTexture,
  createWaterMistTexture
} from './textures.js';

export const ISLAND_HELIPAD = {
  x: 0,
  z: -108,
  y: 48.12,
  w: 18.0,
  d: 18.0,
  padX: 0,
  padZ: -108
};

const ISLAND_PARKING_LOTS = [
  { id: 'isl_tech',  name: 'AIRPORT LOT',     short: 'AIRPORT LOT', cx: 82,  cz: 0,   w: 28, d: 20, cols: 6, rows: 2, roadIdx: 2, axis: 'ns', headingIdx: 0 },
  { id: 'isl_beach', name: 'BEACH CLUB LOT',  short: 'BEACH LOT',   cx: -82, cz: -34, w: 34, d: 18, cols: 6, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 2 },
  { id: 'isl_condo', name: 'OCEAN CONDO LOT', short: 'CONDO LOT',   cx: 20,  cz: 78,  w: 26, d: 24, cols: 5, rows: 2, roadIdx: 2, axis: 'ew', headingIdx: 1 },
  { id: 'isl_tiki',  name: 'BOARDWALK LOT',   short: 'TIKI LOT',    cx: -82, cz: 124, w: 34, d: 24, cols: 7, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 0 }
];

/**
 * Map 2: PALM BAY ISLAND — Handcrafted Tropical Ocean Island Metropolis!
 * - Endless shimmering turquoise ocean, golden sandy beaches & coral reef ring
 * - Center (0, 0): Emerald Lagoon & Waterfall Oasis with palm ring & wooden pier
 * - North (0, -108): Grand Palm Resort Sky Tower with Rooftop Helipad (y = 48.12)
 * - NW (-108, -108): Mt. Caldera Volcano with glowing lava crater
 * - NE (108, -108): Cape Beacon Lighthouse (spinning light beam) & Yacht Marina
 * - West (-108, 0): Sunset Beach Club & Tropical Villas + Infinity Pool
 * - East (108, 0): Palm Bay Airport Runway, Control Tower & Hangar
 * - South & SW & SE: Tiki Boardwalk, Oceanview Luxury Condos & Beachside Parking Lots
 * - Static geometry merged by material for locked 60 FPS!
 */
export class IslandMap {
  constructor(rootGroup) {
    this.scene = rootGroup;
    this._dummy = new THREE.Object3D();
    this.clock = 0;
    this.buildingColliders = [];
    this.worldColliders = [];
    this.parkingLots = [];
    this.parkingLotStalls = [];
    this.lighthouseBeam = null;
    this.waterTex = null;
    this.waterfallSprites = [];
    this.lavaSprites = [];

    this._preExisting = new Set(this.scene.children);
    this._initMaterials();
    this._buildOceanAndBeaches();
    this._buildRoadNetwork();
    this._buildEmeraldLagoon();
    this._buildGrandResortHelipad();
    this._buildVolcanoCaldera();
    this._buildLighthouseAndMarina();
    this._buildSunsetBeachClub();
    this._buildIslandAirport();
    this._buildSouthDistricts();
    this._buildIslandParkingLots();
    this._buildOuterOceanIslets();
    this._mergeStaticByMaterial();

    this._nav = {
      rooms: [],
      portals: [],
      doors: [],
      loot: [],
      stairs: [],
      garageDecks: [
        {
          minX: ISLAND_HELIPAD.x - ISLAND_HELIPAD.w * 0.5,
          maxX: ISLAND_HELIPAD.x + ISLAND_HELIPAD.w * 0.5,
          minZ: ISLAND_HELIPAD.z - ISLAND_HELIPAD.d * 0.5,
          maxZ: ISLAND_HELIPAD.z + ISLAND_HELIPAD.d * 0.5,
          y: ISLAND_HELIPAD.y,
          isLanding: true,
          isHelipadRoof: true
        }
      ],
      garageProps: []
    };
  }

  getInteriorNav() {
    return this._nav;
  }

  setInteriorsVisible() {}
  updateInteriors() {}

  _initMaterials() {
    const roadMaps = createRoadPBRMaps();
    for (const tex of [roadMaps.map, roadMaps.bumpMap, roadMaps.roughnessMap]) {
      tex.repeat.set(1, 18);
    }
    const grassMaps = createHyperGrassPBRMaps();
    this.waterTex = createFountainWaterTexture();
    this.waterTex.wrapS = THREE.RepeatWrapping;
    this.waterTex.wrapT = THREE.RepeatWrapping;
    this.waterTex.repeat.set(22, 22);

    this.asphaltMat = new THREE.MeshStandardMaterial({
      map: roadMaps.map,
      bumpMap: roadMaps.bumpMap,
      bumpScale: 0.08,
      roughnessMap: roadMaps.roughnessMap,
      roughness: 0.85,
      metalness: 0.06
    });
    this.interAsphaltMat = new THREE.MeshStandardMaterial({
      color: 0x262b34,
      roughness: 0.84,
      metalness: 0.05
    });
    this.sidewalkMat = new THREE.MeshStandardMaterial({
      map: createSidewalkTexture(),
      color: 0xf4ead8,
      roughness: 0.82
    });
    this.sandMat = new THREE.MeshStandardMaterial({
      color: 0xebd197,
      roughness: 0.92,
      metalness: 0.02
    });
    this.grassMat = new THREE.MeshStandardMaterial({
      map: grassMaps.map,
      bumpMap: grassMaps.bumpMap,
      bumpScale: 0.14,
      color: 0x62d66a,
      roughness: 0.90
    });
    this.oceanMat = new THREE.MeshStandardMaterial({
      map: this.waterTex,
      color: 0x0b9ec8,
      roughness: 0.16,
      metalness: 0.25
    });
    this.shallowWaterMat = new THREE.MeshStandardMaterial({
      color: 0x30e0d4,
      roughness: 0.18,
      metalness: 0.12,
      transparent: true,
      opacity: 0.78
    });
    this.lagoonMat = new THREE.MeshStandardMaterial({
      color: 0x1ee3cf,
      emissive: 0x094e52,
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.15
    });
    this.whiteStuccoMat = new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.62 });
    this.coralStuccoMat = new THREE.MeshStandardMaterial({ color: 0xf28766, roughness: 0.68 });
    this.tealStuccoMat = new THREE.MeshStandardMaterial({ color: 0x2cb7b0, roughness: 0.58 });
    this.sunYellowMat = new THREE.MeshStandardMaterial({ color: 0xf6c95e, roughness: 0.65 });
    this.aquaGlassMat = new THREE.MeshStandardMaterial({
      color: 0x45c8e8,
      roughness: 0.10,
      metalness: 0.72
    });
    this.rockMat = new THREE.MeshStandardMaterial({ color: 0x4b4846, roughness: 0.94 });
    this.volcanoMat = new THREE.MeshStandardMaterial({ color: 0x2c2828, roughness: 0.95 });
    this.lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff5a18,
      emissive: 0xff4500,
      emissiveIntensity: 3.2,
      roughness: 0.4
    });
    this.woodMat = new THREE.MeshStandardMaterial({ color: 0x8b5e3c, roughness: 0.82 });
    this.thatchMat = new THREE.MeshStandardMaterial({ color: 0xd9b36c, roughness: 0.94 });
    this.redStripeMat = new THREE.MeshStandardMaterial({ color: 0xd9262e, roughness: 0.55 });
    this.concreteMat = new THREE.MeshStandardMaterial({ map: createConcreteTexture(), roughness: 0.88 });
    this.steelMat = new THREE.MeshStandardMaterial({ color: 0x708094, roughness: 0.35, metalness: 0.75 });
    this.barkMat = new THREE.MeshStandardMaterial({ map: createBarkTexture(), color: 0x8a6a4a, roughness: 0.92 });
    this.palmFrondMat = new THREE.MeshStandardMaterial({
      map: createPalmFrondTexture(),
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.65
    });
    this.helipadMat = new THREE.MeshStandardMaterial({ map: createHelipadTexture(), roughness: 0.75 });
    this.whitePaintMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
    this.yellowPaintMat = new THREE.MeshStandardMaterial({ color: 0xf5c42e, roughness: 0.65 });
  }

  _addBox(w, h, d, mat, x, y, z, ry = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    this.scene.add(m);
    return m;
  }

  _addSign(title, sub, w, h, x, y, z, ry = 0, bg = '#0a5c72', fg = '#fff4c2') {
    const tex = createLandmarkSignTexture(title, sub, bg, fg);
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    this.scene.add(m);
  }

  _addPalmTree(x, z, scale = 1.0, seed = 0) {
    const h = (7.2 + (seed % 4) * 1.1) * scale;
    const leanX = Math.sin(seed * 1.7) * 0.14;
    const leanZ = Math.cos(seed * 2.3) * 0.14;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.34 * scale, h, 7), this.barkMat);
    trunk.position.set(x + leanX * h * 0.4, h * 0.5, z + leanZ * h * 0.4);
    trunk.rotation.set(leanZ, 0, -leanX);
    this.scene.add(trunk);

    const topX = x + leanX * h * 0.85;
    const topZ = z + leanZ * h * 0.85;
    const frondGeo = new THREE.PlaneGeometry(3.4 * scale, 1.35 * scale);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + seed;
      const f = new THREE.Mesh(frondGeo, this.palmFrondMat);
      f.position.set(topX + Math.cos(ang) * 1.35 * scale, h - 0.15, topZ + Math.sin(ang) * 1.35 * scale);
      f.rotation.order = 'YXZ';
      f.rotation.y = -ang;
      f.rotation.z = -0.35;
      f.rotation.x = Math.PI * 0.5 - 0.32;
      this.scene.add(f);
    }
  }

  _buildOceanAndBeaches() {
    // Endless shimmering turquoise ocean surrounding Palm Bay Island!
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), this.oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.65;
    ocean.userData.noMerge = true;
    this.scene.add(ocean);

    // Bright turquoise shallow coral shelf ring right around the sandy beaches
    const reef = new THREE.Mesh(new THREE.CylinderGeometry(285, 315, 0.18, 40), this.shallowWaterMat);
    reef.position.y = -0.52;
    this.scene.add(reef);

    // Warm golden sandy beach island shelf extending beyond the 4x4 road grid (+/- 228m)
    const beach = new THREE.Mesh(new THREE.BoxGeometry(444, 0.72, 444), this.sandMat);
    beach.position.y = -0.36;
    this.scene.add(beach);

    // Lush green tropical island interior base inside the perimeter roads
    const turf = new THREE.Mesh(new THREE.BoxGeometry(366, 0.08, 366), this.grassMat);
    turf.position.y = -0.02;
    this.scene.add(turf);
  }

  _buildRoadNetwork() {
    const roadSpan = 342;
    for (const coord of AVENUE_COORDS) {
      // North-South Avenue
      const ns = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, roadSpan), this.asphaltMat);
      ns.rotation.x = -Math.PI / 2;
      ns.position.set(coord, 0.02, 0);
      this.scene.add(ns);

      // East-West Avenue
      const ew = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, roadSpan), this.asphaltMat);
      ew.rotation.x = -Math.PI / 2;
      ew.rotation.z = Math.PI / 2;
      ew.position.set(0, 0.024, coord);
      this.scene.add(ew);

      // Sunlit sandy-stone coastal sidewalks lining every boulevard
      for (const side of [-1, 1]) {
        const swNS = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, roadSpan), this.sidewalkMat);
        swNS.position.set(coord + side * (ROAD_WIDTH * 0.5 + 1.6), 0.04, 0);
        this.scene.add(swNS);

        const swEW = new THREE.Mesh(new THREE.BoxGeometry(roadSpan, 0.12, 3.2), this.sidewalkMat);
        swEW.position.set(0, 0.04, coord + side * (ROAD_WIDTH * 0.5 + 1.6));
        this.scene.add(swEW);
      }
    }

    // Smooth intersection boxes
    for (const x of AVENUE_COORDS) {
      for (const z of AVENUE_COORDS) {
        const box = new THREE.Mesh(
          new THREE.PlaneGeometry(INTERSECTION_HALF * 2, INTERSECTION_HALF * 2),
          this.interAsphaltMat
        );
        box.rotation.x = -Math.PI / 2;
        box.position.set(x, 0.032, z);
        this.scene.add(box);
      }
    }

    // Coastal palm trees lining the boulevards!
    let pSeed = 1;
    for (const coord of AVENUE_COORDS) {
      for (const along of [-132, -84, -24, 24, 84, 132]) {
        for (const side of [-1, 1]) {
          // Keep driveway openings clear
          const blocked = DRIVEWAY_OPENINGS.some(
            (op) => op.axis === 'ns' && Math.abs(op.coord - coord) < 1 && op.side === side && Math.abs(op.center - along) < 10
          );
          if (!blocked) {
            this._addPalmTree(coord + side * 11.2, along, 0.88, pSeed++);
          }
        }
      }
    }
  }

  _buildEmeraldLagoon() {
    // Central (0, 0) Tropical Emerald Lagoon & Waterfall Oasis!
    const beachRing = new THREE.Mesh(new THREE.CylinderGeometry(36, 39, 0.12, 32), this.sandMat);
    beachRing.position.set(0, 0.06, 0);
    this.scene.add(beachRing);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(18.0, 19.2, 0.55, 28), this.rockMat);
    rim.position.set(0, 0.25, 0);
    this.scene.add(rim);

    const pool = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 16.6, 0.42, 28), this.lagoonMat);
    pool.position.set(0, 0.44, 0);
    this.scene.add(pool);

    // Tiered Tropical Waterfall Cliff inside the Emerald Lagoon
    const rock1 = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 6.8, 7.2, 9), this.rockMat);
    rock1.position.set(0, 3.6, -2.5);
    this.scene.add(rock1);
    const rock2 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 4.4, 5.4, 8), this.rockMat);
    rock2.position.set(0, 8.8, -3.2);
    this.scene.add(rock2);

    // Cascading glowing waterfall chute
    const chute = new THREE.Mesh(new THREE.BoxGeometry(2.6, 9.8, 0.45), this.lagoonMat);
    chute.position.set(0, 5.2, 1.3);
    chute.rotation.x = 0.22;
    this.scene.add(chute);

    // Wooden lagoon pier extending out over the crystal water
    this._addBox(4.2, 0.28, 12.0, this.woodMat, 0, 0.72, 14.5);
    for (const px of [-1.7, 1.7]) {
      for (const pz of [9.5, 13.5, 17.5]) {
        this._addBox(0.32, 1.6, 0.32, this.woodMat, px, 0.2, pz);
      }
    }

    // Ring of tall tropical palms around the Emerald Lagoon
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      this._addPalmTree(Math.cos(ang) * 26, Math.sin(ang) * 26, 1.15, i * 3 + 7);
    }

    // Animated waterfall mist spray
    const mistTex = createWaterMistTexture();
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.SpriteMaterial({
        map: mistTex,
        color: 0xd8ffff,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      });
      const sp = new THREE.Sprite(mat);
      sp.userData.noMerge = true;
      this.scene.add(sp);
      this.waterfallSprites.push({ sprite: sp, phase: i / 14, speed: 0.75 + (i % 4) * 0.12, spread: ((i % 5) - 2) * 0.65 });
    }
  }

  _buildGrandResortHelipad() {
    // North-Center (0, -108): Grand Palm Resort Sky Tower with Walkable Rooftop Helipad!
    const x = 0;
    const z = -108;
    const w = 26;
    const d = 24;
    const h = 48.0;

    // Podium plaza
    this._addBox(36, 0.5, 34, this.sidewalkMat, x, 0.25, z);
    // Main luxury white & turquoise glass resort tower
    this._addBox(w, h, d, this.whiteStuccoMat, x, h * 0.5, z);
    this._addBox(w + 0.35, h - 4, d * 0.62, this.aquaGlassMat, x, h * 0.5 + 1.0, z);
    this._addBox(w * 0.62, h - 4, d + 0.35, this.aquaGlassMat, x, h * 0.5 + 1.0, z);

    // Turquoise resort sky-balcony bands
    for (let fy = 8; fy <= 42; fy += 6.5) {
      this._addBox(w + 1.4, 0.45, d + 1.4, this.tealStuccoMat, x, fy, z);
    }

    // Rooftop "H" Helipad (y = 48.12)
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(15.5, 15.5), this.helipadMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(x, h + 0.12, z);
    this.scene.add(pad);

    this._addSign('GRAND PALM RESORT', 'ROOFTOP HELIPAD • OCEAN SUITES', 14.5, 3.2, x, 9.2, z + d * 0.5 + 0.35, 0, '#0a6c7a', '#fff6d1');
    this.buildingColliders.push({ minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, maxY: h });

    // Flanking low tropical resort wings
    this._addBox(16, 16, 18, this.coralStuccoMat, -26, 8, -108);
    this.buildingColliders.push({ minX: -34, maxX: -18, minZ: -117, maxZ: -99, maxY: 16 });
    this._addBox(16, 18, 18, this.sunYellowMat, 26, 9, -108);
    this.buildingColliders.push({ minX: 18, maxX: 34, minZ: -117, maxZ: -99, maxY: 18 });
  }

  _buildVolcanoCaldera() {
    // Northwest (-108, -108): Mt. Caldera Volcano with glowing magma caldera!
    const x = -108;
    const z = -108;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(20, 38, 30, 12), this.volcanoMat);
    base.position.set(x, 15, z);
    this.scene.add(base);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(11, 21, 34, 12), this.volcanoMat);
    upper.position.set(x, 47, z);
    this.scene.add(upper);

    // Glowing molten magma crater lake right inside the volcano peak!
    const lava = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 8.5, 1.2, 16), this.lavaMat);
    lava.position.set(x, 63.6, z);
    this.scene.add(lava);

    // Solid volcano collider
    this.buildingColliders.push({ minX: x - 34, maxX: x + 34, minZ: z - 34, maxZ: z + 34, maxY: 64.2 });

    // Rising volcanic steam & ember plume
    const mistTex = createWaterMistTexture();
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.SpriteMaterial({
        map: mistTex,
        color: i % 2 === 0 ? 0xff9452 : 0x625a5c,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      });
      const sp = new THREE.Sprite(mat);
      sp.userData.noMerge = true;
      this.scene.add(sp);
      this.lavaSprites.push({ sprite: sp, phase: i / 10, angle: i * 1.9, baseX: x, baseZ: z });
    }
  }

  _buildLighthouseAndMarina() {
    // Northeast (108, -108): Iconic Red-and-White Striped Cape Beacon Lighthouse & Marina!
    const x = 108;
    const z = -108;

    // Rocky lighthouse headland
    const headland = new THREE.Mesh(new THREE.CylinderGeometry(16, 22, 4.5, 12), this.rockMat);
    headland.position.set(x, 2.25, z);
    this.scene.add(headland);

    // Striped Lighthouse Tower (46m total height!)
    const segH = 6.2;
    for (let i = 0; i < 6; i++) {
      const rBot = 4.6 - i * 0.42;
      const rTop = 4.6 - (i + 1) * 0.42;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, segH, 14),
        i % 2 === 0 ? this.whiteStuccoMat : this.redStripeMat
      );
      seg.position.set(x, 4.5 + i * segH + segH * 0.5, z);
      this.scene.add(seg);
    }

    // Lantern gallery deck & glowing beacon dome
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.1, 0.9, 14), this.steelMat);
    gallery.position.set(x, 42.1, z);
    this.scene.add(gallery);
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.1, 3.6, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff5be })
    );
    lantern.position.set(x, 44.3, z);
    this.scene.add(lantern);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.7, 3.2, 12), this.redStripeMat);
    cap.position.set(x, 47.6, z);
    this.scene.add(cap);

    // Rotating golden lighthouse searchlight beam!
    const beamPivot = new THREE.Group();
    beamPivot.position.set(x, 44.3, z);
    beamPivot.userData.noMerge = true;
    const beamGeo = new THREE.ConeGeometry(7.5, 58, 12, 1, true);
    beamGeo.translate(0, -29, 0);
    beamGeo.rotateX(Math.PI * 0.5);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffeaa3,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    beamPivot.add(new THREE.Mesh(beamGeo, beamMat));
    const beam2 = new THREE.Mesh(beamGeo, beamMat);
    beam2.rotation.y = Math.PI;
    beamPivot.add(beam2);
    this.scene.add(beamPivot);
    this.lighthouseBeam = beamPivot;

    this.buildingColliders.push({ minX: x - 6.5, maxX: x + 6.5, minZ: z - 6.5, maxZ: z + 6.5, maxY: 49.0 });

    // Turquoise Marina Cove + Wooden Docks + Luxury White Yachts!
    this._addBox(34, 0.35, 22, this.lagoonMat, 114, 0.16, -78);
    this._addBox(28, 0.45, 3.2, this.woodMat, 114, 0.45, -78);
    for (const yx of [104, 114, 124]) {
      this._addBox(2.6, 1.3, 7.6, this.whiteStuccoMat, yx, 0.85, -83.5);
      this._addBox(1.8, 1.0, 3.6, this.aquaGlassMat, yx, 1.75, -83.2);
      this._addBox(0.14, 5.2, 0.14, this.steelMat, yx, 4.1, -83.0);
    }
  }

  _buildSunsetBeachClub() {
    // West (-108, 0): Sunset Beach Club, Turquoise Infinity Pool & Tropical Villas!
    this._addBox(34, 0.4, 22, this.sandMat, -112, 0.2, 8);
    this._addBox(22, 0.38, 12, this.lagoonMat, -112, 0.35, 8);

    const villas = [
      [-124, -18, 14, 11, 12, this.coralStuccoMat],
      [-104, -18, 14, 14, 12, this.whiteStuccoMat],
      [-124, 24, 15, 10, 13, this.sunYellowMat],
      [-102, 24, 15, 12, 13, this.tealStuccoMat]
    ];
    for (const [vx, vz, vw, vh, vd, mat] of villas) {
      this._addBox(vw, vh, vd, mat, vx, vh * 0.5, vz);
      this._addBox(vw + 1.2, 0.55, vd + 1.2, this.thatchMat, vx, vh + 0.25, vz);
      this.buildingColliders.push({ minX: vx - vw * 0.5, maxX: vx + vw * 0.5, minZ: vz - vd * 0.5, maxZ: vz + vd * 0.5, maxY: vh + 0.5 });
    }
    this._addSign('SUNSET BEACH CLUB', 'INFINITY POOL & TROPICAL VILLAS', 13.0, 2.8, -104, 5.8, -11.7, 0, '#d9534f', '#fff6d1');
  }

  _buildIslandAirport() {
    // East (108, 0): Palm Bay Island Airport Runway, Control Tower & Hangar!
    // Coastal Runway Strip
    this._addBox(16, 0.14, 76, this.interAsphaltMat, 126, 0.08, 0);
    for (let rz = -32; rz <= 32; rz += 9) {
      this._addBox(0.8, 0.16, 4.5, this.whitePaintMat, 126, 0.10, rz);
    }
    // Aviation Control Tower
    this._addBox(7.5, 24, 7.5, this.whiteStuccoMat, 106, 12, -24);
    this._addBox(11.5, 5.2, 11.5, this.aquaGlassMat, 106, 26.6, -24);
    this._addBox(12.2, 0.8, 12.2, this.tealStuccoMat, 106, 29.6, -24);
    this.buildingColliders.push({ minX: 100, maxX: 112, minZ: -30, maxZ: -18, maxY: 30.0 });

    // Steel Aircraft Hangar
    this._addBox(22, 11, 20, this.steelMat, 104, 5.5, 24);
    this._addBox(22.4, 1.2, 20.4, this.tealStuccoMat, 104, 11.2, 24);
    this.buildingColliders.push({ minX: 93, maxX: 115, minZ: 14, maxZ: 34, maxY: 11.8 });
    this._addSign('PALM BAY AIRPORT', 'ISLAND AVIATION & HELIPORT', 13.0, 2.8, 104, 8.6, 13.8, Math.PI, '#0c3b68', '#ffde59');
  }

  _buildSouthDistricts() {
    // South (0, 108): Oceanview Luxury Condos
    const condos = [
      [-18, 116, 18, 34, 18, this.whiteStuccoMat],
      [14, 116, 20, 42, 18, this.tealStuccoMat]
    ];
    for (const [cx, cz, cw, ch, cd, mat] of condos) {
      this._addBox(cw, ch, cd, mat, cx, ch * 0.5, cz);
      this._addBox(cw + 0.4, ch - 4, cd * 0.65, this.aquaGlassMat, cx, ch * 0.5 + 1, cz);
      this.buildingColliders.push({ minX: cx - cw * 0.5, maxX: cx + cw * 0.5, minZ: cz - cd * 0.5, maxZ: cz + cd * 0.5, maxY: ch });
    }

    // Southwest (-108, 108): Tiki Boardwalk & Colorful Surf Shops
    const shops = [
      [-124, 96, 16, 12, 14, this.coralStuccoMat],
      [-104, 96, 16, 15, 14, this.sunYellowMat],
      [-124, 124, 16, 13, 14, this.tealStuccoMat]
    ];
    for (const [sx, sz, sw, sh, sd, mat] of shops) {
      this._addBox(sw, sh, sd, mat, sx, sh * 0.5, sz);
      this._addBox(sw + 1.0, 0.5, sd + 1.0, this.thatchMat, sx, sh + 0.25, sz);
      this.buildingColliders.push({ minX: sx - sw * 0.5, maxX: sx + sw * 0.5, minZ: sz - sd * 0.5, maxZ: sz + sd * 0.5, maxY: sh + 0.5 });
    }

    // Southeast (108, 108): Coastal Resort Plaza & Tropical Towers
    const seTowers = [
      [96, 106, 18, 26, 18, this.whiteStuccoMat],
      [124, 106, 18, 30, 18, this.coralStuccoMat],
      [110, 128, 22, 20, 16, this.sunYellowMat]
    ];
    for (const [tx, tz, tw, th, td, mat] of seTowers) {
      this._addBox(tw, th, td, mat, tx, th * 0.5, tz);
      this._addBox(tw + 0.4, th - 3, td * 0.6, this.aquaGlassMat, tx, th * 0.5 + 0.8, tz);
      this.buildingColliders.push({ minX: tx - tw * 0.5, maxX: tx + tw * 0.5, minZ: tz - td * 0.5, maxZ: tz + td * 0.5, maxY: th });
    }
  }

  _buildIslandParkingLots() {
    let carCursor = 0;
    for (const def of ISLAND_PARKING_LOTS) {
      this._addBox(def.w, 0.10, def.d, this.interAsphaltMat, def.cx, 0.05, def.cz);

      const carGroup = new THREE.Group();
      carGroup.visible = false;
      carGroup.userData.noMerge = true;
      this.scene.add(carGroup);

      const usableW = def.w - 3.6;
      const rowOffset = Math.min(def.d * 0.5 - 3.1, 6.2);
      const stalls = [];
      for (let r = 0; r < def.rows; r++) {
        const rz = r === 0 ? -rowOffset : rowOffset;
        const yaw = r === 0 ? Math.PI : 0;
        const step = usableW / def.cols;
        for (let c = 0; c < def.cols && carCursor < CAR_CATALOG.length; c++) {
          const sx = def.cx - usableW * 0.5 + (c + 0.5) * step;
          const sz = def.cz + rz;
          const spec = CAR_CATALOG[(carCursor * 2) % CAR_CATALOG.length];
          const stall = {
            spec,
            carIdx: carCursor,
            plate: `PALM-${100 + carCursor}`,
            x: sx,
            z: sz,
            yaw,
            lot: def,
            mesh: null,
            taken: false
          };
          stalls.push(stall);
          this.parkingLotStalls.push(stall);
          carCursor++;
        }
      }
      this.parkingLots.push({ def, group: carGroup, built: false, stalls });
    }
  }

  _buildOuterOceanIslets() {
    // Golden sandy shoreline palms all around the outer island edge!
    let seed = 55;
    for (let pos = -188; pos <= 188; pos += 28) {
      this._addPalmTree(pos, -196, 1.15, seed++);
      this._addPalmTree(pos, 196, 1.15, seed++);
      this._addPalmTree(-196, pos, 1.15, seed++);
      this._addPalmTree(196, pos, 1.15, seed++);
    }

    // Scenic rocky ocean sea-stacks & outer tropical volcanic islets visible while flying the helicopter!
    const islets = [
      [-310, -280, 44, 28], [295, -310, 52, 34], [-320, 260, 48, 26], [315, 290, 56, 38],
      [0, -340, 42, 22], [350, 20, 46, 30], [-345, -15, 50, 28], [40, 340, 40, 24]
    ];
    for (const [ix, iz, rad, h] of islets) {
      const sandBase = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 1.25, 2.4, 12), this.sandMat);
      sandBase.position.set(ix, 0.2, iz);
      this.scene.add(sandBase);
      const peak = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.72, h, 9), this.rockMat);
      peak.position.set(ix, h * 0.5, iz);
      this.scene.add(peak);
    }
  }

  _mergeStaticByMaterial() {
    const groups = new Map();
    const toRemove = [];
    for (const child of this.scene.children) {
      if (this._preExisting.has(child)) continue;
      if (child.userData && child.userData.noMerge) continue;
      if (child.isInstancedMesh || child.isLight || child.isSprite) continue;
      if (!child.isMesh || !child.geometry || !child.material || Array.isArray(child.material)) continue;
      child.updateMatrixWorld(true);
      const cloned = child.geometry.clone();
      cloned.applyMatrix4(child.matrixWorld);
      if (!groups.has(child.material)) groups.set(child.material, []);
      groups.get(child.material).push(cloned);
      toRemove.push(child);
    }
    for (const obj of toRemove) {
      this.scene.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
    }
    for (const [mat, geos] of groups.entries()) {
      const merged = mergeGeosSimple(geos);
      for (const g of geos) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.scene.add(mesh);
    }
  }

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

  update(dt) {
    this.clock += dt;

    if (this.waterTex) {
      this.waterTex.offset.x += dt * 0.014;
      this.waterTex.offset.y += dt * 0.009;
    }

    if (this.lighthouseBeam) {
      this.lighthouseBeam.rotation.y += dt * 0.95;
    }

    for (let i = 0; i < this.waterfallSprites.length; i++) {
      const p = this.waterfallSprites[i];
      p.phase = (p.phase + dt * p.speed) % 1;
      const t = p.phase;
      p.sprite.position.set(p.spread * (0.4 + t * 1.4), 1.2 + Math.sin(t * Math.PI) * 3.6, 2.4 + t * 2.2);
      const sc = 1.4 + Math.sin(t * Math.PI) * 2.2;
      p.sprite.scale.set(sc, sc, 1);
      p.sprite.material.opacity = Math.sin(t * Math.PI) * 0.58;
    }

    for (let i = 0; i < this.lavaSprites.length; i++) {
      const p = this.lavaSprites[i];
      p.phase = (p.phase + dt * 0.34) % 1;
      const t = p.phase;
      p.sprite.position.set(
        p.baseX + Math.cos(p.angle + this.clock * 0.5) * (2.5 + t * 5.0),
        64.5 + t * 18.0,
        p.baseZ + Math.sin(p.angle + this.clock * 0.5) * (2.5 + t * 5.0)
      );
      const sc = 3.6 + t * 7.5;
      p.sprite.scale.set(sc, sc, 1);
      p.sprite.material.opacity = Math.sin(t * Math.PI) * 0.45;
    }
  }
}
