import * as THREE from 'three';
import { CAR_CATALOG } from './cars.js';
import { AVENUE_COORDS, DRIVEWAY_OPENINGS, INTERSECTION_HALF, ROAD_WIDTH } from './cityMap.js';
import { createPlayerCar, mergeGeosSimple } from './models.js';
import {
  createBarkTexture,
  createBuildingFacadeTextures,
  createConcreteTexture,
  createFountainWaterTexture,
  createHelipadTexture,
  createHyperGrassPBRMaps,
  createHyperLeafFoliageTexture,
  createLandmarkSignTexture,
  createMarbleStoneTexture,
  createPalmFrondTexture,
  createPlazaStoneTexture,
  createRoadPBRMaps,
  createSidewalkTexture,
  createWaterMistTexture,
  createWoodGrainTexture
} from './textures.js';

export const ISLAND_HELIPAD = {
  x: 0,
  z: -108,
  y: 48.12,
  w: 25.0,
  d: 23.0,
  padX: -3.2,
  padZ: -107.0,
  bulkheadX: 9.6,
  bulkheadZ: -115.15
};

const ISLAND_PARKING_LOTS = [
  { id: 'isl_tech',  name: 'AIRPORT LOT',     short: 'AIRPORT LOT', cx: 82,  cz: 0,   w: 28, d: 20, cols: 6, rows: 2, roadIdx: 2, axis: 'ns', headingIdx: 0 },
  { id: 'isl_beach', name: 'BEACH CLUB LOT',  short: 'BEACH LOT',   cx: -82, cz: -34, w: 34, d: 18, cols: 6, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 2 },
  { id: 'isl_condo', name: 'OCEAN CONDO LOT', short: 'CONDO LOT',   cx: 20,  cz: 78,  w: 26, d: 24, cols: 5, rows: 2, roadIdx: 2, axis: 'ew', headingIdx: 1 },
  { id: 'isl_tiki',  name: 'BOARDWALK LOT',   short: 'TIKI LOT',    cx: -82, cz: 124, w: 34, d: 24, cols: 7, rows: 2, roadIdx: 1, axis: 'ns', headingIdx: 0 }
];

function makeCanvasTex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Procedural hyper-realistic textures specifically crafted for Palm Bay Island!
 */
function createIslandTextures() {
  // 1. Rippled golden beach sand with shell flecks & coastal wind dunes
  const sand = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#e7ca8d';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      const wave = Math.sin(y * 0.09) * 10;
      ctx.fillStyle = wave > 0 ? 'rgba(255,244,210,0.22)' : 'rgba(176,138,78,0.18)';
      ctx.fillRect(0, y, w, 3);
    }
    for (let i = 0; i < 9000; i++) {
      const x = (i * 197) % w;
      const y = (i * 353) % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,250,234,0.45)' : 'rgba(155,120,66,0.32)';
      ctx.fillRect(x, y, 2, 2);
    }
  }, 14, 14);

  // 2. Craggy volcanic basalt with glowing orange-red magma fissures
  const volcano = makeCanvasTex(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2a2222');
    g.addColorStop(0.5, '#3b3330');
    g.addColorStop(1, '#262120');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 650; i++) {
      const x = (i * 131) % w;
      const y = (i * 211) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(18,14,14,0.45)' : 'rgba(92,80,74,0.32)';
      ctx.fillRect(x, y, 14 + (i % 24), 4 + (i % 10));
    }
    // Glowing lava veins meandering down upper slopes
    ctx.strokeStyle = 'rgba(255, 92, 24, 0.72)';
    ctx.lineWidth = 3;
    for (let v = 0; v < 7; v++) {
      let vx = (v + 0.5) * (w / 7);
      ctx.beginPath();
      ctx.moveTo(vx, 0);
      for (let vy = 0; vy <= h * 0.62; vy += 24) {
        vx += Math.sin(vy * 0.05 + v * 2.1) * 14;
        ctx.lineTo(vx, vy);
      }
      ctx.stroke();
    }
  }, 4, 2);

  // 3. Coastal sunlit resort glass-and-limestone facade with balconies & warm lit interiors
  const makeResortFacade = (trimHex, wallHex, glassHex) => makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = wallHex;
    ctx.fillRect(0, 0, w, h);
    const floors = 8;
    const cols = 6;
    const fh = h / floors;
    const cw = w / cols;
    for (let f = 0; f < floors; f++) {
      const fy = f * fh;
      // Balcony slab & shadow band
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, fy + fh - 10, w, 10);
      ctx.fillStyle = 'rgba(15,28,42,0.28)';
      ctx.fillRect(0, fy + fh - 14, w, 4);
      for (let c = 0; c < cols; c++) {
        const cx = c * cw + 8;
        const ww = cw - 16;
        const wh = fh - 22;
        const winG = ctx.createLinearGradient(cx, fy + 6, cx + ww, fy + 6 + wh);
        const lit = ((f * 7 + c * 3) % 5) === 0;
        winG.addColorStop(0, lit ? '#ffe6a8' : glassHex);
        winG.addColorStop(1, lit ? '#d89b48' : '#124c68');
        ctx.fillStyle = winG;
        ctx.fillRect(cx, fy + 6, ww, wh);
        // Specular sky reflection diagonal
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath();
        ctx.moveTo(cx, fy + 6);
        ctx.lineTo(cx + ww * 0.45, fy + 6);
        ctx.lineTo(cx, fy + 6 + wh * 0.6);
        ctx.closePath();
        ctx.fill();
        // Balcony glass rail
        ctx.strokeStyle = 'rgba(225,248,255,0.65)';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - 2, fy + fh - 20, ww + 4, 10);
      }
    }
  }, 2, 3);

  // 4. Tropical terracotta roof tile texture
  const terracotta = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c45b38';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      ctx.fillStyle = 'rgba(72,22,10,0.35)';
      ctx.fillRect(0, y + 13, w, 3);
      for (let x = 0; x < w; x += 24) {
        const g = ctx.createLinearGradient(x, y, x + 24, y);
        g.addColorStop(0, '#9e3e22');
        g.addColorStop(0.5, '#de724b');
        g.addColorStop(1, '#8f361c');
        ctx.fillStyle = g;
        ctx.fillRect(x + 1, y + 1, 22, 12);
      }
    }
  }, 4, 4);

  // 5. Realistic weathered coastal limestone rock
  const rock = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6c6860';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const x = (i * 97) % w;
      const y = (i * 173) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(42,38,34,0.35)' : 'rgba(154,146,132,0.30)';
      ctx.fillRect(x, y, 16 + (i % 18), 6 + (i % 12));
    }
  }, 4, 3);

  // 6. Interior bright tropical wall & warm travertine marble floor
  const wallResort = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f6efe2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dec9a6';
    ctx.fillRect(0, h - 54, w, 54);
    ctx.fillStyle = '#b9935a';
    ctx.fillRect(0, h - 58, w, 5);
  }, 2, 1);

  const floorTravertine = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#eadcc6';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(135,112,82,0.32)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
  }, 4, 4);

  const exitSign = makeCanvasTex(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#072214';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#24ff88';
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#38ff99';
    ctx.font = 'bold 52px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXIT', w / 2, h / 2 + 2);
  }, 1, 1);

  return {
    sand,
    volcano,
    resortWhite: makeResortFacade('#2cb7b0', '#f4efe6', '#32b8d8'),
    resortCoral: makeResortFacade('#f4efe6', '#e47c5d', '#2492b5'),
    resortAqua: makeResortFacade('#f5d07a', '#249fa2', '#52d4f0'),
    terracotta,
    rock,
    wallResort,
    floorTravertine,
    exitSign
  };
}

function makeCutSlabGeo(w, d, hole, isCeiling = false) {
  const hw = w * 0.5;
  const hd = d * 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hd);
  shape.lineTo(hw, -hd);
  shape.lineTo(hw, hd);
  shape.lineTo(-hw, hd);
  shape.closePath();

  if (hole) {
    const hx = hole.x;
    const hy = isCeiling ? hole.z : -hole.z;
    const minX = Math.max(-hw + 0.35, hx - hole.w * 0.5);
    const maxX = Math.min(hw - 0.35, hx + hole.w * 0.5);
    const minY = Math.max(-hd + 0.35, hy - hole.d * 0.5);
    const maxY = Math.min(hd - 0.35, hy + hole.d * 0.5);
    if (maxX > minX + 0.5 && maxY > minY + 0.5) {
      // Clockwise hole path opposite to CCW outer shape so Three.js cuts a clean open stairwell hole!
      const path = new THREE.Path();
      path.moveTo(minX, minY);
      path.lineTo(minX, maxY);
      path.lineTo(maxX, maxY);
      path.lineTo(maxX, minY);
      path.closePath();
      shape.holes.push(path);
    }
  }

  const geo = new THREE.ShapeGeometry(shape);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + hw) / w, (pos.getY(i) + hd) / d);
  }
  return geo;
}

/**
 * Map 2: PALM BAY ISLAND — Hyper-Realistic Tropical Ocean Island with Enterable Furnished Buildings!
 * - ZERO Z-fighting: grass blocks sit strictly inside the 9 city blocks (never overlapping under roads!)
 * - Rich procedural PBR textures: rippled beach sand, volcanic basalt & lava veins, sunlit resort glass facades,
 *   terracotta roofs, travertine marble, teak pier wood, animated turquoise ocean & shoreline surf!
 * - 8 Enterable Furnished Buildings (including 6-floor Grand Palm Resort with stairs all the way to the Helipad!)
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
    this.interiorClusters = [];
    this.interiorsVisible = false;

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

    // Build distance-culled enterable interiors for all 8 Island landmark buildings!
    this.interiorsRoot = new THREE.Group();
    this.interiorsRoot.visible = false;
    this.scene.add(this.interiorsRoot);
    this._buildIslandInteriors();
  }

  getInteriorNav() {
    return this._nav;
  }

  setInteriorsVisible(v) {
    this.interiorsVisible = !!v;
    if (this.interiorsRoot) this.interiorsRoot.visible = this.interiorsVisible;
  }

  updateInteriors(camX, camZ) {
    if (!this.interiorsVisible) return;
    const maxD2 = 88 * 88;
    for (const cl of this.interiorClusters) {
      const dx = cl.cx - camX;
      const dz = cl.cz - camZ;
      cl.group.visible = dx * dx + dz * dz <= maxD2;
    }
  }

  _initMaterials() {
    const roadMaps = createRoadPBRMaps();
    for (const tex of [roadMaps.map, roadMaps.bumpMap, roadMaps.roughnessMap]) {
      tex.repeat.set(1, 18);
    }
    const grassMaps = createHyperGrassPBRMaps();
    const islandTex = createIslandTextures();
    const cityFacades = createBuildingFacadeTextures();

    this.waterTex = createFountainWaterTexture();
    this.waterTex.wrapS = THREE.RepeatWrapping;
    this.waterTex.wrapT = THREE.RepeatWrapping;
    this.waterTex.repeat.set(24, 24);

    this.asphaltMat = new THREE.MeshStandardMaterial({
      map: roadMaps.map,
      bumpMap: roadMaps.bumpMap,
      bumpScale: 0.08,
      roughnessMap: roadMaps.roughnessMap,
      roughness: 0.84,
      metalness: 0.06
    });
    this.interAsphaltMat = new THREE.MeshStandardMaterial({
      color: 0x262b34,
      roughness: 0.82,
      metalness: 0.06
    });
    this.sidewalkMat = new THREE.MeshStandardMaterial({
      map: createSidewalkTexture(),
      color: 0xf4ead8,
      roughness: 0.80
    });
    this.plazaMat = new THREE.MeshStandardMaterial({
      map: createPlazaStoneTexture(),
      color: 0xf7eedc,
      roughness: 0.72
    });
    this.marbleMat = new THREE.MeshStandardMaterial({
      map: createMarbleStoneTexture(),
      roughness: 0.35,
      metalness: 0.08
    });
    this.sandMat = new THREE.MeshStandardMaterial({
      map: islandTex.sand,
      roughness: 0.90,
      metalness: 0.02
    });
    this.grassMat = new THREE.MeshStandardMaterial({
      map: grassMaps.map,
      bumpMap: grassMaps.bumpMap,
      bumpScale: 0.14,
      color: 0x64d66c,
      roughness: 0.88
    });
    this.oceanMat = new THREE.MeshStandardMaterial({
      map: this.waterTex,
      color: 0x0a9ac4,
      roughness: 0.14,
      metalness: 0.28
    });
    this.shallowWaterMat = new THREE.MeshStandardMaterial({
      color: 0x2be0d2,
      roughness: 0.16,
      metalness: 0.14,
      transparent: true,
      opacity: 0.80
    });
    this.foamMat = new THREE.MeshBasicMaterial({
      color: 0xe8fdff,
      transparent: true,
      opacity: 0.55
    });
    this.lagoonMat = new THREE.MeshStandardMaterial({
      map: this.waterTex,
      color: 0x1ce6d0,
      emissive: 0x094e52,
      emissiveIntensity: 0.45,
      roughness: 0.10,
      metalness: 0.18
    });

    this.resortWhiteMat = new THREE.MeshStandardMaterial({ map: islandTex.resortWhite, roughness: 0.36, metalness: 0.18 });
    this.resortCoralMat = new THREE.MeshStandardMaterial({ map: islandTex.resortCoral, roughness: 0.42, metalness: 0.12 });
    this.resortAquaMat = new THREE.MeshStandardMaterial({ map: islandTex.resortAqua, roughness: 0.34, metalness: 0.22 });
    this.modernGlassMat = new THREE.MeshStandardMaterial({
      map: cityFacades[0],
      color: 0x9de6f5,
      roughness: 0.14,
      metalness: 0.65
    });
    this.whiteStuccoMat = new THREE.MeshStandardMaterial({ map: createConcreteTexture(), color: 0xf8f4ec, roughness: 0.65 });
    this.coralStuccoMat = new THREE.MeshStandardMaterial({ map: createConcreteTexture(), color: 0xee8564, roughness: 0.68 });
    this.tealStuccoMat = new THREE.MeshStandardMaterial({ map: createConcreteTexture(), color: 0x24b4ad, roughness: 0.58 });
    this.sunYellowMat = new THREE.MeshStandardMaterial({ map: createConcreteTexture(), color: 0xf4c75c, roughness: 0.65 });
    this.terracottaMat = new THREE.MeshStandardMaterial({ map: islandTex.terracotta, roughness: 0.78 });
    this.aquaGlassMat = new THREE.MeshStandardMaterial({ color: 0x3ec2e4, roughness: 0.08, metalness: 0.78 });
    this.rockMat = new THREE.MeshStandardMaterial({ map: islandTex.rock, roughness: 0.92 });
    this.volcanoMat = new THREE.MeshStandardMaterial({ map: islandTex.volcano, roughness: 0.94 });
    this.lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff5a18,
      emissive: 0xff4500,
      emissiveIntensity: 3.4,
      roughness: 0.38
    });
    this.woodMat = new THREE.MeshStandardMaterial({ map: createWoodGrainTexture(), color: 0xb07c50, roughness: 0.72 });
    this.darkWoodMat = new THREE.MeshStandardMaterial({ map: createWoodGrainTexture(), color: 0x5c3a22, roughness: 0.65 });
    this.redStripeMat = new THREE.MeshStandardMaterial({ color: 0xd9262e, roughness: 0.50 });
    this.steelMat = new THREE.MeshStandardMaterial({ color: 0x7c8ea4, roughness: 0.28, metalness: 0.80 });
    this.darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.42, metalness: 0.72 });
    this.brassMat = new THREE.MeshStandardMaterial({ color: 0xd8b154, roughness: 0.24, metalness: 0.88 });
    this.barkMat = new THREE.MeshStandardMaterial({ map: createBarkTexture(), color: 0x8c6d4c, roughness: 0.92 });
    this.coconutMat = new THREE.MeshStandardMaterial({ color: 0x54341e, roughness: 0.85 });
    this.palmFrondMat = new THREE.MeshStandardMaterial({
      map: createPalmFrondTexture(),
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.60
    });
    this.helipadMat = new THREE.MeshStandardMaterial({ map: createHelipadTexture(), roughness: 0.72 });
    this.whitePaintMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.62 });
    this.lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xfff0be });

    // Interior materials
    this.intWallMat = new THREE.MeshStandardMaterial({ map: islandTex.wallResort, roughness: 0.84, side: THREE.DoubleSide });
    this.intFloorMat = new THREE.MeshStandardMaterial({ map: islandTex.floorTravertine, roughness: 0.45 });
    this.intCeilingMat = new THREE.MeshStandardMaterial({ color: 0xfaf7f0, roughness: 0.90 });
    this.intLightMat = new THREE.MeshBasicMaterial({ color: 0xfff7e2 });
    this.exitSignMat = new THREE.MeshBasicMaterial({ map: islandTex.exitSign });
    this.sofaMat = new THREE.MeshStandardMaterial({ color: 0x1b8d8e, roughness: 0.82 });
    this.coralFabricMat = new THREE.MeshStandardMaterial({ color: 0xe66b52, roughness: 0.84 });
    this.goldMat = new THREE.MeshStandardMaterial({ color: 0xffcf40, roughness: 0.22, metalness: 0.92 });
    this.cashMat = new THREE.MeshStandardMaterial({ color: 0x3b8e48, roughness: 0.72 });
    this.leafFoliageMat = new THREE.MeshStandardMaterial({
      map: createHyperLeafFoliageTexture(),
      alphaTest: 0.34,
      side: THREE.DoubleSide,
      roughness: 0.72
    });
    this.soilMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 0.96 });
    this.porcelainMat = new THREE.MeshStandardMaterial({ color: 0xf4eee4, roughness: 0.24, metalness: 0.06 });

    // Pre-build Hyper-Realistic 3D Curved Arching Palm Frond Crown (10 parabolic drooping fronds merged into 1 crisp crown!)
    const frondGeo = new THREE.PlaneGeometry(2.15, 4.3, 3, 6);
    frondGeo.translate(0, 2.15, 0);
    const fPos = frondGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const fx = fPos.getX(i);
      const fy = fPos.getY(i);
      const ft = fy / 4.3;
      fPos.setZ(i, Math.sin(ft * Math.PI * 0.85) * 0.96 - ft * ft * 1.48 - Math.abs(fx) * 0.14);
    }
    frondGeo.computeVertexNormals();
    const crownParts = [];
    const eul = new THREE.Euler();
    const quat = new THREE.Quaternion();
    const mat4 = new THREE.Matrix4();
    const zero = new THREE.Vector3();
    const one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < 10; i++) {
      const f = frondGeo.clone();
      eul.set(0.54 + (i % 3) * 0.22, (i / 10) * Math.PI * 2, 0);
      quat.setFromEuler(eul);
      mat4.compose(zero, quat, one);
      f.applyMatrix4(mat4);
      crownParts.push(f);
    }
    this._palmCrownGeo = mergeGeosSimple(crownParts);
    for (const g of crownParts) g.dispose();
    frondGeo.dispose();

    // Pre-build Hyper-Realistic Botanical Leaf Cluster for Tropical Canopy Trees & Indoor Potted Plants!
    const leafParts = [];
    const card = new THREE.PlaneGeometry(1.5, 1.5);
    for (let i = 0; i < 12; i++) {
      const c = card.clone();
      const phi = Math.acos(1 - 2 * ((i + 0.5) / 12));
      const theta = i * 2.39996;
      eul.set(phi - Math.PI * 0.5, theta, (i % 3 - 1) * 0.45);
      quat.setFromEuler(eul);
      const offset = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * 0.55,
        Math.cos(phi) * 0.45,
        Math.sin(phi) * Math.sin(theta) * 0.55
      );
      mat4.compose(offset, quat, one);
      c.applyMatrix4(mat4);
      leafParts.push(c);
    }
    this._canopyClusterGeo = mergeGeosSimple(leafParts);
    for (const g of leafParts) g.dispose();
    card.dispose();

    // Smooth Lathe-turned ceramic planter vase for indoor potted plants
    this._ceramicPotGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.32, 0.22),
      new THREE.Vector2(0.36, 0.48),
      new THREE.Vector2(0.34, 0.58),
      new THREE.Vector2(0.30, 0.58)
    ], 16);
  }

  _addBox(w, h, d, mat, x, y, z, ry = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    this.scene.add(m);
    return m;
  }

  _addHollowShell(w, h, d, mat, x, y, z, skipTop = false, skipBottom = false) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const src = geo.getIndex().array;
    const kept = [];
    for (let f = 0; f < 6; f++) {
      if (f === 2 && skipTop) continue;
      if (f === 3 && skipBottom) continue;
      for (let k = 0; k < 6; k++) kept.push(src[f * 6 + k]);
    }
    geo.setIndex(kept);
    geo.clearGroups();
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    this.scene.add(m);
    return m;
  }

  _addPerimeterRim(w, d, rimT, h, mat, x, y, z) {
    this._addBox(w, h, rimT, mat, x, y, z - d * 0.5 + rimT * 0.5);
    this._addBox(w, h, rimT, mat, x, y, z + d * 0.5 - rimT * 0.5);
    this._addBox(rimT, h, d - rimT * 2, mat, x - w * 0.5 + rimT * 0.5, y, z);
    this._addBox(rimT, h, d - rimT * 2, mat, x + w * 0.5 - rimT * 0.5, y, z);
  }

  _addSign(title, sub, w, h, x, y, z, ry = 0, bg = '#0a5c72', fg = '#fff4c2') {
    const tex = createLandmarkSignTexture(title, sub, bg, fg);
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    this.scene.add(m);
  }

  _addExteriorDoor(x, y, z, ry = 0, w = 4.2, h = 3.4) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.26, h, 0.42), this.brassMat);
    frameL.position.set(-w * 0.5, h * 0.5, 0);
    const frameR = frameL.clone();
    frameR.position.x = w * 0.5;
    const frameT = new THREE.Mesh(new THREE.BoxGeometry(w + 0.52, 0.30, 0.48), this.brassMat);
    frameT.position.set(0, h + 0.15, 0);
    // Double mahogany-and-glass entry door leaves with brass pull handles & threshold!
    const leafL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.46, h - 0.10, 0.14), this.darkWoodMat);
    leafL.position.set(-w * 0.24, h * 0.5, 0.04);
    const leafR = leafL.clone();
    leafR.position.x = w * 0.24;
    const glassL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, h * 0.68, 0.18), this.aquaGlassMat);
    glassL.position.set(-w * 0.24, h * 0.56, 0.05);
    const glassR = glassL.clone();
    glassR.position.x = w * 0.24;
    const barL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.32), this.brassMat);
    barL.position.set(-0.24, 1.38, 0.16);
    const barR = barL.clone();
    barR.position.x = 0.24;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.16, 1.1), this.marbleMat);
    step.position.set(0, 0.08, 0.45);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(w + 1.6, 0.26, 2.0), this.tealStuccoMat);
    canopy.position.set(0, h + 0.42, 0.88);
    const lightStrip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.08, 0.24), this.lampGlowMat);
    lightStrip.position.set(0, h + 0.26, 1.1);
    g.add(frameL, frameR, frameT, leafL, leafR, glassL, glassR, barL, barR, step, canopy, lightStrip);
    this.scene.add(g);
  }

  /**
   * Hyper-Realistic Curved-Trunk Tropical Palm Tree:
   * Smooth CatmullRomCurve3 TubeGeometry fibrous trunk + coconut cluster + 10 parabolic drooping 3D palm fronds!
   */
  _addPalmTree(x, z, scale = 1.0, seed = 0) {
    const height = (7.8 + (seed % 4) * 1.15) * scale;
    const ang = seed * 1.47;
    const lean = (0.85 + (seed % 3) * 0.32) * scale;
    const lx = Math.cos(ang) * lean;
    const lz = Math.sin(ang) * lean;

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0, z),
      new THREE.Vector3(x + lx * 0.32, height * 0.42, z + lz * 0.32),
      new THREE.Vector3(x + lx, height, z + lz)
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 9, 0.24 * scale, 7, false), this.barkMat);
    this.scene.add(trunk);

    const topX = x + lx;
    const topZ = z + lz;
    const cocoGeo = new THREE.SphereGeometry(0.18 * scale, 7, 6);
    for (let c = 0; c < 3; c++) {
      const ca = (c / 3) * Math.PI * 2 + seed;
      const coco = new THREE.Mesh(cocoGeo, this.coconutMat);
      coco.position.set(topX + Math.cos(ca) * 0.25 * scale, height - 0.22 * scale, topZ + Math.sin(ca) * 0.25 * scale);
      this.scene.add(coco);
    }

    const crown = new THREE.Mesh(this._palmCrownGeo, this.palmFrondMat);
    crown.position.set(topX, height, topZ);
    crown.rotation.y = seed * 0.9;
    crown.scale.setScalar(scale * 0.96);
    this.scene.add(crown);
  }

  /**
   * Hyper-Realistic Branching Tropical Canopy Tree with layered botanical foliage clusters!
   */
  _addTropicalTree(x, z, scale = 1.0, seed = 0) {
    const h = (5.4 + (seed % 3) * 0.9) * scale;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0, z),
      new THREE.Vector3(x + Math.sin(seed) * 0.25, h * 0.5, z + Math.cos(seed) * 0.25),
      new THREE.Vector3(x, h, z)
    ]);
    this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 6, 0.26 * scale, 7, false), this.barkMat));

    const offsets = [
      [0, h + 0.9 * scale, 0, 1.45],
      [-1.3 * scale, h + 0.2 * scale, 0.8 * scale, 1.15],
      [1.3 * scale, h + 0.3 * scale, -0.7 * scale, 1.18],
      [0.4 * scale, h + 0.1 * scale, 1.3 * scale, 1.08],
      [-0.6 * scale, h + 0.15 * scale, -1.2 * scale, 1.12]
    ];
    for (let i = 0; i < offsets.length; i++) {
      const [ox, oy, oz, sc] = offsets[i];
      const cl = new THREE.Mesh(this._canopyClusterGeo, this.leafFoliageMat);
      cl.position.set(x + ox, oy, z + oz);
      cl.rotation.y = seed + i * 1.1;
      cl.scale.setScalar(sc * scale);
      this.scene.add(cl);
    }
  }

  _addStreetLamp(x, z, armDirX = 0, armDirZ = 0) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 6.2, 6), this.steelMat);
    pole.position.set(x, 3.1, z);
    this.scene.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(armDirX ? 1.4 : 0.12, 0.12, armDirZ ? 1.4 : 0.12), this.steelMat);
    arm.position.set(x + armDirX * 0.65, 6.15, z + armDirZ * 0.65);
    this.scene.add(arm);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), this.lampGlowMat);
    globe.position.set(x + armDirX * 1.25, 6.02, z + armDirZ * 1.25);
    this.scene.add(globe);
  }

  _addBeachUmbrella(x, z, mat) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), this.woodMat);
    pole.position.set(x, 1.3, z);
    this.scene.add(pole);
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.85, 0.65, 8), mat);
    top.position.set(x, 2.55, z);
    this.scene.add(top);
    // Wooden sun lounger beside umbrella
    this._addBox(0.85, 0.24, 2.1, this.whitePaintMat, x + 1.15, 0.22, z + 0.2);
  }

  _buildOceanAndBeaches() {
    // 1. Endless shimmering turquoise ocean (deeply separated from beach & roads -> ZERO Z-fighting!)
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1900, 1900), this.oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.82;
    ocean.userData.noMerge = true;
    this.scene.add(ocean);

    // 2. Glowing shallow turquoise coral reef shelf & white surf foam ring
    const reef = new THREE.Mesh(new THREE.CylinderGeometry(282, 315, 0.16, 44), this.shallowWaterMat);
    reef.position.y = -0.62;
    this.scene.add(reef);

    const foam = new THREE.Mesh(new THREE.RingGeometry(246, 255, 44), this.foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.position.y = -0.50;
    this.scene.add(foam);

    // 3. Textured golden beach sand base (top at y = -0.16, cleanly BELOW roads and grass!)
    const beach = new THREE.Mesh(new THREE.BoxGeometry(444, 0.60, 444), this.sandMat);
    beach.position.y = -0.46;
    this.scene.add(beach);

    // 4. 9 INDIVIDUAL hyper-grass city block pads strictly INSIDE the blocks (NEVER under the roads -> 0% Z-fighting!)
    const blockCenters = [-108, 0, 108];
    for (const bx of blockCenters) {
      for (const bz of blockCenters) {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(88.0, 0.16, 88.0), this.grassMat);
        pad.position.set(bx, -0.08, bz); // Top cleanly at y = 0.00, roads sit ABOVE at 0.03..0.08!
        this.scene.add(pad);
      }
    }
  }

  _buildRoadNetwork() {
    const roadSpan = 342;
    for (const coord of AVENUE_COORDS) {
      // North-South Avenue cleanly at y = 0.03
      const ns = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, roadSpan), this.asphaltMat);
      ns.rotation.x = -Math.PI / 2;
      ns.position.set(coord, 0.03, 0);
      this.scene.add(ns);

      // East-West Avenue cleanly at y = 0.055 (distinct height from NS road -> ZERO Z-fighting!)
      const ew = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, roadSpan), this.asphaltMat);
      ew.rotation.x = -Math.PI / 2;
      ew.rotation.z = Math.PI / 2;
      ew.position.set(0, 0.055, coord);
      this.scene.add(ew);

      // Raised sunlit limestone coastal sidewalks (top at y = 0.15)
      for (const side of [-1, 1]) {
        const swNS = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, roadSpan), this.sidewalkMat);
        swNS.position.set(coord + side * (ROAD_WIDTH * 0.5 + 1.6), 0.06, 0);
        this.scene.add(swNS);

        const swEW = new THREE.Mesh(new THREE.BoxGeometry(roadSpan, 0.18, 3.2), this.sidewalkMat);
        swEW.position.set(0, 0.06, coord + side * (ROAD_WIDTH * 0.5 + 1.6));
        this.scene.add(swEW);
      }
    }

    // Crisp intersection asphalt squares cleanly above both NS & EW roads at y = 0.08
    for (const x of AVENUE_COORDS) {
      for (const z of AVENUE_COORDS) {
        const box = new THREE.Mesh(
          new THREE.PlaneGeometry(INTERSECTION_HALF * 2, INTERSECTION_HALF * 2),
          this.interAsphaltMat
        );
        box.rotation.x = -Math.PI / 2;
        box.position.set(x, 0.08, z);
        this.scene.add(box);
      }
    }

    // Boulevard curved palms & warm glowing tropical streetlamps!
    let pSeed = 1;
    for (const coord of AVENUE_COORDS) {
      for (const along of [-132, -84, -24, 24, 84, 132]) {
        for (const side of [-1, 1]) {
          const blocked = DRIVEWAY_OPENINGS.some(
            (op) => op.axis === 'ns' && Math.abs(op.coord - coord) < 1 && op.side === side && Math.abs(op.center - along) < 10
          );
          if (!blocked) {
            this._addPalmTree(coord + side * 11.4, along, 0.92, pSeed++);
            if (Math.abs(along) === 84 || Math.abs(along) === 24) {
              this._addStreetLamp(coord + side * 8.9, along + 6, -side, 0);
            }
          }
        }
      }
    }
  }

  _buildEmeraldLagoon() {
    // Central (0, 0) Tropical Emerald Lagoon & Layered Waterfall Oasis!
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(37, 40, 0.16, 36), this.plazaMat);
    plaza.position.set(0, 0.08, 0);
    this.scene.add(plaza);

    const sandRing = new THREE.Mesh(new THREE.CylinderGeometry(28, 31, 0.18, 32), this.sandMat);
    sandRing.position.set(0, 0.14, 0);
    this.scene.add(sandRing);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(18.0, 19.6, 0.65, 28), this.rockMat);
    rim.position.set(0, 0.36, 0);
    this.scene.add(rim);

    const pool = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 16.6, 0.48, 28), this.lagoonMat);
    pool.position.set(0, 0.56, 0);
    this.scene.add(pool);

    // Sculpted layered limestone waterfall cliff
    const rock1 = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 7.2, 7.2, 10), this.rockMat);
    rock1.position.set(0, 3.8, -2.6);
    this.scene.add(rock1);
    const rock2 = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 4.6, 5.4, 9), this.rockMat);
    rock2.position.set(0, 8.9, -3.4);
    this.scene.add(rock2);
    const rock3 = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2, 0), this.rockMat);
    rock3.position.set(-4.2, 2.2, -1.8);
    this.scene.add(rock3);
    const rock4 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8, 0), this.rockMat);
    rock4.position.set(4.4, 2.0, -2.0);
    this.scene.add(rock4);

    // Flowing glowing cyan waterfall cascade
    const chute = new THREE.Mesh(new THREE.BoxGeometry(2.8, 10.2, 0.55), this.lagoonMat);
    chute.position.set(0, 5.4, 1.25);
    chute.rotation.x = 0.22;
    this.scene.add(chute);

    // Weathered teak boardwalk pier + rope posts
    this._addBox(4.4, 0.32, 12.6, this.woodMat, 0, 0.85, 14.5);
    for (const px of [-1.85, 1.85]) {
      for (const pz of [9.5, 13.5, 17.5, 20.4]) {
        this._addBox(0.32, 2.1, 0.32, this.darkWoodMat, px, 0.9, pz);
      }
    }

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      if (i % 3 === 0) {
        this._addTropicalTree(Math.cos(ang) * 29.5, Math.sin(ang) * 29.5, 1.05, i * 5 + 2);
      } else {
        this._addPalmTree(Math.cos(ang) * 26.5, Math.sin(ang) * 26.5, 1.15, i * 3 + 7);
      }
    }
    this._addBeachUmbrella(-22, 16, this.coralStuccoMat);
    this._addBeachUmbrella(22, 16, this.tealStuccoMat);
    this._addBeachUmbrella(-22, -16, this.sunYellowMat);
    this._addBeachUmbrella(22, -16, this.coralStuccoMat);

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
    // North-Center (0, -108): Hyper-Realistic 6-Floor Grand Palm Resort Sky Tower with Open-Cutout Helipad Stairs!
    const x = 0;
    const z = -108;
    const w = 26;
    const d = 24;
    const h = 48.0;

    // Marble Resort Plaza
    this._addBox(40, 0.36, 36, this.marbleMat, x, 0.18, z);

    // Open-top exterior facade shell (ZERO interior cross-walls or solid ceiling slabs blocking stairs!)
    this._addHollowShell(w, h, d, this.resortWhiteMat, x, h * 0.5, z, true, true);

    // Hollow outer perimeter balcony ledges (strictly outside the facade -> ZERO slabs cutting inside rooms!)
    for (let fy = 8; fy <= 40; fy += 8) {
      this._addPerimeterRim(w + 1.4, d + 1.4, 0.72, 0.52, this.marbleMat, x, fy, z);
      this._addPerimeterRim(w + 1.5, d + 1.5, 0.24, 0.24, this.tealStuccoMat, x, fy + 0.34, z);
    }

    // Perforated Walkable Rooftop Deck at y = 48.0 with REAL OPEN STAIRWELL CUTOUT directly above Floor 6's stairs!
    const roofHole = { x: 9.6, z: -7.15, w: 3.45, d: 6.7 };
    const roofDeck = new THREE.Mesh(makeCutSlabGeo(w, d, roofHole, false), this.marbleMat);
    roofDeck.rotation.x = -Math.PI / 2;
    roofDeck.position.set(x, h + 0.04, z);
    this.scene.add(roofDeck);

    // Rooftop Deck Parapets (low, jumpable) + Illuminated "H" Helipad West of the open stairwell cutout!
    const pH = 0.85;
    this._addPerimeterRim(w, d, 0.45, pH, this.marbleMat, x, h + pH * 0.5, z);

    const pad = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 14.0), this.helipadMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(ISLAND_HELIPAD.padX, h + 0.14, ISLAND_HELIPAD.padZ);
    this.scene.add(pad);

    // Open-sky brass safety railing around the roof stairwell cutout (identical style to Downtown railings!)
    const hx = x + roofHole.x;
    const hz = z + roofHole.z;
    const hhw = roofHole.w * 0.5;
    const hhd = roofHole.d * 0.5;
    const addRoofRail = (x1, z1, x2, z2, nPosts) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const ang = Math.atan2(dx, dz);
      for (const [ry, rad] of [[0.96, 0.032], [0.50, 0.020]]) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len + 0.05, 8), this.brassMat);
        bar.rotation.x = Math.PI / 2;
        bar.rotation.z = -ang;
        bar.position.set((x1 + x2) * 0.5, h + ry, (z1 + z2) * 0.5);
        this.scene.add(bar);
      }
      for (let i = 0; i <= nPosts; i++) {
        const t = i / nPosts;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.98, 6), this.brassMat);
        post.position.set(x1 + dx * t, h + 0.49, z1 + dz * t);
        this.scene.add(post);
      }
    };
    addRoofRail(hx - hhw, hz - hhd, hx + hhw, hz - hhd, 3);
    addRoofRail(hx - hhw, hz - hhd, hx - hhw, hz + hhd, 4);
    addRoofRail(hx + hhw, hz - hhd, hx + hhw, hz + hhd, 4);
    addRoofRail(hx - hhw, hz + hhd, hx, hz + hhd, 2);
    this._addSign('HELIPAD STAIRS', 'STAIRS DOWN TO LOBBY', 3.6, 1.0, hx - hhw - 0.12, h + 1.55, hz, -Math.PI / 2, '#0a4a5c', '#ffde59');

    // Grand Double Entrance Door facing South toward Emerald Lagoon
    this._addExteriorDoor(x, 0.18, z + d * 0.5 + 0.24, 0, 5.2, 3.8);
    this._addSign('GRAND PALM RESORT', 'ENTER LOBBY • STAIRS TO HELIPAD ↑', 15.5, 3.2, x, 9.2, z + d * 0.5 + 0.45, 0, '#0a5e6e', '#fff6d1');
    this.buildingColliders.push({ minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, maxY: h });

    // Flanking terracotta-roofed resort wings (cleanly spaced clear of the main tower!)
    this._addBox(15, 16, 18, this.resortCoralMat, -28, 8, -108);
    this._addBox(16.4, 0.8, 19.4, this.terracottaMat, -28, 16.4, -108);
    this.buildingColliders.push({ minX: -35.5, maxX: -20.5, minZ: -117, maxZ: -99, maxY: 16.8 });

    this._addBox(15, 18, 18, this.resortAquaMat, 28, 9, -108);
    this._addBox(16.4, 0.8, 19.4, this.terracottaMat, 28, 18.4, -108);
    this.buildingColliders.push({ minX: 20.5, maxX: 35.5, minZ: -117, maxZ: -99, maxY: 18.8 });
  }

  _buildVolcanoCaldera() {
    // Northwest (-108, -108): Mt. Caldera Volcano with striated basalt slopes & glowing molten magma caldera!
    const x = -108;
    const z = -108;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(20, 39, 30, 14), this.volcanoMat);
    base.position.set(x, 15, z);
    this.scene.add(base);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 21, 34, 14), this.volcanoMat);
    upper.position.set(x, 47, z);
    this.scene.add(upper);

    // Craggy outer basalt buttress ridges
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const ridge = new THREE.Mesh(new THREE.ConeGeometry(10, 26, 7), this.volcanoMat);
      ridge.position.set(x + Math.cos(a) * 24, 13, z + Math.sin(a) * 24);
      this.scene.add(ridge);
    }

    // Glowing molten magma crater lake
    const lava = new THREE.Mesh(new THREE.CylinderGeometry(10.0, 8.8, 1.2, 18), this.lavaMat);
    lava.position.set(x, 63.6, z);
    this.scene.add(lava);

    // Exact 3D conical colliders matching Mt. Caldera's tapered basalt slopes & 6 buttress ridges to the inch!
    this.buildingColliders.push({ isCone: true, cx: x, cz: z, rBottom: 38.2, rTop: 20.0, minY: 0, maxY: 30.0 });
    this.buildingColliders.push({ isCone: true, cx: x, cz: z, rBottom: 20.6, rTop: 11.4, minY: 29.5, maxY: 64.2 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      this.buildingColliders.push({
        isCone: true,
        cx: x + Math.cos(a) * 24,
        cz: z + Math.sin(a) * 24,
        rBottom: 9.8,
        rTop: 0.6,
        minY: 0,
        maxY: 26.0
      });
    }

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
    // Northeast (108, -108): Iconic Red-and-White Cape Beacon Lighthouse & Luxury Yacht Marina!
    const x = 108;
    const z = -108;

    const headland = new THREE.Mesh(new THREE.CylinderGeometry(16, 23, 4.5, 14), this.rockMat);
    headland.position.set(x, 2.25, z);
    this.scene.add(headland);

    const segH = 6.2;
    for (let i = 0; i < 6; i++) {
      const rBot = 4.6 - i * 0.42;
      const rTop = 4.6 - (i + 1) * 0.42;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, segH, 16),
        i % 2 === 0 ? this.whiteStuccoMat : this.redStripeMat
      );
      seg.position.set(x, 4.5 + i * segH + segH * 0.5, z);
      this.scene.add(seg);
    }

    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.2, 0.9, 16), this.steelMat);
    gallery.position.set(x, 42.1, z);
    this.scene.add(gallery);
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.1, 3.6, 14),
      new THREE.MeshBasicMaterial({ color: 0xfff5be })
    );
    lantern.position.set(x, 44.3, z);
    this.scene.add(lantern);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.8, 3.4, 14), this.redStripeMat);
    cap.position.set(x, 47.7, z);
    this.scene.add(cap);

    // Spinning lighthouse searchlight beams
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

    this.buildingColliders.push({ isCone: true, cx: x, cz: z, rBottom: 22.2, rTop: 15.8, minY: 0, maxY: 4.5 });
    this.buildingColliders.push({ isCone: true, cx: x, cz: z, rBottom: 4.6, rTop: 2.2, minY: 4.3, maxY: 49.0 });

    // Turquoise Marina Cove + Teak Docks + Detailed Sailboats/Yachts!
    this._addBox(36, 0.36, 22, this.lagoonMat, 114, 0.16, -78);
    this._addBox(30, 0.45, 3.4, this.woodMat, 114, 0.48, -78);
    for (const yx of [103, 114, 125]) {
      // Yacht hull, teak deck, glass bridge cabin, mast & crisp white sail!
      this._addBox(2.8, 1.25, 8.2, this.whitePaintMat, yx, 0.85, -83.8);
      this._addBox(2.4, 0.14, 7.6, this.woodMat, yx, 1.52, -83.8);
      this._addBox(1.9, 1.05, 3.8, this.aquaGlassMat, yx, 2.05, -83.4);
      this._addBox(0.14, 6.2, 0.14, this.steelMat, yx, 4.6, -83.2);
      const sail = new THREE.Mesh(new THREE.ConeGeometry(2.0, 5.2, 3), this.whitePaintMat);
      sail.position.set(yx, 4.9, -84.2);
      sail.scale.set(0.08, 1, 1);
      this.scene.add(sail);
    }
  }

  _buildSunsetBeachClub() {
    // West (-108, 0): Sunset Beach Club, Infinity Pool, Beach Umbrellas & Enterable Tropical Villas!
    this._addBox(36, 0.34, 24, this.plazaMat, -112, 0.17, 6);
    this._addBox(22, 0.38, 12, this.lagoonMat, -112, 0.32, 6);
    this._addBeachUmbrella(-125, 4, this.coralStuccoMat);
    this._addBeachUmbrella(-125, 10, this.sunYellowMat);
    this._addBeachUmbrella(-99, 4, this.tealStuccoMat);
    this._addBeachUmbrella(-99, 10, this.coralStuccoMat);

    const villas = [
      [-124, -18, 14, 12, 12, this.resortCoralMat, true],
      [-104, -18, 14, 14, 12, this.resortWhiteMat, true],
      [-124, 24, 15, 10, 13, this.resortAquaMat, false],
      [-102, 24, 15, 12, 13, this.resortCoralMat, false]
    ];
    for (const [vx, vz, vw, vh, vd, mat, hasDoor] of villas) {
      this._addBox(vw, vh, vd, mat, vx, vh * 0.5, vz);
      // Terracotta hipped resort roof!
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(vw, vd) * 0.76, 3.0, 4), this.terracottaMat);
      roof.rotation.y = Math.PI * 0.25;
      roof.position.set(vx, vh + 1.5, vz);
      this.scene.add(roof);
      if (hasDoor) this._addExteriorDoor(vx, 0.12, vz + vd * 0.5 + 0.32, 0, 3.8, 3.3);
      this.buildingColliders.push({ minX: vx - vw * 0.5, maxX: vx + vw * 0.5, minZ: vz - vd * 0.5, maxZ: vz + vd * 0.5, maxY: vh + 0.6 });
    }
    this._addSign('SUNSET BEACH CLUB', 'ENTER LOUNGE • INFINITY POOL & VILLAS', 13.5, 2.8, -104, 6.2, -11.7, 0, '#c84b38', '#fff6d1');
  }

  _buildIslandAirport() {
    // East (108, 0): Palm Bay Airport Runway, Control Tower, Enterable Terminal Hangar & Parked Private Jet!
    this._addBox(16, 0.16, 78, this.interAsphaltMat, 126, 0.08, 0);
    for (let rz = -32; rz <= 32; rz += 9) {
      this._addBox(0.8, 0.18, 4.5, this.whitePaintMat, 126, 0.10, rz);
    }
    // Parked sleek white Private Jet on the runway tarmac!
    const jetFus = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.72, 13.5, 12), this.whitePaintMat);
    jetFus.rotation.x = Math.PI / 2;
    jetFus.position.set(126, 1.9, -12);
    this.scene.add(jetFus);
    this._addBox(12.8, 0.22, 2.6, this.whitePaintMat, 126, 1.65, -12);
    this._addBox(4.2, 0.18, 1.2, this.tealStuccoMat, 126, 3.1, -18.2);
    this._addBox(0.24, 2.6, 2.2, this.tealStuccoMat, 126, 3.0, -17.8);

    // Tapered Glass Aviation Control Tower
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.8, 22, 8), this.whiteStuccoMat);
    shaft.position.set(106, 11, -24);
    this.scene.add(shaft);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 4.2, 4.8, 8), this.aquaGlassMat);
    cab.position.set(106, 24.4, -24);
    this.scene.add(cab);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 6.0, 0.8, 8), this.tealStuccoMat);
    roof.position.set(106, 27.2, -24);
    this.scene.add(roof);
    this.buildingColliders.push({ isCone: true, cx: 106, cz: -24, rBottom: 3.8, rTop: 2.8, minY: 0, maxY: 22.0 });
    this.buildingColliders.push({ isCone: true, cx: 106, cz: -24, rBottom: 5.5, rTop: 5.5, minY: 21.8, maxY: 27.6 });

    // Enterable Airport Terminal & Hangar
    this._addBox(22, 11, 20, this.resortWhiteMat, 104, 5.5, 24);
    this._addBox(22.6, 1.2, 20.6, this.tealStuccoMat, 104, 11.2, 24);
    this._addExteriorDoor(104, 0.12, 13.68, Math.PI, 4.8, 3.6);
    this.buildingColliders.push({ minX: 93, maxX: 115, minZ: 14, maxZ: 34, maxY: 11.8 });
    this._addSign('PALM BAY AIRPORT', 'ENTER TERMINAL • ISLAND AVIATION', 13.5, 2.8, 104, 8.6, 13.8, Math.PI, '#0c3b68', '#ffde59');
  }

  _buildSouthDistricts() {
    // South (0, 108): Enterable Oceanview Luxury Condo Towers (clean hollow exterior shells — ZERO interior glass cross-walls!)
    const condos = [
      [-18, 116, 18, 26, 18, this.resortWhiteMat],
      [14, 116, 20, 32, 18, this.resortAquaMat]
    ];
    for (const [cx, cz, cw, ch, cd, mat] of condos) {
      this._addHollowShell(cw, ch, cd, mat, cx, ch * 0.5, cz, false, true);
      this._addPerimeterRim(cw + 1.2, cd + 1.2, 0.7, 0.7, this.marbleMat, cx, ch + 0.35, cz);
      this._addExteriorDoor(cx, 0.12, cz - cd * 0.5 - 0.24, Math.PI, 4.4, 3.5);
      this.buildingColliders.push({ minX: cx - cw * 0.5, maxX: cx + cw * 0.5, minZ: cz - cd * 0.5, maxZ: cz + cd * 0.5, maxY: ch + 0.7 });
    }
    this._addSign('OCEANVIEW CONDOS', 'LUXURY PENTHOUSE SUITES', 13.5, 2.8, 14, 7.2, 106.7, Math.PI, '#0a4e64', '#fff4c2');

    // Southwest (-108, 108): Enterable Tiki Boardwalk & Colorful Surf Shops
    const shops = [
      [-124, 96, 16, 11, 14, this.resortCoralMat, true],
      [-104, 96, 16, 13, 14, this.resortWhiteMat, true],
      [-124, 124, 16, 12, 14, this.resortAquaMat, false]
    ];
    for (const [sx, sz, sw, sh, sd, mat, hasDoor] of shops) {
      this._addBox(sw, sh, sd, mat, sx, sh * 0.5, sz);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(sw, sd) * 0.75, 2.8, 4), this.terracottaMat);
      roof.rotation.y = Math.PI * 0.25;
      roof.position.set(sx, sh + 1.4, sz);
      this.scene.add(roof);
      if (hasDoor) this._addExteriorDoor(sx, 0.12, sz - sd * 0.5 - 0.24, Math.PI, 4.0, 3.3);
      this.buildingColliders.push({ minX: sx - sw * 0.5, maxX: sx + sw * 0.5, minZ: sz - sd * 0.5, maxZ: sz + sd * 0.5, maxY: sh + 0.5 });
    }
    this._addSign('TIKI SURF PLAZA', 'ENTER SHOPS • BOARDWALK MARKET', 13.5, 2.8, -114, 6.2, 88.7, Math.PI, '#d9534f', '#fff6d1');

    // Southeast (108, 108): Coastal Resort Plaza & Tropical Towers (clean single facades, zero intersecting boxes!)
    const seTowers = [
      [96, 106, 18, 26, 18, this.resortWhiteMat],
      [124, 106, 18, 30, 18, this.resortCoralMat],
      [110, 128, 22, 20, 16, this.resortAquaMat]
    ];
    for (const [tx, tz, tw, th, td, mat] of seTowers) {
      this._addBox(tw, th, td, mat, tx, th * 0.5, tz);
      this._addPerimeterRim(tw + 1.0, td + 1.0, 0.65, 0.7, this.terracottaMat, tx, th + 0.35, tz);
      this.buildingColliders.push({ minX: tx - tw * 0.5, maxX: tx + tw * 0.5, minZ: tz - td * 0.5, maxZ: tz + td * 0.5, maxY: th + 0.7 });
    }
  }

  _buildIslandParkingLots() {
    let carCursor = 0;
    for (const def of ISLAND_PARKING_LOTS) {
      this._addBox(def.w, 0.12, def.d, this.interAsphaltMat, def.cx, 0.06, def.cz);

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
    // Golden sandy shoreline palms, beach umbrellas & wooden lifeguard towers all around the island beach!
    let seed = 55;
    for (let pos = -188; pos <= 188; pos += 28) {
      this._addPalmTree(pos, -196, 1.15, seed++);
      this._addPalmTree(pos, 196, 1.15, seed++);
      this._addPalmTree(-196, pos, 1.15, seed++);
      this._addPalmTree(196, pos, 1.15, seed++);
    }

    // Coastal beach umbrellas & wooden lifeguard towers on all 4 golden shorelines
    for (const [lx, lz] of [[0, -206], [0, 206], [-206, 0], [206, 0]]) {
      this._addBox(2.8, 3.2, 2.8, this.woodMat, lx, 1.6, lz);
      this._addBox(3.4, 2.6, 3.4, this.whitePaintMat, lx, 4.4, lz);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.3, 4), this.redStripeMat);
      cap.rotation.y = Math.PI * 0.25;
      cap.position.set(lx, 6.3, lz);
      this.scene.add(cap);
      this._addBeachUmbrella(lx - 12, lz, this.coralStuccoMat);
      this._addBeachUmbrella(lx + 12, lz, this.tealStuccoMat);
    }

    // Distant volcanic sea-stacks & outer tropical islets visible from the helicopter!
    const islets = [
      [-310, -280, 44, 28], [295, -310, 52, 34], [-320, 260, 48, 26], [315, 290, 56, 38],
      [0, -340, 42, 22], [350, 20, 46, 30], [-345, -15, 50, 28], [40, 340, 40, 24]
    ];
    for (const [ix, iz, rad, h] of islets) {
      const sandBase = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 1.25, 2.4, 14), this.sandMat);
      sandBase.position.set(ix, 0.0, iz);
      this.scene.add(sandBase);
      const peak = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.72, h, 10), this.rockMat);
      peak.position.set(ix, h * 0.5, iz);
      this.scene.add(peak);
    }
  }

  /**
   * Builds 8 Enterable, Furnished Tropical Island Buildings with 3D Exit Doors, Solid Furniture,
   * Gold/Cash Heist Loot, Solid Non-Phasing Stair Railings, AND 6 Floors of Stairs up Grand Palm Resort to the Helipad!
   */
  _buildIslandInteriors() {
    const nav = this._nav;
    if (!nav.seats) nav.seats = [];

    const addSolidProp = (roomGroup, lx, ly, lz, w, h, d, jumpable = true) => {
      const rec = roomGroup.userData.roomRec;
      if (!rec) return;
      rec.props.push({
        minX: rec.x + lx - w * 0.5,
        maxX: rec.x + lx + w * 0.5,
        minY: rec.y + ly,
        maxY: rec.y + ly + h,
        minZ: rec.z + lz - d * 0.5,
        maxZ: rec.z + lz + d * 0.5,
        jumpable
      });
    };

    const addExitDoor = (roomGroup, side) => {
      const rec = roomGroup.userData.roomRec;
      const w = 3.2;
      const h = 2.95;
      const g = new THREE.Group();
      let dx = 0, dz = 0, ry = 0;
      if (side === 'S') { dz = rec.d * 0.5 - 0.14; ry = Math.PI; }
      else if (side === 'N') { dz = -rec.d * 0.5 + 0.14; ry = 0; }
      else if (side === 'E') { dx = rec.w * 0.5 - 0.14; ry = -Math.PI / 2; }
      else { dx = -rec.w * 0.5 + 0.14; ry = Math.PI / 2; }
      g.position.set(dx, 0.05, dz);
      g.rotation.y = ry;

      const fL = new THREE.Mesh(new THREE.BoxGeometry(0.18, h, 0.24), this.brassMat);
      fL.position.set(-w * 0.5, h * 0.5, 0);
      const fR = fL.clone();
      fR.position.x = w * 0.5;
      const fT = new THREE.Mesh(new THREE.BoxGeometry(w + 0.36, 0.22, 0.28), this.brassMat);
      fT.position.set(0, h + 0.11, 0);
      const pL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.47, h - 0.08, 0.10), this.darkWoodMat);
      pL.position.set(-w * 0.25, h * 0.5, 0.02);
      const pR = pL.clone();
      pR.position.x = w * 0.25;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.84, 0.09, 0.18), this.brassMat);
      bar.position.set(0, 1.05, 0.08);
      const sign = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.40, 0.14), this.exitSignMat);
      sign.position.set(0, h + 0.45, 0.06);
      g.add(fL, fR, fT, pL, pR, bar, sign);
      roomGroup.add(g);
      return { exitDoorX: rec.x + dx, exitDoorZ: rec.z + dz };
    };

    const addLoot = (roomGroup, lx, ly, lz, kind = 'gold') => {
      const rec = roomGroup.userData.roomRec;
      const g = new THREE.Group();
      g.position.set(lx, ly, lz);
      if (kind === 'gold') {
        for (let b = 0; b < 3; b++) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.22), this.goldMat);
          bar.position.set((b - 1) * 0.18, 0.07 + (b === 1 ? 0.14 : 0), 0);
          g.add(bar);
        }
      } else {
        for (let b = 0; b < 2; b++) {
          const stack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.20), this.cashMat);
          stack.position.set(0, 0.06 + b * 0.12, 0);
          g.add(stack);
        }
      }
      roomGroup.add(g);
      nav.loot.push({
        mesh: g,
        kind,
        label: kind === 'gold' ? 'STEAL RESORT GOLD (+25 🪙)' : 'STEAL CASH STACK (+15 🪙)',
        coins: kind === 'gold' ? 25 : 15,
        score: kind === 'gold' ? 400 : 250,
        wantedBoost: 1,
        worldX: rec.x + lx,
        worldY: rec.y + ly + 0.2,
        worldZ: rec.z + lz,
        stolen: false
      });
    };

    const addResortFurnishing = (roomGroup, w, d, variant = 0) => {
      const rec = roomGroup.userData.roomRec;
      // Reception / lounge desk + receptionist chair + tropical sofa + potted palm + gold/cash loot
      const deskX = -w * 0.28;
      const deskZ = -d * 0.22;
      const desk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.05, 1.25), this.woodMat);
      desk.position.set(deskX, 0.57, deskZ);
      roomGroup.add(desk);
      addSolidProp(roomGroup, deskX, 0.05, deskZ, 3.4, 1.05, 1.25, true);
      addLoot(roomGroup, deskX + 0.6, 1.12, deskZ, variant % 2 === 0 ? 'gold' : 'cash');

      // Reception chair behind desk facing into the room (+Z)
      const chX = deskX - 0.35;
      const chZ = deskZ - 1.02;
      const chSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.30, 0.08, 14), this.sofaMat);
      chSeat.position.set(chX, 0.52, chZ);
      const chLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.24, 0.46, 10), this.darkMetalMat);
      chLeg.position.set(chX, 0.28, chZ);
      const chBack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.10), this.sofaMat);
      chBack.position.set(chX, 0.82, chZ - 0.26);
      roomGroup.add(chSeat, chLeg, chBack);
      addSolidProp(roomGroup, chX, 0.05, chZ, 0.68, 0.96, 0.68, true);
      if (rec) {
        const chairSeat = { roomId: rec.id, x: rec.x + chX, y: rec.y + 0.08, z: rec.z + chZ, yaw: Math.PI, mode: 'sit' };
        rec.seats.push(chairSeat);
        nav.seats.push(chairSeat);
      }

      // Curved tropical lounge sofa (faces -Z) with 2 registered seat cushions!
      const sx = -w * 0.26;
      const sz = d * 0.20;
      const sofaSeat = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.52, 1.15), variant % 2 === 0 ? this.sofaMat : this.coralFabricMat);
      sofaSeat.position.set(sx, 0.31, sz);
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.65, 0.26), variant % 2 === 0 ? this.sofaMat : this.coralFabricMat);
      sofaBack.position.set(sx, 0.72, sz + 0.48);
      roomGroup.add(sofaSeat, sofaBack);
      addSolidProp(roomGroup, sx, 0.05, sz, 3.2, 0.95, 1.25, true);
      if (rec) {
        for (const offX of [-0.82, 0.82]) {
          const sRec = { roomId: rec.id, x: rec.x + sx + offX, y: rec.y + 0.10, z: rec.z + sz + 0.02, yaw: 0, mode: 'couch' };
          rec.seats.push(sRec);
          nav.seats.push(sRec);
        }
      }

      // Hyper-Realistic Lathe-turned ceramic potted botanical plant with dark soil, woody stem & layered 3D tropical foliage!
      const px = w * 0.34;
      const pz = d * 0.28;
      const plantGrp = new THREE.Group();
      plantGrp.position.set(px, 0.05, pz);
      plantGrp.add(new THREE.Mesh(this._ceramicPotGeo, this.porcelainMat));
      const soil = new THREE.Mesh(new THREE.CircleGeometry(0.31, 14), this.soilMat);
      soil.rotation.x = -Math.PI / 2;
      soil.position.y = 0.55;
      plantGrp.add(soil);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.06, 0.72, 8), this.barkMat);
      stem.position.y = 0.88;
      plantGrp.add(stem);
      const leaves = new THREE.Mesh(this._canopyClusterGeo, this.leafFoliageMat);
      leaves.position.y = 1.42;
      leaves.scale.setScalar(0.46);
      plantGrp.add(leaves);
      const palmTop = new THREE.Mesh(this._palmCrownGeo, this.palmFrondMat);
      palmTop.position.y = 1.24;
      palmTop.scale.setScalar(0.24);
      plantGrp.add(palmTop);
      roomGroup.add(plantGrp);
      addSolidProp(roomGroup, px, 0.05, pz, 0.9, 1.7, 0.9, false);
    };

    const addInteriorPartitionDoor = (roomGroup, lx, lz, span, roomH, ry = 0, doorOffset = 0, label = 'SUITE DOOR') => {
      const rec = roomGroup.userData.roomRec;
      const p = new THREE.Group();
      p.position.set(lx, 0, lz);
      p.rotation.y = ry;
      const doorW = 2.2;
      const doorH = 2.85;
      const wallT = 0.24;
      const leftLen = Math.max(0.4, span * 0.5 + doorOffset - doorW * 0.5);
      const rightLen = Math.max(0.4, span - leftLen - doorW);

      const leftW = new THREE.Mesh(new THREE.BoxGeometry(leftLen, roomH, wallT), this.intWallMat);
      leftW.position.set(-span * 0.5 + leftLen * 0.5, roomH * 0.5, 0);
      const rightW = new THREE.Mesh(new THREE.BoxGeometry(rightLen, roomH, wallT), this.intWallMat);
      rightW.position.set(span * 0.5 - rightLen * 0.5, roomH * 0.5, 0);
      const header = new THREE.Mesh(new THREE.BoxGeometry(doorW, Math.max(0.3, roomH - doorH), wallT), this.intWallMat);
      header.position.set(doorOffset, doorH + Math.max(0.3, roomH - doorH) * 0.5, 0);
      const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.14, doorH, wallT + 0.08), this.darkWoodMat);
      trimL.position.set(doorOffset - doorW * 0.5, doorH * 0.5, 0);
      const trimR = trimL.clone();
      trimR.position.x = doorOffset + doorW * 0.5;
      const trimT = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.28, 0.16, wallT + 0.08), this.darkWoodMat);
      trimT.position.set(doorOffset, doorH + 0.08, 0);
      p.add(leftW, rightW, header, trimL, trimR, trimT);

      const hinge = new THREE.Group();
      hinge.position.set(doorOffset - doorW * 0.5 + 0.07, 0.05, 0);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.14, doorH - 0.08, 0.08), this.darkWoodMat);
      panel.position.set((doorW - 0.14) * 0.5, (doorH - 0.08) * 0.5, 0);
      const knobF = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), this.brassMat);
      knobF.position.set(doorW - 0.34, 1.15, 0.08);
      const knobB = knobF.clone();
      knobB.position.z = -0.08;
      hinge.add(panel, knobF, knobB);
      p.add(hinge);
      roomGroup.add(p);

      const cosR = Math.cos(ry);
      const sinR = Math.sin(ry);
      const worldX = rec.x + lx + doorOffset * cosR;
      const worldZ = rec.z + lz - doorOffset * sinR;
      const doorRec = {
        hinge,
        isOpen: false,
        isVault: false,
        closedAngle: 0,
        openAngle: -Math.PI * 0.56,
        currentAngle: 0,
        targetAngle: 0,
        worldX,
        worldY: rec.y + 1.4,
        worldZ,
        labelOpen: `OPEN ${label}`,
        labelClose: `CLOSE ${label}`
      };
      nav.doors.push(doorRec);
      rec.partitions.push({
        worldX: rec.x + lx,
        worldZ: rec.z + lz,
        ry,
        span,
        doorW,
        doorOffset,
        doorRec
      });
    };

    const createIslandRoom = (parent, x, y, z, w, h, d, cuts = null) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const cutFloor = cuts ? cuts.floor || null : null;
      const cutCeiling = cuts ? cuts.ceiling || null : null;

      // 4 inward walls
      const wNS = new THREE.PlaneGeometry(w, h);
      const wEW = new THREE.PlaneGeometry(d, h);
      const nW = new THREE.Mesh(wNS, this.intWallMat); nW.position.set(0, h * 0.5, -d * 0.5);
      const sW = new THREE.Mesh(wNS, this.intWallMat); sW.rotation.y = Math.PI; sW.position.set(0, h * 0.5, d * 0.5);
      const wW = new THREE.Mesh(wEW, this.intWallMat); wW.rotation.y = Math.PI / 2; wW.position.set(-w * 0.5, h * 0.5, 0);
      const eW = new THREE.Mesh(wEW, this.intWallMat); eW.rotation.y = -Math.PI / 2; eW.position.set(w * 0.5, h * 0.5, 0);
      g.add(nW, sW, wW, eW);

      const floorMesh = new THREE.Mesh(makeCutSlabGeo(w - 0.08, d - 0.08, cutFloor, false), this.intFloorMat);
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.y = 0.05;
      g.add(floorMesh);

      const ceilMesh = new THREE.Mesh(makeCutSlabGeo(w - 0.08, d - 0.08, cutCeiling, true), this.intCeilingMat);
      ceilMesh.rotation.x = Math.PI / 2;
      ceilMesh.position.y = h;
      g.add(ceilMesh);

      // Warm resort ceiling LED panels
      const lightP = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 1.4), this.intLightMat);
      lightP.position.set(-w * 0.18, h - 0.12, 0);
      g.add(lightP);

      const holeSrc = cutFloor || cutCeiling || null;
      const roomRec = {
        id: nav.rooms.length,
        cluster: parent,
        x, y, z, w, h, d,
        minX: x - w * 0.5, maxX: x + w * 0.5,
        minZ: z - d * 0.5, maxZ: z + d * 0.5,
        floorY: y + 0.05,
        ceilY: y + h,
        hasFloorHole: !!cutFloor,
        hasCeilHole: !!cutCeiling,
        holeWorld: holeSrc ? {
          minX: x + holeSrc.x - holeSrc.w * 0.5,
          maxX: x + holeSrc.x + holeSrc.w * 0.5,
          minZ: z + holeSrc.z - holeSrc.d * 0.5,
          maxZ: z + holeSrc.z + holeSrc.d * 0.5
        } : null,
        partitions: [],
        props: [],
        seats: [],
        group: g
      };
      g.userData.roomRec = roomRec;

      // Upper-floor stairwell guardrails (EXACT same architectural top bar + mid bar + vertical posts as Downtown City!)
      if (cutFloor) {
        const hw = cutFloor.w * 0.5;
        const hd = cutFloor.d * 0.5;
        const railY = 0.96;
        const midY = 0.50;
        const postGeo = new THREE.CylinderGeometry(0.028, 0.028, railY + 0.02, 6);
        const addGSeg = (x1, z1, x2, z2, nPosts) => {
          const dx = x2 - x1;
          const dz = z2 - z1;
          const len = Math.hypot(dx, dz);
          const ang = Math.atan2(dx, dz);
          const cx = (x1 + x2) * 0.5;
          const cz = (z1 + z2) * 0.5;
          const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len + 0.06, 8), this.brassMat);
          topBar.rotation.x = Math.PI / 2;
          topBar.rotation.z = -ang;
          topBar.position.set(cx, railY, cz);
          g.add(topBar);
          const midBar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, len + 0.04, 6), this.brassMat);
          midBar.rotation.x = Math.PI / 2;
          midBar.rotation.z = -ang;
          midBar.position.set(cx, midY, cz);
          g.add(midBar);
          for (let i = 0; i <= nPosts; i++) {
            const t = i / nPosts;
            const post = new THREE.Mesh(postGeo, this.brassMat);
            post.position.set(x1 + dx * t, railY * 0.5, z1 + dz * t);
            g.add(post);
          }
        };
        addGSeg(cutFloor.x - hw, cutFloor.z - hd, cutFloor.x + hw, cutFloor.z - hd, 3);
        addGSeg(cutFloor.x - hw, cutFloor.z - hd, cutFloor.x - hw, cutFloor.z + hd, 4);
        addGSeg(cutFloor.x + hw, cutFloor.z - hd, cutFloor.x + hw, cutFloor.z + hd, 4);
        addSolidProp(g, cutFloor.x, 0.05, cutFloor.z - hd, cutFloor.w + 0.16, 1.15, 0.22, false);
        addSolidProp(g, cutFloor.x - hw, 0.05, cutFloor.z, 0.22, 1.15, cutFloor.d + 0.16, false);
        addSolidProp(g, cutFloor.x + hw, 0.05, cutFloor.z, 0.22, 1.15, cutFloor.d + 0.16, false);
        if (!cutCeiling) {
          addGSeg(cutFloor.x - hw, cutFloor.z + hd, cutFloor.x, cutFloor.z + hd, 2);
          addSolidProp(g, cutFloor.x - hw * 0.5, 0.05, cutFloor.z + hd, hw + 0.12, 1.15, 0.22, false);
        }
      }

      parent.add(g);
      nav.rooms.push(roomRec);
      return g;
    };

    const addIslandStaircase = (roomGroup, x, z, rise, flightW = 1.48) => {
      const st = new THREE.Group();
      st.position.set(x, 0, z);
      const midY = 0.05 + (rise - 0.05) * 0.5;
      const halfRun = 2.45;
      const offsetX = flightW * 0.54;
      const outerX = offsetX + flightW * 0.5 + 0.02;
      const innerX = Math.max(0.02, offsetX - flightW * 0.5 - 0.02);
      const landD = 1.55;
      const railH = 0.94;

      const buildFlight = (fx, yStart, yEnd, zStart, zEnd) => {
        const nSteps = 9;
        const fRise = yEnd - yStart;
        const fRun = zEnd - zStart;
        const absRun = Math.abs(fRun);
        const stepH = fRise / nSteps;
        const stepD = absRun / nSteps;
        const diagLen = Math.hypot(fRise, absRun);
        const dirZ = Math.sign(fRun) || -1;
        const pitchX = dirZ < 0 ? Math.atan2(fRise, absRun) : -Math.atan2(fRise, absRun);
        const stepGeo = new THREE.BoxGeometry(flightW, stepH + 0.08, stepD + 0.06);
        for (let i = 0; i < nSteps; i++) {
          const step = new THREE.Mesh(stepGeo, this.woodMat);
          step.position.set(fx, yStart + (i + 0.5) * stepH, zStart + ((i + 0.5) / nSteps) * fRun);
          st.add(step);
        }
        // EXACT same diagonal stringers + sloped top rail + mid rail + 6 vertical balusters per side as Downtown City!
        const stringerGeo = new THREE.BoxGeometry(0.10, 0.22, Math.max(0.5, diagLen - 0.14));
        const handrailGeo = new THREE.CylinderGeometry(0.032, 0.032, diagLen + 0.06, 8);
        handrailGeo.rotateX(Math.PI / 2);
        const midRailGeo = new THREE.CylinderGeometry(0.020, 0.020, diagLen + 0.02, 6);
        midRailGeo.rotateX(Math.PI / 2);
        const balusterGeo = new THREE.CylinderGeometry(0.022, 0.022, railH + 0.04, 6);
        const midFY = (yStart + yEnd) * 0.5;
        const midFZ = (zStart + zEnd) * 0.5;
        for (const side of [-1, 1]) {
          const sx = fx + side * (flightW * 0.5 + 0.02);
          const stringer = new THREE.Mesh(stringerGeo, this.darkMetalMat);
          stringer.position.set(sx, midFY - 0.03, midFZ);
          stringer.rotation.x = pitchX;
          st.add(stringer);

          const handrail = new THREE.Mesh(handrailGeo, this.brassMat);
          handrail.position.set(sx, midFY + railH, midFZ);
          handrail.rotation.x = pitchX;
          st.add(handrail);

          const midRail = new THREE.Mesh(midRailGeo, this.brassMat);
          midRail.position.set(sx, midFY + railH * 0.52, midFZ);
          midRail.rotation.x = pitchX;
          st.add(midRail);

          for (let b = 0; b <= 5; b++) {
            const bt = b / 5;
            const post = new THREE.Mesh(balusterGeo, this.brassMat);
            post.position.set(sx, yStart + bt * fRise + railH * 0.5, zStart + bt * fRun);
            st.add(post);
          }
        }
      };

      buildFlight(-offsetX, 0.05, midY, halfRun, -halfRun);
      const backZ = -halfRun - landD + 0.06;
      const landing = new THREE.Mesh(new THREE.BoxGeometry(outerX * 2 + 0.08, 0.22, landD), this.woodMat);
      landing.position.set(0, midY - 0.08, -halfRun - landD * 0.5);
      st.add(landing);

      // Complete wrap-around mid-landing railings (matching Downtown City 1-for-1!)
      const landPostGeo = new THREE.CylinderGeometry(0.026, 0.026, railH + 0.04, 6);
      const addLandRail = (x1, z1, x2, z2, nPosts) => {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const len = Math.hypot(dx, dz);
        const ang = Math.atan2(dx, dz);
        const cx = (x1 + x2) * 0.5;
        const cz = (z1 + z2) * 0.5;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len + 0.06, 8), this.brassMat);
        top.rotation.x = Math.PI / 2;
        top.rotation.z = -ang;
        top.position.set(cx, midY + railH, cz);
        st.add(top);
        const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, len + 0.04, 6), this.brassMat);
        mid.rotation.x = Math.PI / 2;
        mid.rotation.z = -ang;
        mid.position.set(cx, midY + railH * 0.52, cz);
        st.add(mid);
        for (let i = 0; i <= nPosts; i++) {
          const t = i / nPosts;
          const post = new THREE.Mesh(landPostGeo, this.brassMat);
          post.position.set(x1 + dx * t, midY + railH * 0.5, z1 + dz * t);
          st.add(post);
        }
      };
      addLandRail(-outerX, -halfRun, -outerX, backZ, 2);
      addLandRail(-outerX, backZ, outerX, backZ, 3);
      addLandRail(outerX, backZ, outerX, -halfRun, 2);
      if (innerX > 0.025) addLandRail(-innerX, -halfRun, innerX, -halfRun, 1);

      buildFlight(offsetX, midY, rise, -halfRun, halfRun);
      roomGroup.add(st);

      // Solid non-phasing stair railing colliders (outer left/right, mid-landing back, center divider)
      addSolidProp(roomGroup, x - outerX, 0.05, z - landD * 0.5, 0.16, rise + 1.0, halfRun * 2 + landD, false);
      addSolidProp(roomGroup, x + outerX, 0.05, z - landD * 0.5, 0.16, rise + 1.0, halfRun * 2 + landD, false);
      addSolidProp(roomGroup, x, midY - 0.05, z - halfRun - landD + 0.06, outerX * 2 + 0.12, 1.15, 0.18, false);
      addSolidProp(roomGroup, x, 0.05, z + 0.12, 0.14, rise + 0.9, halfRun * 1.85, false);

      nav.stairs.push({
        cx: roomGroup.position.x + x,
        cz: roomGroup.position.z + z,
        baseY: roomGroup.position.y + 0.05,
        rise,
        flightW,
        ry: 0,
        type: 'switchback',
        offsetX,
        halfRun,
        landD
      });
    };

    const registerBuilding = (name, x, z, w, d, floors, floorH, doorSide, reachHelipad = false) => {
      const grp = new THREE.Group();
      grp.visible = false;
      this.interiorsRoot.add(grp);
      this.interiorClusters.push({ cx: x, cz: z, group: grp });

      const stairX = w * 0.5 - 3.0;
      const stairZ = -d * 0.5 + 5.2;
      const hole = floors > 1 || reachHelipad ? { x: stairX, z: stairZ - 0.75, w: 3.45, d: 6.7 } : null;

      let groundRoom = null;
      for (let fl = 0; fl < floors; fl++) {
        const isLast = fl === floors - 1;
        const fy = 0.12 + fl * floorH;
        const rm = createIslandRoom(grp, x, fy, z, w - 0.8, floorH, d - 0.8, {
          floor: fl > 0 ? hole : null,
          ceiling: (!isLast || reachHelipad) ? hole : null
        });
        if (fl === 0) groundRoom = rm;
        addResortFurnishing(rm, w - 0.8, d - 0.8, fl);
        // Add an interactive interior partition wall & hinged swinging door inside roomy suites/lobbies!
        if (w >= 15.0 && d >= 13.0) {
          addInteriorPartitionDoor(rm, -w * 0.14, 0, d - 0.9, floorH, Math.PI * 0.5, 0, fl === 0 ? 'LOBBY SUITE DOOR' : `FLOOR ${fl + 1} SUITE DOOR`);
        }
        if (!isLast || reachHelipad) {
          addIslandStaircase(rm, stairX, stairZ, floorH);
        }
      }

      const rec0 = groundRoom.userData.roomRec;
      const exitInfo = addExitDoor(groundRoom, doorSide);
      let extX = x, extZ = z, intX = x, intZ = z, extYaw = 0, intYaw = 0, extNx = 0, extNz = 0;
      if (doorSide === 'S') {
        extZ = z + d * 0.5 + 2.2; intZ = z + d * 0.5 - 2.6;
        extYaw = Math.PI; intYaw = 0; extNz = 1;
      } else {
        extZ = z - d * 0.5 - 2.2; intZ = z - d * 0.5 + 2.6;
        extYaw = 0; intYaw = Math.PI; extNz = -1;
      }

      nav.portals.push({
        name,
        room: rec0,
        extDoorX: x,
        extDoorY: 1.7,
        extDoorZ: doorSide === 'S' ? z + d * 0.5 + 0.3 : z - d * 0.5 - 0.3,
        extX, extY: 0.12, extZ, extYaw, extNx, extNz,
        intX, intY: rec0.floorY, intZ, intYaw,
        exitDoorX: exitInfo.exitDoorX,
        exitDoorZ: exitInfo.exitDoorZ
      });
    };

    // 1. Grand Palm Resort: 6 continuous floors (0.12 -> 48.12) straight to the Island Rooftop Helipad!
    registerBuilding('GRAND PALM RESORT', 0, -108, 25.2, 23.2, 6, 8.0, 'S', true);
    // 2-3. Sunset Beach Club & Coral Villa
    registerBuilding('SUNSET BEACH CLUB', -104, -18, 13.4, 11.4, 2, 6.5, 'S', false);
    registerBuilding('CORAL CABANA VILLA', -124, -18, 13.4, 11.4, 1, 6.5, 'S', false);
    // 4. Palm Bay Airport Terminal
    registerBuilding('PALM BAY AIRPORT', 104, 24, 21.2, 19.2, 1, 7.2, 'N', false);
    // 5-6. Oceanview Luxury Condos
    registerBuilding('OCEANVIEW CONDO WEST', -18, 116, 17.2, 17.2, 3, 7.6, 'N', false);
    registerBuilding('OCEANVIEW CONDO EAST', 14, 116, 19.2, 17.2, 3, 7.6, 'N', false);
    // 7-8. Tiki Boardwalk Shops
    registerBuilding('TIKI SURF SHOP', -124, 96, 15.2, 13.2, 1, 6.5, 'N', false);
    registerBuilding('SUNSET MARKET', -104, 96, 15.2, 13.2, 2, 6.2, 'N', false);
  }

  _mergeStaticByMaterial() {
    this.scene.updateMatrixWorld(true);
    const groups = new Map();
    const toRemove = [];

    const collectMeshes = (obj) => {
      if (this._preExisting.has(obj)) return;
      if (obj.userData && obj.userData.noMerge) return;
      if (obj.isInstancedMesh || obj.isLight || obj.isSprite) return;
      if (obj.isMesh && obj.geometry && obj.material && !Array.isArray(obj.material)) {
        obj.updateMatrixWorld(true);
        const cloned = obj.geometry.clone();
        cloned.applyMatrix4(obj.matrixWorld);
        if (!groups.has(obj.material)) groups.set(obj.material, []);
        groups.get(obj.material).push(cloned);
        toRemove.push(obj);
      } else if (obj.isGroup) {
        const kids = [...obj.children];
        for (const k of kids) collectMeshes(k);
        toRemove.push(obj);
      }
    };

    for (const child of [...this.scene.children]) {
      collectMeshes(child);
    }
    for (const obj of toRemove) {
      if (obj.parent) obj.parent.remove(obj);
      if (obj.isMesh && obj.geometry) obj.geometry.dispose();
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
      p.sprite.position.set(p.spread * (0.4 + t * 1.4), 1.3 + Math.sin(t * Math.PI) * 3.6, 2.4 + t * 2.2);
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
