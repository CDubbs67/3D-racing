import * as THREE from 'three';
import {
  createHighwayBillboard,
  createJerseyBarrierSegment,
  createRealisticBuilding,
  createRealisticPalmTree,
  createStreetLamp
} from './models.js';
import {
  createBuildingFacadeTextures,
  createConcreteTexture,
  createRoadPBRMaps,
  createSidewalkTexture,
  createSignTexture,
  createUrbanGroundTexture
} from './textures.js';

export const BLOCK_SIZE = 108;
export const ROAD_WIDTH = 14.8;
export const ROAD_HALF = ROAD_WIDTH * 0.5; // 7.4
export const INTERSECTION_HALF = 8.4;

const STREET_NAMES_NS = ['BROADWAY AVE', 'PACIFIC BLVD', 'GRAND AVE', 'METRO PKWY', 'SUNSET AVE', 'CENTRAL BLVD'];
const STREET_NAMES_EW = ['HARBOR BLVD', 'MIDTOWN EXPWY', 'NEON PLAZA', 'MARKET ST', 'BAYSHORE DR', 'OLYMPIC BLVD'];

function hash2D(gx, gz) {
  let h = (gx * 374761393 + gz * 668265263) ^ 0x5bf03635;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function getStreetName(axis, gridCoord) {
  const list = axis === 'ns' ? STREET_NAMES_NS : STREET_NAMES_EW;
  const idx = ((gridCoord % list.length) + list.length) % list.length;
  return list[idx];
}

/**
 * Streams a true infinite 3D metropolitan city road grid around the player:
 * - Every integer (gx, gz) is a real 4-way intersection with crosswalks & traffic signals.
 * - Every grid edge is a 4-lane PBR asphalt avenue lined with concrete Jersey barriers & streetlamps.
 * - Every square block between avenues is packed with hyper-realistic multi-tiered skyscrapers,
 *   brick mid-rises, paved sidewalks, palm planters, and billboards — on ALL sides of ALL turns,
 *   with infinite turns on turns and ZERO dead ends!
 */
export class CityGridStreamer {
  constructor(scene) {
    this.scene = scene;
    this.chunks = new Map(); // key "gx,gz" -> THREE.Group
    this.lastCenterGX = null;
    this.lastCenterGZ = null;

    // Shared PBR textures & materials (fast 60 FPS streaming!)
    this.roadMaps = createRoadPBRMaps();
    // Each road segment is (BLOCK_SIZE - ROAD_WIDTH) = 93.2m long => repeat Y = 6.2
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

    this.intersectionTex = this._createIntersectionTexture();
    this.intersectionMat = new THREE.MeshStandardMaterial({
      map: this.intersectionTex,
      roughness: 0.68,
      metalness: 0.12
    });

    this.sidewalkTex = createSidewalkTexture();
    this.sidewalkTex.repeat.set(6, 6);
    this.sidewalkMat = new THREE.MeshStandardMaterial({
      map: this.sidewalkTex,
      roughness: 0.85,
      metalness: 0.06
    });

    this.urbanGroundTex = createUrbanGroundTexture();
    this.urbanGroundTex.repeat.set(4, 4);
    this.urbanGroundMat = new THREE.MeshStandardMaterial({
      map: this.urbanGroundTex,
      roughness: 0.9,
      metalness: 0.06
    });

    this.concreteTex = createConcreteTexture();
    this.concreteTex.repeat.set(8, 1);
    this.concreteMat = new THREE.MeshStandardMaterial({
      map: this.concreteTex,
      roughness: 0.88,
      metalness: 0.05
    });

    this.facadeTexs = createBuildingFacadeTextures();
    this.steelMat = new THREE.MeshStandardMaterial({ color: 0x4f596b, roughness: 0.4, metalness: 0.78 });
    this.darkMat = new THREE.MeshStandardMaterial({ color: 0x171b24, roughness: 0.45, metalness: 0.5 });
    this.planterMat = new THREE.MeshStandardMaterial({ color: 0x4b4f58, roughness: 0.88 });
    this.reflectorMat = new THREE.MeshBasicMaterial({ color: 0xffc83d });
    this.greenLampMat = new THREE.MeshBasicMaterial({ color: 0x22ff88 });
    this.amberLampMat = new THREE.MeshBasicMaterial({ color: 0xffb830 });

    const segLen = BLOCK_SIZE - ROAD_WIDTH; // 93.2m
    this.roadSegGeo = new THREE.PlaneGeometry(ROAD_WIDTH, segLen);
    this.interGeo = new THREE.PlaneGeometry(ROAD_WIDTH + 0.4, ROAD_WIDTH + 0.4);
    this.blockGroundGeo = new THREE.PlaneGeometry(BLOCK_SIZE - ROAD_WIDTH, BLOCK_SIZE - ROAD_WIDTH);

    // Pre-build reusable barrier segment geometry (~88m along the straight stretch between intersections)
    this.barrierLen = BLOCK_SIZE - INTERSECTION_HALF * 2 - 2.0; // 89.2m
  }

  _createIntersectionTexture() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#22262e';
    ctx.fillRect(0, 0, size, size);

    // Subtle aggregate grain
    let s = 1337;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < 16000; i++) {
      const v = 26 + Math.floor(rand() * 32);
      ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 5})`;
      ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 2);
    }

    // Crisp zebra crosswalk stripes on ALL 4 sides of the intersection!
    ctx.fillStyle = 'rgba(232, 237, 245, 0.88)';
    for (let p = 68; p < size - 68; p += 40) {
      // North & South crosswalks
      ctx.fillRect(p, 14, 20, 42);
      ctx.fillRect(p, size - 56, 20, 42);
      // West & East crosswalks
      ctx.fillRect(14, p, 42, 20);
      ctx.fillRect(size - 56, p, 42, 20);
    }

    // Subtle stop bars
    ctx.fillStyle = 'rgba(240, 244, 250, 0.72)';
    ctx.fillRect(62, 62, size - 124, 5);
    ctx.fillRect(62, size - 67, size - 124, 5);
    ctx.fillRect(62, 62, 5, size - 124);
    ctx.fillRect(size - 67, 62, 5, size - 124);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  /**
   * Ensures a 5x5 grid of city blocks & intersections around (worldX, worldZ) is loaded.
   */
  update(worldX, worldZ) {
    const cgx = Math.round(worldX / BLOCK_SIZE);
    const cz = Math.round(worldZ / BLOCK_SIZE);
    if (cgx === this.lastCenterGX && cz === this.lastCenterGZ) return;
    this.lastCenterGX = cgx;
    this.lastCenterGZ = cz;

    const radius = 2; // 5x5 = 25 chunks covering ~540m x 540m!
    const needed = new Set();

    for (let dx = -radius; dx <= radius; dx++) {
      for (let dz = -radius; dz <= radius; dz++) {
        const gx = cgx + dx;
        const gz = cz + dz;
        const key = `${gx},${gz}`;
        needed.add(key);
        if (!this.chunks.has(key)) {
          const chunk = this._buildChunk(gx, gz);
          this.scene.add(chunk);
          this.chunks.set(key, chunk);
        }
      }
    }

    // Unload far-behind chunks
    for (const [key, group] of this.chunks.entries()) {
      if (!needed.has(key)) {
        this.scene.remove(group);
        this.chunks.delete(key);
      }
    }
  }

  /**
   * Each chunk (gx, gz) owns:
   * 1. The 4-way intersection centered at (gx * BLOCK_SIZE, gz * BLOCK_SIZE)
   * 2. The North-South road segment running to (gx, gz + 1)
   * 3. The East-West road segment running to (gx + 1, gz)
   * 4. The dense city block occupying the quadrant between (gx, gz) and (gx+1, gz+1)
   */
  _buildChunk(gx, gz) {
    const group = new THREE.Group();
    const ox = gx * BLOCK_SIZE;
    const oz = gz * BLOCK_SIZE;
    group.position.set(ox, 0, oz);

    const r1 = hash2D(gx, gz);
    const r2 = hash2D(gx + 17, gz - 31);
    const r3 = hash2D(gx - 43, gz + 19);

    // --- 1. 4-WAY INTERSECTION BOX AT (0, 0) ---
    const inter = new THREE.Mesh(this.interGeo, this.intersectionMat);
    inter.rotation.x = -Math.PI / 2;
    inter.position.y = 0.01;
    inter.receiveShadow = true;
    group.add(inter);

    // Corner traffic signal poles at diagonal corners of every intersection
    for (const [cx, cz] of [
      [-8.3, -8.3],
      [8.3, 8.3]
    ]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 6.2, 8), this.steelMat);
      pole.position.set(cx, 3.1, cz);
      group.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 0.12), this.steelMat);
      arm.position.set(cx - Math.sign(cx) * 1.5, 5.9, cz);
      group.add(arm);

      const sig = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.95, 0.34), this.darkMat);
      sig.position.set(cx - Math.sign(cx) * 2.6, 5.5, cz);
      group.add(sig);

      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.38), this.greenLampMat);
      lamp.position.set(cx - Math.sign(cx) * 2.6, 5.25, cz);
      group.add(lamp);
    }

    // --- 2. NORTH-SOUTH AVENUE SEGMENT (centered at x = 0, z = +BLOCK_SIZE/2) ---
    const nsRoad = new THREE.Mesh(this.roadSegGeo, this.roadMat);
    nsRoad.rotation.x = -Math.PI / 2;
    nsRoad.position.set(0, 0, BLOCK_SIZE * 0.5);
    nsRoad.receiveShadow = true;
    group.add(nsRoad);

    // Concrete Jersey barriers & streetlamps along NS avenue (stopping cleanly at intersection corners!)
    for (const side of [-1, 1]) {
      const barrier = createJerseyBarrierSegment(this.concreteMat, this.barrierLen);
      barrier.position.set(side * 7.72, 0, BLOCK_SIZE * 0.5);
      group.add(barrier);

      for (const lz of [24, 54, 84]) {
        const lamp = createStreetLamp(side);
        lamp.position.set(side * 8.45, 0, lz);
        group.add(lamp);

        const ref = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.14), this.reflectorMat);
        ref.position.set(side * 7.56, 0.82, lz);
        group.add(ref);
      }
    }

    // --- 3. EAST-WEST AVENUE SEGMENT (centered at x = +BLOCK_SIZE/2, z = 0) ---
    const ewRoad = new THREE.Mesh(this.roadSegGeo, this.roadMat);
    ewRoad.rotation.x = -Math.PI / 2;
    ewRoad.rotation.z = Math.PI / 2;
    ewRoad.position.set(BLOCK_SIZE * 0.5, 0, 0);
    ewRoad.receiveShadow = true;
    group.add(ewRoad);

    for (const side of [-1, 1]) {
      const barrier = createJerseyBarrierSegment(this.concreteMat, this.barrierLen);
      barrier.rotation.y = Math.PI / 2;
      barrier.position.set(BLOCK_SIZE * 0.5, 0, side * 7.72);
      group.add(barrier);

      for (const lx of [24, 54, 84]) {
        const lamp = createStreetLamp(side);
        lamp.rotation.y = -Math.PI / 2;
        lamp.position.set(lx, 0, side * 8.45);
        group.add(lamp);

        const ref = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.08), this.reflectorMat);
        ref.position.set(lx, 0.82, side * 7.56);
        group.add(ref);
      }
    }

    // --- 4. DENSE HYPER-REALISTIC CITY BLOCK IN QUADRANT [+7.4..+100.6] x [+7.4..+100.6] ---
    const blockCenter = BLOCK_SIZE * 0.5; // 54
    const blockGround = new THREE.Mesh(this.blockGroundGeo, this.sidewalkMat);
    blockGround.rotation.x = -Math.PI / 2;
    blockGround.position.set(blockCenter, 0.04, blockCenter);
    blockGround.receiveShadow = true;
    group.add(blockGround);

    // Pack 3x3 = 9 diverse realistic skyscrapers & mid-rise buildings filling EVERY city block!
    // Block interior spans [14 .. 94] on both X and Z (leaving crisp 6.5m paved sidewalks along ALL 4 street edges!)
    const slots = [25, 54, 83];
    for (let bx = 0; bx < 3; bx++) {
      for (let bz = 0; bz < 3; bz++) {
        const hSeed = hash2D(gx * 7 + bx, gz * 11 + bz);
        const texIdx = Math.floor(hSeed * this.facadeTexs.length);
        const isGlass = texIdx < 2;
        const isCenter = bx === 1 && bz === 1;

        const w = 17.5 + hash2D(gx * 3 + bx, gz * 5 + bz) * 5.0;
        const d = 17.5 + hash2D(gx * 5 + bz, gz * 3 + bx) * 5.0;
        // Taller dramatic towers in block center & glass slots, varied realistic skyline heights around edges!
        const h = isCenter
          ? 34 + hSeed * 36
          : isGlass
            ? 20 + hSeed * 28
            : 13 + hSeed * 16;

        const bldg = createRealisticBuilding(this.facadeTexs[texIdx], isGlass, w, h, d);
        bldg.position.set(slots[bx], 0.04, slots[bz]);
        group.add(bldg);
      }
    }

    // Urban palms in concrete sidewalk planters along corners
    for (const [px, pz] of [
      [11.2, 18],
      [11.2, 90],
      [18, 11.2],
      [90, 11.2]
    ]) {
      if (hash2D(gx + px, gz + pz) > 0.35) {
        const planterGroup = new THREE.Group();
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.5, 1.7), this.planterMat);
        box.position.y = 0.25;
        planterGroup.add(box);
        const palm = createRealisticPalmTree(8.5 + r2 * 3.5);
        palm.position.y = 0.4;
        planterGroup.add(palm);
        planterGroup.position.set(px, 0.04, pz);
        group.add(planterGroup);
      }
    }

    // Occasional straight-facing highway billboard cleanly on the sidewalk edge
    if (r1 > 0.55) {
      const variant = Math.floor(r3 * 3);
      const bb = createHighwayBillboard(variant, 1);
      bb.position.set(10.5, 0.04, 42);
      group.add(bb);
    }

    // Overhead street-name sign gantry on every other NS/EW segment
    if ((gx + gz) % 2 === 0) {
      const nsName = getStreetName('ns', gx);
      const ewName = getStreetName('ew', gz);
      const signTex = createSignTexture(nsName, `NEXT CROSS: ${ewName}`, '#0c5231', '#ffdf70');
      const signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 2.1, 0.16),
        new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 })
      );
      const gantry = new THREE.Group();
      for (const sx of [-8.4, 8.4]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 7.6, 8), this.steelMat);
        p.position.set(sx, 3.8, 0);
        gantry.add(p);
      }
      const truss = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.28, 0.28), this.steelMat);
      truss.position.set(0, 7.3, 0);
      gantry.add(truss);
      signBoard.position.set(0, 6.95, 0.18);
      gantry.add(signBoard);
      // Also mount back-facing sign board so it's readable traveling either North OR South!
      const signBack = signBoard.clone();
      signBack.rotation.y = Math.PI;
      signBack.position.z = -0.18;
      gantry.add(signBack);

      gantry.position.set(0, 0, BLOCK_SIZE * 0.5);
      group.add(gantry);
    }

    return group;
  }
}
