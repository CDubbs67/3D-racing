import * as THREE from 'three';
import {
  createAgencyDecalTexture,
  createBarkTexture,
  createBillboardTexture,
  createContactShadowTexture,
  createCrossStreetTexture,
  createDashboardClusterTexture,
  createEasterEggTexture,
  createFoliageTexture,
  createGlowTexture,
  createHazardTexture,
  createHeliFuselageTexture,
  createHyperPineBoughTexture,
  createLicensePlateTexture,
  createLowClearanceSignTexture,
  createPoliceBodyLiveryTexture,
  createSignTexture,
  createSwatArmorTexture,
  createTankArmorPBRMaps,
  createTankTrackTexture,
  createTurnChevronTexture
} from './textures.js';

const shared = {};

function getSharedAssets() {
  if (shared.initialized) return shared;
  shared.initialized = true;

  shared.hazardTex = createHazardTexture('#f5b82e', '#14161c');
  shared.orangeHazardTex = createHazardTexture('#ff5e00', '#f0f3f9');
  shared.policeLiveryTex = createPoliceBodyLiveryTexture();
  shared.plateTex = createLicensePlateTexture('OUTLAW');
  shared.copPlateTex = createLicensePlateTexture('911-PD');
  shared.fbiPlateTex = createLicensePlateTexture('US-GOV');
  shared.fbiDecalTex = createAgencyDecalTexture('FBI', 'FEDERAL PURSUIT UNIT', '#0c0f16', '#ffd24d', '#d9a520');
  shared.swatDecalTex = createAgencyDecalTexture('SWAT', 'SPECIAL WEAPONS & TACTICS', '#10182b', '#ffffff', '#2288ff');
  shared.armyDecalTex = createAgencyDecalTexture('★ U.S. ARMY', 'ARMORED DIVISION 07', '#3a4530', '#e8e4c8', '#b8b088');
  shared.airDecalTex = createAgencyDecalTexture('AIR-1', 'METRO POLICE AVIATION', '#141c2b', '#ffffff', '#e8b638');
  shared.tankArmorMaps = createTankArmorPBRMaps();
  shared.tankTrackTex = createTankTrackTexture();
  shared.swatArmorTex = createSwatArmorTexture();
  shared.heliSkinTex = createHeliFuselageTexture();
  shared.lowSignTex = createLowClearanceSignTexture();
  shared.clusterTex = createDashboardClusterTexture();
  shared.shadowTex = createContactShadowTexture();
  shared.palmBarkTex = createBarkTexture(true);
  shared.oakBarkTex = createBarkTexture(false);
  shared.foliageTex = createFoliageTexture();
  shared.billboardTexs = [
    createBillboardTexture(0),
    createBillboardTexture(1),
    createBillboardTexture(2)
  ];
  shared.crossStreetTex = createCrossStreetTexture();
  shared.chevronRightTex = createTurnChevronTexture(1);
  shared.chevronLeftTex = createTurnChevronTexture(-1);

  shared.redGlowTex = createGlowTexture('rgba(255,34,62,1)', 'rgba(255,34,62,0)');
  shared.blueGlowTex = createGlowTexture('rgba(32,144,255,1)', 'rgba(32,144,255,0)');
  shared.whiteGlowTex = createGlowTexture('rgba(255,248,232,1)', 'rgba(255,248,232,0)');
  shared.amberGlowTex = createGlowTexture('rgba(255,186,62,1)', 'rgba(255,186,62,0)');

  shared.tireMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.86, metalness: 0.08 });
  shared.rimMat = new THREE.MeshStandardMaterial({ color: 0xdce4f0, roughness: 0.14, metalness: 0.95 });
  shared.rotorMat = new THREE.MeshStandardMaterial({ color: 0x8b93a2, roughness: 0.34, metalness: 0.86 });
  shared.caliperMat = new THREE.MeshStandardMaterial({ color: 0xd91c2b, roughness: 0.28, metalness: 0.42 });
  shared.carbonMat = new THREE.MeshStandardMaterial({ color: 0x181c25, roughness: 0.32, metalness: 0.45 });
  shared.chromeMat = new THREE.MeshStandardMaterial({ color: 0xeef4fc, roughness: 0.07, metalness: 0.98 });
  shared.steelMat = new THREE.MeshStandardMaterial({ color: 0x5d6778, roughness: 0.40, metalness: 0.78 });
  shared.darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1c212c, roughness: 0.42, metalness: 0.72 });

  shared.glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x16263d,
    roughness: 0.05,
    metalness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  shared.cabinInteriorMat = new THREE.MeshStandardMaterial({
    color: 0x161a22,
    roughness: 0.82,
    metalness: 0.14
  });
  shared.seatLeatherMat = new THREE.MeshStandardMaterial({
    color: 0x202530,
    roughness: 0.65,
    metalness: 0.12
  });

  shared.interiorWindshieldMat = new THREE.MeshPhysicalMaterial({
    color: 0x9ec4e8,
    roughness: 0.04,
    metalness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.08,
    depthWrite: false
  });

  return shared;
}

function createContactShadow(width, depth, opacity = 0.84) {
  const s = getSharedAssets();
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({
      map: s.shadowTex,
      transparent: true,
      opacity,
      depthWrite: false
    })
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = 0.025;
  return plane;
}

// Smooth cubic interpolation helper for organic automotive curves
function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function gaussian(x, mean, sigma) {
  const d = (x - mean) / sigma;
  return Math.exp(-0.5 * d * d);
}

/**
 * Parametric lofted curved automotive body builder.
 * Generates a continuous smooth curved surface from front nose (u=0) to rear tail (u=1)
 * with curved plan-view taper, muscular wheel-arch haunches, curved shoulder tumblehome,
 * domed hood/deck crown, and rounded aerodynamic nose & tail caps.
 */
function createLoftedCarBodyGeometry({
  length = 4.6,
  uSegs = 48,
  vSegs = 36,
  profileFn
}) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= uSegs; i++) {
    const u = i / uSegs;
    const z = -length * 0.5 + u * length;
    const p = profileFn(u);

    // Taut automotive bumper bevels: keep full muscular width almost to the very ends,
    // then chamfer crisply at nose & tail instead of pinching like a submarine/jellybean!
    let wScale = 1.0;
    let hScale = 1.0;
    if (i === 0 || i === uSegs) {
      wScale = 0.01;
      hScale = 0.01;
    } else if (u < 0.032) {
      const t = u / 0.032;
      wScale = 0.78 + 0.22 * Math.sin(t * Math.PI * 0.5);
      hScale = 0.76 + 0.24 * Math.sin(t * Math.PI * 0.5);
    } else if (u > 0.968) {
      const t = (1 - u) / 0.032;
      wScale = 0.80 + 0.20 * Math.sin(t * Math.PI * 0.5);
      hScale = 0.78 + 0.22 * Math.sin(t * Math.PI * 0.5);
    }

    const midY = (p.bottomY + p.topY) * 0.5;
    const halfH = (p.topY - p.bottomY) * 0.5 * hScale;
    const halfW = p.halfW * wScale;
    const crown = (p.crown || 0.04) * hScale;
    const tumble = p.tumble || 0.11;

    for (let j = 0; j <= vSegs; j++) {
      const v = j / vSegs;
      const phi = v * Math.PI * 2; // 0=bottom, pi/2=right, pi=top, 3pi/2=left

      const sx = Math.sin(phi);
      const cy = -Math.cos(phi);

      // Taut modern sculpted automotive cross-section (crisp beveled shoulders, subtle curved flanks, NEVER blobby!)
      let nx = Math.sign(sx) * Math.pow(Math.abs(sx), 0.36);
      let ny = Math.sign(cy) * Math.pow(Math.abs(cy), 0.42);

      // Subtle inward tumblehome curve on upper shoulders
      if (cy > 0) {
        nx *= 1 - tumble * Math.pow(cy, 2.2);
      } else {
        nx *= 1 - 0.08 * Math.pow(-cy, 2.5);
      }

      // Subtle hood/deck crown curve across center
      const topArch = cy > 0 ? crown * Math.pow(cy, 2) * (1 - nx * nx * 0.8) : 0;

      // Crisp athletic side character line
      const sidePinch = (p.doorSculpt || 0) * Math.exp(-Math.pow(cy + 0.05, 2) * 12) * Math.abs(sx);

      const x = nx * (halfW - sidePinch);
      const y = midY + ny * halfH + topArch;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const rowLen = vSegs + 1;
  for (let i = 0; i < uSegs; i++) {
    for (let j = 0; j < vSegs; j++) {
      const a = i * rowLen + j;
      const b = (i + 1) * rowLen + j;
      const c = (i + 1) * rowLen + (j + 1);
      const d = i * rowLen + (j + 1);
      // Outward-facing winding order
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Samples the EXACT 3D point on a lofted car body built by createLoftedCarBodyGeometry
 * so headlights, taillights, and side mirrors sit 100% flush with ZERO floating gaps!
 * phi: 0 = bottom, PI/2 = right (+X), PI = top, 3*PI/2 = left (-X).
 */
function sampleLoftedBodyPoint(length, profileFn, u, phi, inset = 0) {
  const z = -length * 0.5 + u * length;
  const p = profileFn(u);

  let wScale = 1.0;
  let hScale = 1.0;
  if (u <= 0 || u >= 1) {
    wScale = 0.01;
    hScale = 0.01;
  } else if (u < 0.032) {
    const t = u / 0.032;
    wScale = 0.78 + 0.22 * Math.sin(t * Math.PI * 0.5);
    hScale = 0.76 + 0.24 * Math.sin(t * Math.PI * 0.5);
  } else if (u > 0.968) {
    const t = (1 - u) / 0.032;
    wScale = 0.80 + 0.20 * Math.sin(t * Math.PI * 0.5);
    hScale = 0.78 + 0.22 * Math.sin(t * Math.PI * 0.5);
  }

  const midY = (p.bottomY + p.topY) * 0.5;
  const halfH = (p.topY - p.bottomY) * 0.5 * hScale;
  const halfW = p.halfW * wScale;
  const crown = (p.crown || 0.04) * hScale;
  const tumble = p.tumble || 0.11;

  const sx = Math.sin(phi);
  const cy = -Math.cos(phi);
  let nx = Math.sign(sx) * Math.pow(Math.abs(sx), 0.36);
  let ny = Math.sign(cy) * Math.pow(Math.abs(cy), 0.42);
  if (cy > 0) {
    nx *= 1 - tumble * Math.pow(cy, 2.2);
  } else {
    nx *= 1 - 0.08 * Math.pow(-cy, 2.5);
  }
  const topArch = cy > 0 ? crown * Math.pow(cy, 2) * (1 - nx * nx * 0.8) : 0;
  const sidePinch = (p.doorSculpt || 0) * Math.exp(-Math.pow(cy + 0.05, 2) * 12) * Math.abs(sx);

  const x = nx * (halfW - sidePinch - inset);
  const y = midY + ny * Math.max(0.02, halfH - inset * 0.5) + topArch;
  return new THREE.Vector3(x, y, z);
}

/**
 * Curved wrap-around Glass Canopy + matching Curved Painted Roof Shell.
 * Returns { glassGeo, roofGeo } with perfectly matched curvature and zero blocky edges.
 */
function createCurvedCanopyGeometries({
  zStart = -1.02,
  zEnd = 1.62,
  uSegs = 28,
  vSegs = 24,
  baseYFn,
  peakYFn,
  halfWFn,
  roofUStart = 0.28,
  roofUEnd = 0.72
}) {
  const buildSurface = (uMin, uMax, vMin, vMax, yLift = 0, wScale = 1.0, segU = uSegs, segV = vSegs) => {
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i <= segU; i++) {
      const tu = i / segU;
      const u = THREE.MathUtils.lerp(uMin, uMax, tu);
      const z = THREE.MathUtils.lerp(zStart, zEnd, u);

      // Taper smoothly at windshield base and fastback rear window base
      const endEase = Math.sin(u * Math.PI);
      const baseY = baseYFn(u);
      const peakY = peakYFn(u);
      const halfW = halfWFn(u) * wScale;

      for (let j = 0; j <= segV; j++) {
        const tv = j / segV;
        // Angle across canopy arch: v=0 (right beltline) -> 0.5 (roof center) -> 1.0 (left beltline)
        const v = THREE.MathUtils.lerp(vMin, vMax, tv);
        const angle = v * Math.PI; // 0 = right, pi/2 = top, pi = left

        const cx = Math.cos(angle); // +1 right -> -1 left
        const sy = Math.sin(angle); // 0 beltline -> +1 roof peak

        // Taut modern automotive canopy: crisp softly-beveled roof corners + sleek inward glass tumblehome
        const nx = Math.sign(cx) * Math.pow(Math.abs(cx), 0.44);
        const ny = Math.pow(sy, 0.36);

        const x = nx * halfW * (1 - 0.14 * ny);
        const y = baseY + ny * (peakY - baseY) + yLift * (0.4 + 0.6 * sy) * Math.max(0.25, endEase);

        positions.push(x, y, z);
        uvs.push(tu, tv);
      }
    }

    const rowLen = segV + 1;
    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * rowLen + j;
        const b = (i + 1) * rowLen + j;
        const c = (i + 1) * rowLen + (j + 1);
        const d = i * rowLen + (j + 1);
        // Outward-facing normals (T_v goes right->top->left, T_u goes -Z->+Z => T_v x T_u points outward!)
        indices.push(a, d, b);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  };

  const glassGeo = buildSurface(0.0, 1.0, 0.0, 1.0, 0, 1.0, uSegs, vSegs);
  const roofGeo = buildSurface(roofUStart, roofUEnd, 0.22, 0.78, 0.018, 0.99, 16, 16);
  return { glassGeo, roofGeo };
}

/**
 * Zero-dependency BufferGeometry merger (works on localhost, root static publish, and dist/!).
 * Combines an array of geometries (each already transformed in local space) into ONE draw call!
 */
export function mergeGeosSimple(geos) {
  if (!geos || geos.length === 0) return null;
  if (geos.length === 1) return geos[0];

  const normalized = [];
  let totalVerts = 0;
  let hasUv = false;

  for (const raw of geos) {
    const g = raw.index ? raw.toNonIndexed() : raw;
    if (!g.attributes.position) continue;
    if (!g.attributes.normal) g.computeVertexNormals();
    if (g.attributes.uv) hasUv = true;
    normalized.push(g);
    totalVerts += g.attributes.position.count;
  }
  if (totalVerts === 0) return null;

  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = hasUv ? new Float32Array(totalVerts * 2) : null;

  let offset = 0;
  for (const g of normalized) {
    const pAttr = g.attributes.position;
    const nAttr = g.attributes.normal;
    const uAttr = g.attributes.uv;
    const count = pAttr.count;
    for (let i = 0; i < count; i++) {
      const i3 = (offset + i) * 3;
      pos[i3] = pAttr.getX(i);
      pos[i3 + 1] = pAttr.getY(i);
      pos[i3 + 2] = pAttr.getZ(i);
      norm[i3] = nAttr.getX(i);
      norm[i3 + 1] = nAttr.getY(i);
      norm[i3 + 2] = nAttr.getZ(i);
      if (uv) {
        const i2 = (offset + i) * 2;
        if (uAttr) {
          uv[i2] = uAttr.getX(i);
          uv[i2 + 1] = uAttr.getY(i);
        }
      }
    }
    offset += count;
    if (g !== geos[normalized.indexOf(g)]) g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  if (uv) merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return merged;
}

/**
 * Collapses all static descendant Meshes of a Group into ONE merged Mesh per shared Material,
 * slashing 50-80 draw calls per vehicle down to ~7-10 with ZERO visual difference!
 */
export function mergeGroupMeshesByMaterial(root, skipSet = new Set(), castShadow = false, receiveShadow = false) {
  root.updateMatrixWorld(true);
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  const toRemove = [];

  const isSkipped = (obj) => {
    let cur = obj;
    while (cur && cur !== root) {
      if (skipSet.has(cur)) return true;
      cur = cur.parent;
    }
    return false;
  };

  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh) return;
    if (isSkipped(obj)) return;
    const mat = obj.material;
    if (!mat || Array.isArray(mat)) return;

    const g = obj.geometry.clone();
    const relMat = new THREE.Matrix4().multiplyMatrices(rootInv, obj.matrixWorld);
    g.applyMatrix4(relMat);

    let bucket = buckets.get(mat);
    if (!bucket) {
      bucket = { geos: [], cast: false, recv: false };
      buckets.set(mat, bucket);
    }
    bucket.geos.push(g);
    if (obj.castShadow) bucket.cast = true;
    if (obj.receiveShadow) bucket.recv = true;
    toRemove.push(obj);
  });

  for (const obj of toRemove) {
    if (obj.parent) obj.parent.remove(obj);
  }

  for (const [mat, bucket] of buckets.entries()) {
    const mergedGeo = mergeGeosSimple(bucket.geos);
    for (const g of bucket.geos) g.dispose();
    if (!mergedGeo) continue;
    const mesh = new THREE.Mesh(mergedGeo, mat);
    mesh.castShadow = castShadow && bucket.cast;
    mesh.receiveShadow = receiveShadow && bucket.recv;
    root.add(mesh);
  }
}

const _wheelGeoCache = new Map();

/**
 * Curved performance tire & alloy wheel (cached merged geometries: 4 draw calls per wheel instead of 10!)
 */
function createRealisticWheel(radius = 0.36, width = 0.29, isLeft = true, rimMatOverride = null, caliperMatOverride = null, lite = false) {
  const s = getSharedAssets();
  const rimMat = rimMatOverride || s.rimMat;
  const caliperMat = caliperMatOverride || s.caliperMat;
  const wheel = new THREE.Group();

  const cacheKey = `${radius.toFixed(3)}_${width.toFixed(3)}_${isLeft ? 'L' : 'R'}_${lite ? '1' : '0'}`;
  let cached = _wheelGeoCache.get(cacheKey);
  if (!cached) {
    const hw = width * 0.5;
    const rRim = radius * 0.66;
    const segs = lite ? 14 : 22;
    const tireProfile = [
      new THREE.Vector2(rRim, -hw * 0.84),
      new THREE.Vector2(radius * 0.84, -hw * 1.02),
      new THREE.Vector2(radius * 0.96, -hw * 0.96),
      new THREE.Vector2(radius, -hw * 0.74),
      new THREE.Vector2(radius * 1.01, 0),
      new THREE.Vector2(radius, hw * 0.74),
      new THREE.Vector2(radius * 0.96, hw * 0.96),
      new THREE.Vector2(radius * 0.84, hw * 1.02),
      new THREE.Vector2(rRim, hw * 0.84)
    ];
    const tireGeo = new THREE.LatheGeometry(tireProfile, segs);
    tireGeo.rotateZ(Math.PI / 2);

    // Merge outer rim lip + all 5 spokes + center hub into ONE alloy rim geometry!
    const rimParts = [];
    const rimOuter = new THREE.TorusGeometry(rRim, 0.022, lite ? 6 : 8, lite ? 14 : 20);
    rimOuter.rotateY(Math.PI / 2);
    rimOuter.translate(isLeft ? -hw * 0.78 : hw * 0.78, 0, 0);
    rimParts.push(rimOuter);

    const faceX = isLeft ? -hw * 0.72 : hw * 0.72;
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const spoke = new THREE.CylinderGeometry(0.018, 0.024, rRim * 1.88, 6);
      spoke.rotateX(angle);
      spoke.translate(faceX, 0, 0);
      rimParts.push(spoke);
    }
    const hub = new THREE.SphereGeometry(0.075, 8, 6);
    hub.scale(0.45, 1, 1);
    hub.translate(faceX, 0, 0);
    rimParts.push(hub);
    const rimGeo = mergeGeosSimple(rimParts);
    for (const g of rimParts) g.dispose();

    // Merge recessed dark barrel + brake rotor into ONE dark metallic geometry!
    const darkParts = [];
    const barrel = new THREE.CylinderGeometry(rRim * 0.96, rRim * 0.96, width * 0.86, lite ? 12 : 16);
    barrel.rotateZ(Math.PI / 2);
    darkParts.push(barrel);
    const rotor = new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, 0.04, lite ? 10 : 14);
    rotor.rotateZ(Math.PI / 2);
    rotor.translate(isLeft ? -0.02 : 0.02, 0, 0);
    darkParts.push(rotor);
    const darkGeo = mergeGeosSimple(darkParts);
    for (const g of darkParts) g.dispose();

    const caliperGeo = new THREE.TorusGeometry(radius * 0.42, 0.045, 6, 10, Math.PI * 0.42);
    caliperGeo.rotateY(Math.PI / 2);
    caliperGeo.rotateX(0.5);
    caliperGeo.translate(isLeft ? -0.04 : 0.04, 0, 0);

    cached = { tireGeo, rimGeo, darkGeo, caliperGeo };
    _wheelGeoCache.set(cacheKey, cached);
  }

  const tire = new THREE.Mesh(cached.tireGeo, s.tireMat);
  tire.castShadow = !lite;
  wheel.add(tire);
  wheel.add(new THREE.Mesh(cached.rimGeo, rimMat));
  wheel.add(new THREE.Mesh(cached.darkGeo, s.darkMetalMat));
  wheel.add(new THREE.Mesh(cached.caliperGeo, caliperMat));

  return wheel;
}

/**
 * Curved Aerodynamic Teardrop Side Mirror with flush door-mounted plinth & embedded stalk (ZERO floating!)
 */
function createCurvedSideMirror(side, paintMat, lite = false) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  // Flush door mounting plinth embedded firmly into the upper door shoulder
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.16), s.carbonMat);
  basePlinth.position.set(-side * 0.03, -0.02, 0.0);
  group.add(basePlinth);

  // Sturdy angled aero stalk extending cleanly from inside the door shoulder out to the mirror housing
  const stalkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-side * 0.08, -0.03, 0.0),
    new THREE.Vector3(side * 0.03, 0.01, 0.01),
    new THREE.Vector3(side * 0.13, 0.055, 0.02)
  ]);
  const stalk = new THREE.Mesh(new THREE.TubeGeometry(stalkCurve, lite ? 5 : 8, 0.024, lite ? 5 : 8, false), s.carbonMat);
  group.add(stalk);

  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.105, lite ? 8 : 14, lite ? 6 : 10), paintMat);
  cap.scale.set(1.25, 0.65, 0.92);
  cap.position.set(side * 0.15, 0.06, 0.02);
  group.add(cap);

  if (!s.mirrorGlassMat) {
    s.mirrorGlassMat = new THREE.MeshStandardMaterial({ color: 0xd0e2f7, metalness: 1.0, roughness: 0.05 });
  }
  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.066, lite ? 8 : 12),
    s.mirrorGlassMat
  );
  glass.scale.set(1.32, 0.70, 1);
  glass.position.set(side * 0.15, 0.06, 0.112);
  group.add(glass);

  return group;
}

/**
 * Curved Sculpted Fender Wheel Arch Lip
 */
function createWheelArchLip(radius, tube, mat, lite = false) {
  const arch = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, lite ? 5 : 8, lite ? 12 : 18, Math.PI), mat);
  arch.rotation.y = Math.PI / 2;
  return arch;
}

/**
 * Detailed 3-Spoke Sport Steering Wheel with red 12-o'clock top stripe marker
 * (kept unmerged so it visibly spins in sync with the driver's hands on every turn!)
 */
function createSteeringWheelGroup(s, radius = 0.145) {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.024, 8, 18), s.darkMetalMat);
  g.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 0.032, 10), s.carbonMat);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);

  // 3 spokes (9 o'clock, 3 o'clock, 6 o'clock)
  const spokeH = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.88, 0.022, 0.018), s.steelMat);
  g.add(spokeH);
  const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.024, radius * 0.94, 0.018), s.steelMat);
  spokeB.position.y = -radius * 0.47;
  g.add(spokeB);

  // Bright red 12-o'clock top-center stripe so wheel rotation is super clear on turns!
  const topMark = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.036, 0.036), s.caliperMat);
  topMark.position.y = radius;
  g.add(topMark);

  return g;
}

/**
 * Hyper-Realistic Player Getaway Car (customizable paint, rims, body silhouette, spoiler, nitro flames & optional custom license plate!)
 * Pass { lite: true } for civilian traffic and { lite: true, staticParked: true } for parked lot cars (10x fewer draw calls & tris!).
 */
export function createPlayerCar(carSpec = null, plateText = null, opts = {}) {
  const lite = !!opts.lite;
  const staticParked = !!opts.staticParked;
  const s = getSharedAssets();
  const root = new THREE.Group();

  const paintHex = carSpec ? carSpec.paintHex : 0xc20f28;
  const rimHex = carSpec ? carSpec.rimHex : 0xdce4f0;
  const caliperHex = carSpec ? carSpec.caliperHex : 0xd91c2b;
  const flameHex = carSpec ? carSpec.flameHex : 0x00d9ff;
  const spoilerStyle = carSpec ? carSpec.spoilerStyle : 'gt';
  const bodyStyle = carSpec ? carSpec.bodyStyle : 'coupe';
  const finish = carSpec ? carSpec.finish || 'metallic' : 'metallic';
  const stripeHex = carSpec ? carSpec.stripeHex || null : null;
  const carbonRoof = carSpec ? !!carSpec.carbonRoof : false;
  const underglowHex = carSpec ? carSpec.underglowHex || null : null;

  let roughness = 0.14;
  let metalness = 0.82;
  let clearcoat = 1.0;
  let clearcoatRoughness = 0.04;
  if (finish === 'matte') {
    roughness = 0.62;
    metalness = 0.25;
    clearcoat = 0.08;
    clearcoatRoughness = 0.55;
  } else if (finish === 'chrome') {
    roughness = 0.06;
    metalness = 0.98;
    clearcoat = 1.0;
    clearcoatRoughness = 0.02;
  } else if (finish === 'pearl') {
    roughness = 0.16;
    metalness = 0.38;
    clearcoat = 1.0;
    clearcoatRoughness = 0.03;
  }

  const paintMat = lite
    ? new THREE.MeshStandardMaterial({
      color: paintHex,
      roughness: Math.max(0.14, roughness),
      metalness
    })
    : new THREE.MeshPhysicalMaterial({
      color: paintHex,
      roughness,
      metalness,
      clearcoat,
      clearcoatRoughness,
      reflectivity: 1.0
    });
  const customRimMat = staticParked
    ? s.rimMat
    : new THREE.MeshStandardMaterial({ color: rimHex, roughness: 0.16, metalness: 0.92 });
  const customCaliperMat = staticParked
    ? s.darkMetalMat
    : new THREE.MeshStandardMaterial({ color: caliperHex, roughness: 0.28, metalness: 0.42 });

  const contactShadow = createContactShadow(2.85, 5.25, 0.88);
  root.add(contactShadow);

  // Optional neon underglow wash underneath higher-tier street & hypercars!
  if (underglowHex !== null) {
    const glowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 5.4),
      new THREE.MeshBasicMaterial({
        map: s.whiteGlowTex,
        color: underglowHex,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    glowMesh.rotation.x = -Math.PI / 2;
    glowMesh.position.y = 0.032;
    root.add(glowMesh);
  }

  // --- 1. PARAMETRIC SCULPTED SPORTS CAR BODY (6 distinct silhouettes!) ---
  const extraWidth = bodyStyle === 'muscle' ? 0.06 : bodyStyle === 'prototype' ? 0.07 : bodyStyle === 'hyper' ? 0.04 : 0;
  const roofDrop = bodyStyle === 'prototype' ? -0.10 : bodyStyle === 'hyper' || bodyStyle === 'roadster' ? -0.06 : bodyStyle === 'muscle' ? 0.04 : 0;
  const carLength = bodyStyle === 'prototype' ? 4.76 : bodyStyle === 'hyper' || bodyStyle === 'gt' ? 4.64 : 4.56;
  const halfL = carLength * 0.5;
  const zDelta = halfL - 2.28;
  const axleZ = carLength * 0.29;
  const frontWheelX = 1.01 + extraWidth;
  const rearWheelX = 1.04 + extraWidth * 1.55;

  const playerProfileFn = (u) => {
    const noseTaper = smoothstep(0.0, bodyStyle === 'prototype' ? 0.14 : 0.11, u);
    const tailTaper = 1.0 - 0.08 * smoothstep(0.88, 1.0, u);
    const frontHaunch = (0.055 + extraWidth * 0.55) * gaussian(u, 0.21, 0.08);
    const rearHaunch = (0.085 + extraWidth * 1.1) * gaussian(u, 0.79, 0.10);
    const waistPinch = (bodyStyle === 'prototype' ? -0.065 : -0.035) * gaussian(u, 0.50, 0.12);
    const halfW = (0.85 + extraWidth * 0.45 + 0.14 * noseTaper + frontHaunch + rearHaunch + waistPinch) * tailTaper;

    const bottomY = 0.22 + 0.05 * smoothstep(0.84, 1.0, u);
    const hoodRise = (bodyStyle === 'prototype' ? 0.28 : bodyStyle === 'hyper' ? 0.32 : 0.38) * smoothstep(0.0, 0.24, u);
    const frontFenderArch = (bodyStyle === 'prototype' ? 0.06 : 0.035) * gaussian(u, 0.21, 0.08);
    const rearDeck = 0.075 * smoothstep(0.56, 0.86, u) - 0.04 * smoothstep(0.92, 1.0, u);
    const topY = (bodyStyle === 'prototype' ? 0.40 : bodyStyle === 'hyper' ? 0.44 : 0.48) + hoodRise + frontFenderArch + rearDeck;

    return {
      bottomY,
      topY,
      halfW,
      crown: 0.035,
      tumble: 0.12,
      doorSculpt: (bodyStyle === 'prototype' ? 0.055 : 0.035) * gaussian(u, 0.50, 0.14)
    };
  };

  const bodyGeo = createLoftedCarBodyGeometry({
    length: carLength,
    uSegs: lite ? 18 : 34,
    vSegs: lite ? 14 : 24,
    profileFn: playerProfileFn
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.castShadow = !lite;
  bodyMesh.receiveShadow = !lite;
  root.add(bodyMesh);

  // Smooth curved wheel-arch flares dynamically matched to each body style's exact track width & wheelbase!
  for (const [fx, fz] of [
    [-(frontWheelX + 0.02), -axleZ],
    [frontWheelX + 0.02, -axleZ],
    [-(rearWheelX + 0.02), axleZ],
    [rearWheelX + 0.02, axleZ]
  ]) {
    const lip = createWheelArchLip(0.41, 0.045, paintMat, lite);
    lip.position.set(fx, 0.38, fz);
    root.add(lip);
  }

  // Curved front carbon aerodynamic splitter lip (fitted dynamically to exact nose length!)
  const splitterCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-(0.92 + extraWidth), 0.02, 0.35),
    new THREE.Vector3(-(0.66 + extraWidth * 0.5), 0.01, 0.04),
    new THREE.Vector3(0, 0.0, -0.07),
    new THREE.Vector3(0.66 + extraWidth * 0.5, 0.01, 0.04),
    new THREE.Vector3(0.92 + extraWidth, 0.02, 0.35)
  ]);
  const splitterMesh = new THREE.Mesh(new THREE.TubeGeometry(splitterCurve, lite ? 10 : 20, 0.055, lite ? 5 : 8, false), s.carbonMat);
  splitterMesh.scale.set(1, 0.52, 1);
  splitterMesh.position.set(0, 0.22, -(halfL - 0.04));
  root.add(splitterMesh);

  // Curved aggressive front air intake mouth
  const grilleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 0.36, -(halfL - 0.10)),
    new THREE.Vector3(0, 0.36, -halfL),
    new THREE.Vector3(0.62, 0.36, -(halfL - 0.10))
  ]);
  const grilleMesh = new THREE.Mesh(new THREE.TubeGeometry(grilleCurve, lite ? 8 : 14, 0.085, lite ? 5 : 8, false), s.darkMetalMat);
  root.add(grilleMesh);

  // Curved rear diffuser & clearly visible license plate mounted cleanly proud of every bumper!
  const diffCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-(0.84 + extraWidth), 0.30, halfL - 0.13),
    new THREE.Vector3(0, 0.30, halfL - 0.01),
    new THREE.Vector3(0.84 + extraWidth, 0.30, halfL - 0.13)
  ]);
  const diffMesh = new THREE.Mesh(new THREE.TubeGeometry(diffCurve, lite ? 8 : 14, 0.09, lite ? 5 : 8, false), s.carbonMat);
  root.add(diffMesh);

  const plateFrame = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.25, 0.04), s.darkMetalMat);
  plateFrame.position.set(0, 0.53, halfL + 0.015);
  root.add(plateFrame);

  const plateTex = plateText ? createLicensePlateTexture(plateText) : s.plateTex;
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.45, 0.21),
    new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.35, emissive: 0x262c38 })
  );
  plate.position.set(0, 0.53, halfL + 0.038);
  root.add(plate);

  // --- 2. SPOILER STYLE (None, Ducktail Lip, GT Wing, Tall Track Wing, or Dual-Element Twin Hypercar Wing!) ---
  if (spoilerStyle === 'lip') {
    const lipCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.84, 0, 0.06),
      new THREE.Vector3(0, 0.04, -0.02),
      new THREE.Vector3(0.84, 0, 0.06)
    ]);
    const lipMesh = new THREE.Mesh(new THREE.TubeGeometry(lipCurve, 18, 0.055, 8, false), s.carbonMat);
    lipMesh.position.set(0, 0.90, 2.04 + zDelta);
    root.add(lipMesh);
  } else if (spoilerStyle !== 'none') {
    const wingY = spoilerStyle === 'tall' || spoilerStyle === 'twin' ? 1.24 : 1.11;
    const wingSpan = (spoilerStyle === 'tall' || spoilerStyle === 'twin' ? 1.08 : 0.96) + extraWidth;
    const wingCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-wingSpan, -0.05, 0.04),
      new THREE.Vector3(-wingSpan * 0.54, 0.0, 0.01),
      new THREE.Vector3(0, 0.02, -0.02),
      new THREE.Vector3(wingSpan * 0.54, 0.0, 0.01),
      new THREE.Vector3(wingSpan, -0.05, 0.04)
    ]);
    const wingGeo = new THREE.TubeGeometry(wingCurve, 22, 0.075, 8, false);
    wingGeo.scale(1, 0.30, 1.95);
    const wingMesh = new THREE.Mesh(wingGeo, s.carbonMat);
    wingMesh.position.set(0, wingY, 2.00 + zDelta);
    wingMesh.castShadow = true;
    root.add(wingMesh);

    if (spoilerStyle === 'twin') {
      const upperBlade = wingMesh.clone();
      upperBlade.scale.set(0.92, 0.85, 0.72);
      upperBlade.position.set(0, wingY + 0.14, 2.06 + zDelta);
      root.add(upperBlade);
    }

    for (const sx of [-0.52, 0.52]) {
      const pylonCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx, 0.85, 1.88 + zDelta),
        new THREE.Vector3(sx, (0.85 + wingY) * 0.5, 1.94 + zDelta),
        new THREE.Vector3(sx, wingY - 0.01, 2.00 + zDelta)
      ]);
      const pylon = new THREE.Mesh(new THREE.TubeGeometry(pylonCurve, 10, 0.028, 8, false), s.darkMetalMat);
      root.add(pylon);
    }
  }

  // Optional twin hood/deck racing stripes!
  if (stripeHex !== null) {
    const stripeMat = new THREE.MeshStandardMaterial({ color: stripeHex, roughness: 0.25, metalness: 0.35 });
    for (const sx of [-0.19, 0.19]) {
      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 1.45), stripeMat);
      hoodStripe.position.set(sx, bodyStyle === 'prototype' ? 0.78 : 0.85, -1.35);
      hoodStripe.rotation.x = 0.14;
      root.add(hoodStripe);
    }
  }

  // Le Mans Prototype dorsal aero shark-fin down the rear spine!
  if (bodyStyle === 'prototype') {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.30, 1.25), s.carbonMat);
    fin.position.set(0, 1.06, 1.22);
    fin.rotation.x = -0.16;
    root.add(fin);
  }

  // Curved teardrop side mirrors anchored directly onto the exact lofted door shoulder surface!
  for (const side of [-1, 1]) {
    const mirror = createCurvedSideMirror(side, paintMat, lite);
    const phi = side > 0 ? Math.PI * 0.68 : Math.PI * 1.32;
    const anchor = sampleLoftedBodyPoint(carLength, playerProfileFn, 0.39, phi, 0.03);
    mirror.position.copy(anchor);
    root.add(mirror);
  }

  // --- 3. CURVED WRAP-AROUND GLASS CANOPY, CABIN INTERIOR & DRIVER SEAT ---
  const exteriorCabinGroup = new THREE.Group();
  const { glassGeo, roofGeo } = createCurvedCanopyGeometries({
    zStart: -1.04,
    zEnd: 1.66,
    uSegs: lite ? 14 : 24,
    vSegs: lite ? 12 : 20,
    baseYFn: (u) => 0.84 + 0.05 * smoothstep(0.5, 1.0, u),
    peakYFn: (u) => {
      const rise = smoothstep(0.0, 0.34, u);
      const fall = 1.0 - smoothstep(0.58, 1.0, u);
      return 0.84 + (0.53 + roofDrop) * rise * fall + 0.05 * Math.sin(u * Math.PI);
    },
    halfWFn: (u) => 0.78 * Math.pow(Math.sin(u * Math.PI), 0.35) + 0.06,
    roofUStart: 0.27,
    roofUEnd: 0.68
  });

  // Sleek dark interior cabin deck, dashboard cowl, steering wheel & twin sporty bucket seats (visible through transparent glass!)
  const cabinTray = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.05, 1.24), s.cabinInteriorMat);
  cabinTray.position.set(0, 0.865, 0.12);
  exteriorCabinGroup.add(cabinTray);

  const dashCowl = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.13, 0.28), s.cabinInteriorMat);
  dashCowl.position.set(0, 0.90, -0.44);
  exteriorCabinGroup.add(dashCowl);

  const steerWheel = createSteeringWheelGroup(s, 0.145);
  steerWheel.position.set(-0.34, 1.03 + roofDrop * 0.35, -0.21);
  steerWheel.rotation.order = 'XYZ';
  steerWheel.rotation.x = 0.24;
  root.add(steerWheel);

  // Steering column shaft connecting wheel cleanly into dashboard cowl
  const steerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.26, 8), s.darkMetalMat);
  steerCol.rotation.x = Math.PI * 0.5 + 0.24;
  steerCol.position.set(-0.34, 0.99 + roofDrop * 0.35, -0.33);
  exteriorCabinGroup.add(steerCol);

  for (const sx of [-0.34, 0.34]) {
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.09), s.seatLeatherMat);
    seatBack.position.set(sx, 0.98 + roofDrop * 0.25, 0.44);
    seatBack.rotation.x = -0.18;
    exteriorCabinGroup.add(seatBack);
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, 0.08), s.seatLeatherMat);
    headrest.position.set(sx, 1.15 + roofDrop * 0.35, 0.47);
    exteriorCabinGroup.add(headrest);
  }

  const cabinGlass = new THREE.Mesh(glassGeo, s.glassMat);
  cabinGlass.castShadow = false;
  cabinGlass.renderOrder = 2;
  exteriorCabinGroup.add(cabinGlass);

  const roofShell = new THREE.Mesh(roofGeo, carbonRoof ? s.carbonMat : paintMat);
  roofShell.castShadow = !lite;
  exteriorCabinGroup.add(roofShell);
  root.add(exteriorCabinGroup);

  // Driver Seat Mount (never merged -> holds YOUR player character or a live civilian driver inside the cabin!)
  const driverMount = new THREE.Group();
  driverMount.position.set(-0.34, 0.24 + roofDrop * 0.45, 0.18);
  driverMount.scale.setScalar(0.70);
  root.add(driverMount);

  let driverUnit = null;
  if (opts.driverKind) {
    driverUnit = createSeatedDriverUnit(opts.driverKind, opts.driverVariant || 0);
    driverMount.add(driverUnit);
  }

  // --- 4. FLUSH SURFACE-HUGGING LED HEADLIGHTS & TAILLIGHT SIGNATURE (ZERO FLOATING!) ---
  if (!s.carHeadlightMat) {
    s.carHeadlightMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff4dc,
      emissiveIntensity: 5.5
    });
  }
  const headlightMat = s.carHeadlightMat;
  for (const side of [-1, 1]) {
    const pInner = sampleLoftedBodyPoint(carLength, playerProfileFn, 0.032, side > 0 ? Math.PI * 0.84 : Math.PI * 1.16, 0.015);
    const pMid = sampleLoftedBodyPoint(carLength, playerProfileFn, 0.055, side > 0 ? Math.PI * 0.72 : Math.PI * 1.28, 0.012);
    const pOuter = sampleLoftedBodyPoint(carLength, playerProfileFn, 0.105, side > 0 ? Math.PI * 0.64 : Math.PI * 1.36, 0.012);
    const hlCurve = new THREE.CatmullRomCurve3([pInner, pMid, pOuter]);

    // Dark recessed headlight housing bezel directly embedded into the fender nose
    const bezelMesh = new THREE.Mesh(new THREE.TubeGeometry(hlCurve, lite ? 6 : 12, 0.058, lite ? 5 : 8, false), s.darkMetalMat);
    bezelMesh.position.y -= 0.012;
    bezelMesh.position.z += 0.018;
    root.add(bezelMesh);

    const hlMesh = new THREE.Mesh(new THREE.TubeGeometry(hlCurve, lite ? 6 : 12, 0.038, lite ? 5 : 8, false), headlightMat);
    root.add(hlMesh);
  }

  if (!s.staticTailMat) {
    s.staticTailMat = new THREE.MeshStandardMaterial({
      color: 0xff1932,
      emissive: 0xff162e,
      emissiveIntensity: 3.6
    });
  }
  const tailMat = staticParked
    ? s.staticTailMat
    : new THREE.MeshStandardMaterial({
      color: 0xff1932,
      emissive: 0xff162e,
      emissiveIntensity: 4.0
    });
  // Sleek curved continuous rear LED light blade wrapping cleanly across every car's tail!
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-(0.86 + extraWidth), 0.72, halfL - 0.22),
    new THREE.Vector3(-(0.56 + extraWidth * 0.6), 0.75, halfL - 0.04),
    new THREE.Vector3(0, 0.76, halfL + 0.01),
    new THREE.Vector3(0.56 + extraWidth * 0.6, 0.75, halfL - 0.04),
    new THREE.Vector3(0.86 + extraWidth, 0.72, halfL - 0.22)
  ]);
  const tailBlade = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, lite ? 10 : 20, 0.036, lite ? 5 : 8, false), tailMat);
  root.add(tailBlade);

  // Quad Chrome Exhaust Tips & Custom-Colored Nitro Afterburner Flames
  const nitroFlames = [];
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: flameHex,
    transparent: true,
    opacity: 0.86,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const flameInnerMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  for (const ex of [-0.58, -0.42, 0.42, 0.58]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.22, lite ? 8 : 14), staticParked ? s.darkMetalMat : s.chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.30, halfL);
    root.add(pipe);
  }

  if (!staticParked) {
    for (const ex of [-0.50, 0.50]) {
      const flameGroup = new THREE.Group();
      flameGroup.position.set(ex, 0.30, halfL + 0.10);

      const outer = new THREE.Mesh(new THREE.ConeGeometry(0.15, 1.55, 10), flameOuterMat);
      outer.rotation.x = Math.PI / 2;
      outer.position.z = 0.75;
      flameGroup.add(outer);

      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.95, 8), flameInnerMat);
      inner.rotation.x = Math.PI / 2;
      inner.position.z = 0.45;
      flameGroup.add(inner);

      flameGroup.visible = false;
      root.add(flameGroup);
      nitroFlames.push(flameGroup);
    }
  }

  // Curved Performance Wheels (dynamically aligned to exact front & rear track width on ALL 100 cars!)
  const wheels = [];
  for (const [wx, wy, wz, isLeft] of [
    [-frontWheelX, 0.36, -axleZ, true],
    [frontWheelX, 0.36, -axleZ, false],
    [-rearWheelX, 0.36, axleZ, true],
    [rearWheelX, 0.36, axleZ, false]
  ]) {
    const w = createRealisticWheel(0.36, 0.29, isLeft, customRimMat, customCaliperMat, lite);
    w.position.set(wx, wy, wz);
    root.add(w);
    wheels.push(w);
  }

  // --- HYPER-REALISTIC TEMPORARY CHRISTMAS EVENT CAR TRIM ("Santa's Sleigh GT" — 5,000 Coins!) ---
  if (carSpec && carSpec.id === 'santa_sleigh_gt') {
    if (!s.pineBoughMat) {
      s.pineBoughMat = new THREE.MeshStandardMaterial({
        map: createHyperPineBoughTexture(),
        alphaTest: 0.34,
        roughness: 0.78,
        metalness: 0.04,
        side: THREE.DoubleSide
      });
    }
    const goldSleighMat = new THREE.MeshStandardMaterial({
      color: 0xf6c442,
      roughness: 0.12,
      metalness: 0.96,
      emissive: 0x3b2600,
      emissiveIntensity: 0.25
    });
    const pineCoreMat = new THREE.MeshStandardMaterial({ color: 0x0a3b1b, roughness: 0.88 });
    const velvetRedMat = new THREE.MeshStandardMaterial({ color: 0xb80e24, roughness: 0.56, metalness: 0.08 });
    const baubleRedMat = new THREE.MeshStandardMaterial({ color: 0xd60e28, roughness: 0.09, metalness: 0.88 });
    const baubleSilverMat = new THREE.MeshStandardMaterial({ color: 0xeaf0fa, roughness: 0.08, metalness: 0.94 });
    const giftGreenMat = new THREE.MeshStandardMaterial({ color: 0x0f6a30, roughness: 0.38, metalness: 0.18 });
    const giftWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f9fc, roughness: 0.26, metalness: 0.12 });
    const starGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfff3a8,
      emissive: 0xffd23c,
      emissiveIntensity: 4.0,
      roughness: 0.16,
      metalness: 0.85
    });
    const bulbColors = [0xff2442, 0x24ff66, 0xffd23c, 0x3ad8ff];
    const bulbMats = bulbColors.map((hex) => new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 3.4,
      roughness: 0.16
    }));

    const carBoughGeo = new THREE.PlaneGeometry(1.0, 1.0, 2, 2);
    carBoughGeo.translate(0, 0.48, 0);

    // 1. Twin curved 24K gold Santa sleigh runner rails with upturned front scroll curls & chrome struts!
    for (const side of [-1, 1]) {
      const rx = side * (1.03 + extraWidth);
      const runnerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rx, 0.54, -halfL - 0.20),
        new THREE.Vector3(rx, 0.26, -halfL + 0.10),
        new THREE.Vector3(rx, 0.18, -0.85),
        new THREE.Vector3(rx, 0.18, 1.05),
        new THREE.Vector3(rx, 0.26, halfL - 0.12),
        new THREE.Vector3(rx, 0.44, halfL + 0.12)
      ]);
      const runner = new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 20, 0.036, 8, false), goldSleighMat);
      root.add(runner);
    }

    // 2. Hyper-Realistic Front Grille Pine-Needle Christmas Wreath with Curved Satin Bow & Glossy Baubles!
    const wreath = new THREE.Group();
    wreath.position.set(0, 0.56, -halfL - 0.03);
    wreath.add(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 6, 14), pineCoreMat));
    for (let sp = 0; sp < 8; sp++) {
      const a = (sp / 8) * Math.PI * 2;
      const sprig = new THREE.Mesh(carBoughGeo, s.pineBoughMat);
      sprig.position.set(Math.cos(a) * 0.13, Math.sin(a) * 0.13, -0.02 - (sp % 2) * 0.012);
      sprig.rotation.order = 'ZYX';
      sprig.rotation.z = a - Math.PI * 0.15;
      sprig.rotation.x = -0.25;
      sprig.scale.set(0.20, 0.22, 1.0);
      wreath.add(sprig);
    }
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 7, 7),
        k % 3 === 0 ? goldSleighMat : k % 3 === 1 ? baubleRedMat : baubleSilverMat
      );
      orb.position.set(Math.cos(a) * 0.165, Math.sin(a) * 0.165, -0.045);
      wreath.add(orb);
    }
    const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), velvetRedMat);
    bowCenter.position.set(0, -0.16, -0.05);
    wreath.add(bowCenter);
    for (const bs of [-1, 1]) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.015, 6, 10), velvetRedMat);
      loop.position.set(bs * 0.056, -0.15, -0.048);
      loop.rotation.z = bs * 0.30;
      wreath.add(loop);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.12, 0.014), velvetRedMat);
      tail.position.set(bs * 0.032, -0.23, -0.042);
      tail.rotation.z = -bs * 0.25;
      wreath.add(tail);
    }
    root.add(wreath);

    // 3. Hyper-Realistic Rear Engine-Deck Norway Spruce Mini Christmas Tree (layered pine-needle boughs!) & Luxury Satin Presents!
    const treeX = 0;
    const treeY = 0.88;
    const treeZ = 1.24;
    const carTiers = [
      { y: 0.12, n: 8, len: 0.34, w: 0.24, tilt: 1.12, rOrb: 0.28 },
      { y: 0.28, n: 7, len: 0.27, w: 0.20, tilt: 1.02, rOrb: 0.22 },
      { y: 0.44, n: 6, len: 0.20, w: 0.15, tilt: 0.86, rOrb: 0.15 },
      { y: 0.58, n: 5, len: 0.14, w: 0.11, tilt: 0.58, rOrb: 0.09 }
    ];
    for (let ti = 0; ti < carTiers.length; ti++) {
      const td = carTiers[ti];
      for (let k = 0; k < td.n; k++) {
        const a = (k / td.n) * Math.PI * 2 + ti * 0.45;
        const sprig = new THREE.Mesh(carBoughGeo, s.pineBoughMat);
        sprig.position.set(treeX, treeY + td.y, treeZ);
        sprig.rotation.order = 'YXZ';
        sprig.rotation.y = a;
        sprig.rotation.x = td.tilt;
        sprig.scale.set(td.w, td.len, 1.0);
        root.add(sprig);
        if (k % 2 === 0) {
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.026, 6, 6),
            (k + ti) % 2 === 0 ? baubleRedMat : goldSleighMat
          );
          orb.position.set(treeX + Math.sin(a) * td.rOrb, treeY + td.y - 0.02, treeZ + Math.cos(a) * td.rOrb);
          root.add(orb);
        }
      }
    }
    for (const r of [0, Math.PI / 4]) {
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 0), starGlowMat);
      star.position.set(treeX, treeY + 0.78, treeZ);
      star.rotation.y = r;
      star.scale.set(1.0, 1.25, 0.45);
      root.add(star);
    }

    // Two luxury wrapped gift boxes with sculpted ribbon bows flanking the mini tree on the rear deck
    for (const [gx, gz, gw, gh, gd, bMat, rMat] of [
      [-0.44, 1.32, 0.28, 0.24, 0.26, giftGreenMat, goldSleighMat],
      [0.44, 1.30, 0.26, 0.22, 0.28, velvetRedMat, giftWhiteMat]
    ]) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, gd), bMat);
      box.position.set(gx, 0.88 + gh * 0.5, gz);
      root.add(box);
      const rib1 = new THREE.Mesh(new THREE.BoxGeometry(gw + 0.02, gh + 0.02, 0.042), rMat);
      rib1.position.set(gx, 0.88 + gh * 0.5, gz);
      root.add(rib1);
      const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.042, gh + 0.02, gd + 0.02), rMat);
      rib2.position.set(gx, 0.88 + gh * 0.5, gz);
      root.add(rib2);
      for (const bs of [-1, 1]) {
        const bow = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.012, 6, 10), rMat);
        bow.position.set(gx + bs * 0.042, 0.88 + gh + 0.026, gz);
        bow.rotation.z = bs * 0.42;
        root.add(bow);
      }
    }

    // 4. Glowing multicolor Christmas fairy light bulbs outlining the roof rails & rear wing!
    const bulbGeo = new THREE.SphereGeometry(0.030, 6, 6);
    for (let i = 0; i < 8; i++) {
      const bz = -0.58 + i * 0.22;
      for (const side of [-1, 1]) {
        const bulb = new THREE.Mesh(bulbGeo, bulbMats[(i + (side > 0 ? 2 : 0)) % bulbMats.length]);
        bulb.position.set(side * 0.66, 1.24 + roofDrop * 0.6, bz);
        root.add(bulb);
      }
    }
    for (let i = 0; i < 9; i++) {
      const bx = -0.84 + i * 0.21;
      const bulb = new THREE.Mesh(bulbGeo, bulbMats[i % bulbMats.length]);
      bulb.position.set(bx, 1.18, halfL - 0.14);
      root.add(bulb);
    }
  }

  // --- THANKSGIVING EVENT CAR TRIM ("Autumn Harvest GT" — 5,000 Coins!) ---
  if (carSpec && carSpec.id === 'autumn_harvest_gt') {
    const harvestGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf4a828,
      roughness: 0.16,
      metalness: 0.92,
      emissive: 0x3b1c00,
      emissiveIntensity: 0.24
    });
    const pumpkinMat = new THREE.MeshStandardMaterial({ color: 0xe86410, roughness: 0.44, metalness: 0.08 });
    const creamPumpkinMat = new THREE.MeshStandardMaterial({ color: 0xf2dfc0, roughness: 0.50, metalness: 0.06 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x3a4d1e, roughness: 0.85 });
    const mapleRedMat = new THREE.MeshStandardMaterial({ color: 0xc82616, roughness: 0.52 });
    const autumnBulbs = [0xff8c1a, 0xffd23c, 0xd9381e, 0xffb347].map((hex) => new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 3.2,
      roughness: 0.18
    }));

    // Twin sculpted bronze-gold harvest side accent rails
    for (const side of [-1, 1]) {
      const rx = side * (1.03 + extraWidth);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rx, 0.34, -halfL + 0.12),
        new THREE.Vector3(rx, 0.22, -0.7),
        new THREE.Vector3(rx, 0.22, 0.95),
        new THREE.Vector3(rx, 0.36, halfL - 0.10)
      ]);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.032, 8, false), harvestGoldMat));
    }

    // Rear engine-deck Harvest Pumpkins & Golden Wheat Sheaf
    const addMiniPumpkin = (px, py, pz, r, mat) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat);
      p.scale.set(1.12, 0.80, 1.12);
      p.position.set(px, py + r * 0.72, pz);
      root.add(p);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.024, r * 0.65, 6), stemMat);
      st.position.set(px, py + r * 1.55, pz);
      st.rotation.z = 0.22;
      root.add(st);
    };
    addMiniPumpkin(0, 0.88, 1.24, 0.22, pumpkinMat);
    addMiniPumpkin(-0.34, 0.88, 1.34, 0.15, creamPumpkinMat);
    addMiniPumpkin(0.35, 0.88, 1.32, 0.16, pumpkinMat);
    for (let k = 0; k < 6; k++) {
      const leaf = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), k % 2 === 0 ? mapleRedMat : harvestGoldMat);
      leaf.scale.set(1.2, 0.25, 1.2);
      leaf.position.set(-0.38 + k * 0.15, 0.91, 1.06 + (k % 2) * 0.12);
      root.add(leaf);
    }

    // Warm autumn amber/gold fairy lights along roof rails & rear wing
    const bulbGeo = new THREE.SphereGeometry(0.028, 6, 6);
    for (let i = 0; i < 8; i++) {
      const bz = -0.58 + i * 0.22;
      for (const side of [-1, 1]) {
        const bulb = new THREE.Mesh(bulbGeo, autumnBulbs[(i + (side > 0 ? 1 : 0)) % autumnBulbs.length]);
        bulb.position.set(side * 0.66, 1.24 + roofDrop * 0.6, bz);
        root.add(bulb);
      }
    }
    for (let i = 0; i < 9; i++) {
      const bulb = new THREE.Mesh(bulbGeo, autumnBulbs[i % autumnBulbs.length]);
      bulb.position.set(-0.84 + i * 0.21, 1.18, halfL - 0.14);
      root.add(bulb);
    }
  }

  // --- EASTER EVENT CAR TRIM ("Easter Bunny GT" — 5,000 Coins!) ---
  if (carSpec && carSpec.id === 'easter_bunny_gt') {
    if (!s.easterEggCarMat) {
      s.easterEggCarMat = new THREE.MeshStandardMaterial({
        map: createEasterEggTexture('#5ad8ff', '#ff78b8', '#ffeb5c'),
        roughness: 0.22,
        metalness: 0.18
      });
    }
    const bunnyWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfafcff, roughness: 0.36, metalness: 0.08 });
    const bunnyPinkMat = new THREE.MeshStandardMaterial({ color: 0xff8ec4, roughness: 0.40, metalness: 0.06 });
    const springGrassMat = new THREE.MeshStandardMaterial({ color: 0x3ad86e, roughness: 0.80 });
    const pastelBulbs = [0x5ad8ff, 0xff8ec4, 0x98f5a8, 0xfff07c].map((hex) => new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 3.0,
      roughness: 0.16
    }));

    // Sculpted Roof Bunny Ears (white outer + pastel pink inner!)
    for (const side of [-1, 1]) {
      const earOuter = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), bunnyWhiteMat);
      earOuter.scale.set(0.75, 3.2, 0.50);
      earOuter.position.set(side * 0.22, 1.56 + roofDrop, -0.02);
      earOuter.rotation.z = -side * 0.18;
      earOuter.rotation.x = -0.20;
      root.add(earOuter);

      const earInner = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), bunnyPinkMat);
      earInner.scale.set(0.55, 2.5, 0.35);
      earInner.position.set(side * 0.22, 1.55 + roofDrop, -0.055);
      earInner.rotation.z = -side * 0.18;
      earInner.rotation.x = -0.20;
      root.add(earInner);
    }

    // Rear Engine-Deck Painted Giant Easter Egg Basket + Mini Pastel Eggs
    const nest = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 0.10, 12), springGrassMat);
    nest.position.set(0, 0.92, 1.26);
    root.add(nest);

    const mainEgg = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), s.easterEggCarMat);
    mainEgg.scale.set(0.86, 1.28, 0.86);
    mainEgg.position.set(0, 1.20, 1.24);
    root.add(mainEgg);

    for (const [ex, ez, hex] of [[-0.26, 1.34, 0xff94cc], [0.26, 1.32, 0x8ef5a8]]) {
      const mini = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 10, 10),
        new THREE.MeshStandardMaterial({ color: hex, roughness: 0.22, metalness: 0.18 })
      );
      mini.scale.set(0.85, 1.24, 0.85);
      mini.position.set(ex, 1.06, ez);
      root.add(mini);
    }

    // Pastel spring fairy lights along roof rails & rear wing
    const bulbGeo = new THREE.SphereGeometry(0.028, 6, 6);
    for (let i = 0; i < 8; i++) {
      const bz = -0.58 + i * 0.22;
      for (const side of [-1, 1]) {
        const bulb = new THREE.Mesh(bulbGeo, pastelBulbs[(i + (side > 0 ? 2 : 0)) % pastelBulbs.length]);
        bulb.position.set(side * 0.66, 1.24 + roofDrop * 0.6, bz);
        root.add(bulb);
      }
    }
    for (let i = 0; i < 9; i++) {
      const bulb = new THREE.Mesh(bulbGeo, pastelBulbs[i % pastelBulbs.length]);
      bulb.position.set(-0.84 + i * 0.21, 1.18, halfL - 0.14);
      root.add(bulb);
    }
  }

  // --- HALLOWEEN EVENT CAR TRIM ("Phantom Pumpkin GT" — 5,000 Coins!) ---
  if (carSpec && carSpec.id === 'phantom_pumpkin_gt') {
    const spookyOrangeMat = new THREE.MeshStandardMaterial({ color: 0xec5b0c, roughness: 0.42, metalness: 0.12 });
    const glowJackMat = new THREE.MeshStandardMaterial({
      color: 0xffd84a,
      emissive: 0xff8800,
      emissiveIntensity: 4.0,
      roughness: 0.15
    });
    const ghostVioletMat = new THREE.MeshStandardMaterial({
      color: 0xc05cff,
      emissive: 0x9922ff,
      emissiveIntensity: 3.4,
      roughness: 0.18
    });
    const stemDarkMat = new THREE.MeshStandardMaterial({ color: 0x222a16, roughness: 0.90 });
    const spookyBulbs = [0xff6b00, 0xa832ff, 0x3dff78, 0xffaa00].map((hex) => new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 3.6,
      roughness: 0.15
    }));

    // Twin glowing spectral violet & orange side trim rails
    for (const side of [-1, 1]) {
      const rx = side * (1.03 + extraWidth);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rx, 0.34, -halfL + 0.10),
        new THREE.Vector3(rx, 0.20, -0.75),
        new THREE.Vector3(rx, 0.20, 0.95),
        new THREE.Vector3(rx, 0.38, halfL - 0.08)
      ]);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.032, 8, false), ghostVioletMat));
    }

    // Rear Engine-Deck Glowing Carved Jack-o'-Lantern + Spectral Side Lanterns
    const jack = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), spookyOrangeMat);
    jack.scale.set(1.14, 0.86, 1.10);
    jack.position.set(0, 1.10, 1.24);
    root.add(jack);
    const jStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.036, 0.14, 6), stemDarkMat);
    jStem.position.set(0, 1.35, 1.24);
    jStem.rotation.z = 0.25;
    root.add(jStem);
    // Glowing carved eyes & grin on both front & rear of the Jack-o'-Lantern
    for (const faceDir of [-1, 1]) {
      for (const ex of [-0.09, 0.09]) {
        const eye = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.07, 3), glowJackMat);
        eye.position.set(ex, 1.15, 1.24 + faceDir * 0.27);
        root.add(eye);
      }
      const grin = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.045, 0.03), glowJackMat);
      grin.position.set(0, 1.03, 1.24 + faceDir * 0.27);
      root.add(grin);
    }
    for (const side of [-1, 1]) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), ghostVioletMat);
      orb.position.set(side * 0.40, 1.00, 1.32);
      root.add(orb);
    }

    // Spooky orange/violet/toxic-green lights along roof rails & rear wing
    const bulbGeo = new THREE.SphereGeometry(0.030, 6, 6);
    for (let i = 0; i < 8; i++) {
      const bz = -0.58 + i * 0.22;
      for (const side of [-1, 1]) {
        const bulb = new THREE.Mesh(bulbGeo, spookyBulbs[(i + (side > 0 ? 1 : 0)) % spookyBulbs.length]);
        bulb.position.set(side * 0.66, 1.24 + roofDrop * 0.6, bz);
        root.add(bulb);
      }
    }
    for (let i = 0; i < 9; i++) {
      const bulb = new THREE.Mesh(bulbGeo, spookyBulbs[i % spookyBulbs.length]);
      bulb.position.set(-0.84 + i * 0.21, 1.18, halfL - 0.14);
      root.add(bulb);
    }
  }

  // --- CUSTOM 3D TRIMS FOR THE OTHER 8 MONTHLY + 4 SEASONAL EVENT HYPERCARS (5,000 COINS EACH!) ---
  const themedEventTrims = {
    midnight_gold_gt: { rail: 0xffd24d, bulbs: [0xffd24d, 0xffffff, 0x66c2ff, 0xffdf70], emblem: 'star' },
    cupid_rose_gt: { rail: 0xff5a94, bulbs: [0xff2e68, 0xffa8cc, 0xffffff, 0xff5a94], emblem: 'heart' },
    emerald_clover_gt: { rail: 0xffd24d, bulbs: [0x22ff78, 0xffd24d, 0xffffff, 0x10b981], emblem: 'clover' },
    sakura_blossom_gt: { rail: 0xff94c8, bulbs: [0xff8ec8, 0xffffff, 0xffc8e2, 0xff5a9c], emblem: 'blossom' },
    solar_flare_gt: { rail: 0xffbe2e, bulbs: [0xffd838, 0xff7a14, 0xfff49a, 0xff4d14], emblem: 'sun' },
    liberty_star_gt: { rail: 0xffffff, bulbs: [0xff2a42, 0xffffff, 0x2e88ff, 0xff2a42], emblem: 'star' },
    tidal_wave_gt: { rail: 0x44fff0, bulbs: [0x00e5d4, 0xffe680, 0xff6b52, 0xffffff], emblem: 'surf' },
    crimson_apple_gt: { rail: 0xf4c442, bulbs: [0xe63946, 0xffd24d, 0x44d862, 0xff8c24], emblem: 'apple' },
    frostbite_gt: { rail: 0xb8f4ff, bulbs: [0x7cd8ff, 0xffffff, 0x38b6ff, 0xd8f8ff], emblem: 'crystal' },
    meadow_breeze_gt: { rail: 0x6ef29e, bulbs: [0x6ef29e, 0xffb8dc, 0xfff088, 0xffffff], emblem: 'blossom' },
    sunburst_gt: { rail: 0xffd84d, bulbs: [0xffe048, 0xff8814, 0xffffff, 0xffc824], emblem: 'sun' },
    amber_leaf_gt: { rail: 0xff8a24, bulbs: [0xff7a14, 0xffd24d, 0xd9381e, 0xffb347], emblem: 'leaf' }
  };
  const evTrim = carSpec && themedEventTrims[carSpec.id];
  if (evTrim) {
    const railMat = new THREE.MeshStandardMaterial({
      color: evTrim.rail,
      emissive: evTrim.rail,
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.92
    });
    const bulbMats = evTrim.bulbs.map((hex) => new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 3.4,
      roughness: 0.16
    }));

    // Glowing sculpted side accent rails
    for (const side of [-1, 1]) {
      const rx = side * (1.03 + extraWidth);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rx, 0.34, -halfL + 0.12),
        new THREE.Vector3(rx, 0.21, -0.75),
        new THREE.Vector3(rx, 0.21, 0.95),
        new THREE.Vector3(rx, 0.36, halfL - 0.10)
      ]);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.032, 8, false), railMat));
    }

    // Bespoke rear-deck 3D sculpture matched to the monthly/seasonal theme!
    const emMat = bulbMats[0];
    const emMat2 = bulbMats[1];
    if (evTrim.emblem === 'heart') {
      for (const s of [-1, 1]) {
        const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), emMat);
        lobe.position.set(s * 0.11, 1.18, 1.24);
        root.add(lobe);
      }
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.34, 8), emMat);
      tip.rotation.x = Math.PI;
      tip.position.set(0, 1.00, 1.24);
      root.add(tip);
    } else if (evTrim.emblem === 'clover') {
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const lf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), emMat);
        lf.scale.set(1.0, 1.0, 0.55);
        lf.position.set(Math.cos(a) * 0.12, 1.16 + Math.sin(a) * 0.11, 1.24);
        root.add(lf);
      }
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 12), emMat2);
      coin.rotation.x = Math.PI / 2;
      coin.position.set(0, 1.15, 1.32);
      root.add(coin);
    } else if (evTrim.emblem === 'surf') {
      const board = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), emMat);
      board.scale.set(0.9, 0.18, 3.8);
      board.position.set(0, 1.32 + roofDrop, 0.15);
      root.add(board);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.15), emMat2);
      stripe.position.set(0, 1.33 + roofDrop, 0.15);
      root.add(stripe);
    } else if (evTrim.emblem === 'crystal') {
      for (const [cx, h, r] of [[0, 0.52, 0.12], [-0.22, 0.34, 0.09], [0.22, 0.34, 0.09]]) {
        const shard = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), emMat);
        shard.scale.set(1.0, h / r, 0.8);
        shard.position.set(cx, 0.96 + h * 0.35, 1.24);
        shard.rotation.z = cx * 0.8;
        root.add(shard);
      }
    } else if (evTrim.emblem === 'apple') {
      const app = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), emMat);
      app.scale.set(1.05, 0.96, 1.05);
      app.position.set(0, 1.12, 1.24);
      root.add(app);
      const lf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.08), bulbMats[2]);
      lf.position.set(0.08, 1.38, 1.24);
      lf.rotation.z = 0.4;
      root.add(lf);
    } else if (evTrim.emblem === 'blossom') {
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), emMat);
        pet.scale.set(1.2, 0.6, 1.2);
        pet.position.set(Math.cos(a) * 0.18, 1.06, 1.24 + Math.sin(a) * 0.18);
        root.add(pet);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), emMat2);
      center.position.set(0, 1.10, 1.24);
      root.add(center);
    } else {
      // Glowing 3D Star / Sun / Leaf crest centerpiece on the rear deck
      for (const r of [0, Math.PI / 4]) {
        const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), emMat);
        crest.position.set(0, 1.16, 1.24);
        crest.rotation.y = r;
        crest.scale.set(1.0, 1.25, 0.45);
        root.add(crest);
      }
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.032, 6, 16), emMat2);
      halo.position.set(0, 1.16, 1.24);
      root.add(halo);
    }

    // Glowing festive lights lining roof rails & rear wing
    const bulbGeo = new THREE.SphereGeometry(0.028, 6, 6);
    for (let i = 0; i < 8; i++) {
      const bz = -0.58 + i * 0.22;
      for (const side of [-1, 1]) {
        const bulb = new THREE.Mesh(bulbGeo, bulbMats[(i + (side > 0 ? 1 : 0)) % bulbMats.length]);
        bulb.position.set(side * 0.66, 1.24 + roofDrop * 0.6, bz);
        root.add(bulb);
      }
    }
    for (let i = 0; i < 9; i++) {
      const bulb = new THREE.Mesh(bulbGeo, bulbMats[i % bulbMats.length]);
      bulb.position.set(-0.84 + i * 0.21, 1.18, halfL - 0.14);
      root.add(bulb);
    }
  }

  // Merge all static meshes by material (keep wheels, nitroFlames, cabinGlass, steerWheel & driverMount separate!)
  const skipSet = new Set(staticParked ? [cabinGlass, steerWheel, driverMount] : [...wheels, ...nitroFlames, cabinGlass, steerWheel, driverMount]);
  mergeGroupMeshesByMaterial(root, skipSet, !lite, !lite);

  root.userData = {
    wheels,
    nitroFlames,
    tailMat,
    steerWheel,
    driverMount,
    driverUnit
  };

  return root;
}

/**
 * Hyper-Realistic CURVED Police Interceptor Sedan (Parametric sculpted body + seamless wrapped UV livery + curved canopy + curved tubular bullbar + aerodynamic capsule lightbar!)
 */
export function createPoliceCar(withDynamicLights = true) {
  const s = getSharedAssets();
  const root = new THREE.Group();

  const liveryBodyMat = new THREE.MeshPhysicalMaterial({
    map: s.policeLiveryTex,
    roughness: 0.15,
    metalness: 0.55,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0
  });
  const whitePaintMat = new THREE.MeshPhysicalMaterial({
    color: 0xeff3fa,
    roughness: 0.16,
    metalness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const blackPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c1018,
    roughness: 0.14,
    metalness: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04
  });

  root.add(createContactShadow(2.95, 5.45, 0.88));

  // --- 1. PARAMETRIC CURVED MODERN INTERCEPTOR SEDAN BODY (Dodge Charger style curves!) ---
  const policeLength = 4.72;
  const policeProfileFn = (u) => {
    const noseTaper = smoothstep(0.0, 0.10, u);
    const tailTaper = 1.0 - 0.06 * smoothstep(0.89, 1.0, u);
    const frontArch = 0.04 * gaussian(u, 0.21, 0.08);
    const rearArch = 0.055 * gaussian(u, 0.79, 0.09);
    const halfW = (0.87 + 0.13 * noseTaper + frontArch + rearArch) * tailTaper;

    const bottomY = 0.25 + 0.04 * smoothstep(0.86, 1.0, u);
    const hoodRise = 0.34 * smoothstep(0.0, 0.20, u);
    const beltLine = 0.05 * smoothstep(0.4, 0.86, u) - 0.035 * smoothstep(0.93, 1.0, u);
    const topY = 0.56 + hoodRise + beltLine;

    return {
      bottomY,
      topY,
      halfW,
      crown: 0.032,
      tumble: 0.09,
      doorSculpt: 0.02 * gaussian(u, 0.50, 0.16)
    };
  };

  const sedanBodyGeo = createLoftedCarBodyGeometry({
    length: policeLength,
    uSegs: 52,
    vSegs: 40,
    profileFn: policeProfileFn
  });
  const bodyMesh = new THREE.Mesh(sedanBodyGeo, liveryBodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  root.add(bodyMesh);

  // Curved wheel arch flares
  for (const [fx, fz] of [
    [-1.01, -1.40],
    [1.01, -1.40],
    [-1.02, 1.40],
    [1.02, 1.40]
  ]) {
    const lip = createWheelArchLip(0.41, 0.042, blackPaintMat);
    lip.position.set(fx, 0.38, fz);
    root.add(lip);
  }

  // --- 2. CURVED SEDAN GLASS CANOPY & CROWNED WHITE POLICE ROOF ---
  const { glassGeo, roofGeo } = createCurvedCanopyGeometries({
    zStart: -1.12,
    zEnd: 1.54,
    baseYFn: () => 0.90,
    peakYFn: (u) => {
      const rise = smoothstep(0.0, 0.28, u);
      const fall = 1.0 - smoothstep(0.68, 1.0, u);
      return 0.90 + 0.54 * rise * fall + 0.04 * Math.sin(u * Math.PI);
    },
    halfWFn: (u) => 0.82 * Math.pow(Math.sin(u * Math.PI), 0.30) + 0.06,
    roofUStart: 0.24,
    roofUEnd: 0.74
  });

  // Police Sedan Interior (dark cabin tray, dashboard, steering wheel, seats & seated Police Officer driver!)
  const copTray = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.05, 1.38), s.cabinInteriorMat);
  copTray.position.set(0, 0.915, 0.10);
  root.add(copTray);
  const copDash = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.14, 0.30), s.cabinInteriorMat);
  copDash.position.set(0, 0.96, -0.50);
  root.add(copDash);
  const copWheel = createSteeringWheelGroup(s, 0.15);
  copWheel.position.set(-0.36, 1.09, -0.23);
  copWheel.rotation.x = 0.24;
  root.add(copWheel);
  const copCol = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.28, 8), s.darkMetalMat);
  copCol.rotation.x = Math.PI * 0.5 + 0.24;
  copCol.position.set(-0.36, 1.05, -0.36);
  root.add(copCol);
  for (const sx of [-0.36, 0.36]) {
    const sb = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 0.10), s.seatLeatherMat);
    sb.position.set(sx, 1.04, 0.46);
    sb.rotation.x = -0.16;
    root.add(sb);
    const hr = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.08), s.seatLeatherMat);
    hr.position.set(sx, 1.24, 0.49);
    root.add(hr);
  }

  const cabin = new THREE.Mesh(glassGeo, s.glassMat);
  cabin.castShadow = false;
  cabin.renderOrder = 2;
  root.add(cabin);

  const roof = new THREE.Mesh(roofGeo, whitePaintMat);
  roof.castShadow = true;
  root.add(roof);

  const copDriverMount = new THREE.Group();
  copDriverMount.position.set(-0.36, 0.28, 0.16);
  copDriverMount.scale.setScalar(0.73);
  const copDriverUnit = createSeatedDriverUnit('police', 0);
  copDriverMount.add(copDriverUnit);
  root.add(copDriverMount);

  // Curved side mirrors flush-anchored directly onto the Police Interceptor door shoulder!
  for (const side of [-1, 1]) {
    const mirror = createCurvedSideMirror(side, blackPaintMat);
    const phi = side > 0 ? Math.PI * 0.68 : Math.PI * 1.32;
    const anchor = sampleLoftedBodyPoint(policeLength, policeProfileFn, 0.39, phi, 0.03);
    mirror.position.copy(anchor);
    root.add(mirror);
  }

  // --- 3. CURVED TUBULAR STEEL POLICE PUSH-BUMPER / RAM BAR ---
  const upperBarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.74, 0.68, -2.38),
    new THREE.Vector3(0, 0.70, -2.48),
    new THREE.Vector3(0.74, 0.68, -2.38)
  ]);
  root.add(new THREE.Mesh(new THREE.TubeGeometry(upperBarCurve, 16, 0.042, 10, false), s.darkMetalMat));

  const lowerBarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.74, 0.44, -2.38),
    new THREE.Vector3(0, 0.44, -2.48),
    new THREE.Vector3(0.74, 0.44, -2.38)
  ]);
  root.add(new THREE.Mesh(new THREE.TubeGeometry(lowerBarCurve, 16, 0.042, 10, false), s.darkMetalMat));

  for (const bx of [-0.50, 0.50]) {
    const uprightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(bx, 0.32, -2.38),
      new THREE.Vector3(bx, 0.56, -2.46),
      new THREE.Vector3(bx, 0.80, -2.36)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(uprightCurve, 10, 0.046, 10, false), s.darkMetalMat));
  }

  // Curved front grille & wrap-around interceptor LED headlights
  const grilleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 0.56, -2.30),
    new THREE.Vector3(0, 0.56, -2.38),
    new THREE.Vector3(0.62, 0.56, -2.30)
  ]);
  root.add(new THREE.Mesh(new THREE.TubeGeometry(grilleCurve, 16, 0.095, 8, false), s.darkMetalMat));

  const hlMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe6f3ff,
    emissiveIntensity: 4.8
  });
  for (const side of [-1, 1]) {
    const pInner = sampleLoftedBodyPoint(policeLength, policeProfileFn, 0.028, side > 0 ? Math.PI * 0.80 : Math.PI * 1.20, 0.014);
    const pMid = sampleLoftedBodyPoint(policeLength, policeProfileFn, 0.050, side > 0 ? Math.PI * 0.68 : Math.PI * 1.32, 0.012);
    const pOuter = sampleLoftedBodyPoint(policeLength, policeProfileFn, 0.092, side > 0 ? Math.PI * 0.60 : Math.PI * 1.40, 0.012);
    const hlCurve = new THREE.CatmullRomCurve3([pInner, pMid, pOuter]);

    const bezel = new THREE.Mesh(new THREE.TubeGeometry(hlCurve, 12, 0.062, 8, false), s.darkMetalMat);
    bezel.position.y -= 0.01;
    bezel.position.z += 0.016;
    root.add(bezel);

    root.add(new THREE.Mesh(new THREE.TubeGeometry(hlCurve, 12, 0.042, 8, false), hlMat));
  }

  // Rear license plate & curved racetrack LED taillight bar
  const copPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.45, 0.21),
    new THREE.MeshStandardMaterial({ map: s.copPlateTex, roughness: 0.4 })
  );
  copPlate.position.set(0, 0.55, 2.38);
  root.add(copPlate);

  const copTailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.82, 0.74, 2.18),
    new THREE.Vector3(0, 0.76, 2.35),
    new THREE.Vector3(0.82, 0.74, 2.18)
  ]);
  root.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(copTailCurve, 20, 0.042, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xff1a30, emissive: 0xcc1020, emissiveIntensity: 2.5 })
    )
  );

  // --- 4. AERODYNAMIC CURVED CAPSULE ROOF LIGHTBAR ---
  const redBeaconMat = new THREE.MeshStandardMaterial({
    color: 0xff1e3c,
    emissive: 0xff1133,
    emissiveIntensity: 6
  });
  const blueBeaconMat = new THREE.MeshStandardMaterial({
    color: 0x1e88ff,
    emissive: 0x1177ff,
    emissiveIntensity: 6
  });

  const barBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 1.06, 6, 12), s.darkMetalMat);
  barBase.rotation.z = Math.PI / 2;
  barBase.scale.set(0.65, 1, 1.5);
  barBase.position.set(0, 1.48, -0.02);
  root.add(barBase);

  const redPod = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.42, 8, 12), redBeaconMat);
  redPod.rotation.z = Math.PI / 2;
  redPod.scale.set(0.85, 1, 1.35);
  redPod.position.set(-0.32, 1.53, -0.02);
  root.add(redPod);

  const bluePod = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.42, 8, 12), blueBeaconMat);
  bluePod.rotation.z = Math.PI / 2;
  bluePod.scale.set(0.85, 1, 1.35);
  bluePod.position.set(0.32, 1.53, -0.02);
  root.add(bluePod);

  // Push-bumper auxiliary LED strobes
  const grilleRed = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.14, 4, 8), redBeaconMat);
  grilleRed.rotation.z = Math.PI / 2;
  grilleRed.position.set(-0.24, 0.69, -2.50);
  root.add(grilleRed);
  const grilleBlue = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.14, 4, 8), blueBeaconMat);
  grilleBlue.rotation.z = Math.PI / 2;
  grilleBlue.position.set(0.24, 0.69, -2.50);
  root.add(grilleBlue);

  const redGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  redGlow.scale.set(3.8, 3.8, 1);
  redGlow.position.set(-0.34, 1.62, -0.02);
  root.add(redGlow);

  const blueGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: s.blueGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  blueGlow.scale.set(3.8, 3.8, 1);
  blueGlow.position.set(0.34, 1.62, -0.02);
  root.add(blueGlow);

  let redLight = null;
  let blueLight = null;
  if (withDynamicLights) {
    redLight = new THREE.PointLight(0xff1b3a, 24, 30, 1.35);
    redLight.position.set(-0.6, 2.05, -0.2);
    root.add(redLight);

    blueLight = new THREE.PointLight(0x1b86ff, 24, 30, 1.35);
    blueLight.position.set(0.6, 2.05, -0.2);
    root.add(blueLight);
  }

  // Curved Performance Wheels
  const wheels = [];
  for (const [wx, wy, wz, isLeft] of [
    [-0.98, 0.36, -1.40, true],
    [0.98, 0.36, -1.40, false],
    [-0.99, 0.36, 1.40, true],
    [0.99, 0.36, 1.40, false]
  ]) {
    const w = createRealisticWheel(0.36, 0.29, isLeft);
    w.position.set(wx, wy, wz);
    root.add(w);
    wheels.push(w);
  }

  root.userData = {
    wheels,
    redBeaconMat,
    blueBeaconMat,
    redGlow,
    blueGlow,
    redLight,
    blueLight,
    steerWheel: copWheel,
    driverMount: copDriverMount,
    driverUnit: copDriverUnit
  };

  return root;
}

/**
 * Hyper-Realistic Road Obstacles with contact shadows, weathering & signal lighting
 */
export function createObstacle(type) {
  const s = getSharedAssets();
  const group = new THREE.Group();
  let halfWidth = 1.05;
  let halfDepth = 0.82;
  let label = 'an Obstacle';
  const flashParts = [];

  if (type === 'cone') {
    label = 'Traffic Cones';
    halfWidth = 1.05;
    halfDepth = 0.72;

    const coneMat = new THREE.MeshPhysicalMaterial({
      color: 0xff4e00,
      roughness: 0.38,
      clearcoat: 0.4,
      emissive: 0x260900
    });
    const reflectMat = new THREE.MeshStandardMaterial({
      color: 0xf7faff,
      emissive: 0x6b7588,
      roughness: 0.2,
      metalness: 0.3
    });
    const rubberBaseMat = new THREE.MeshStandardMaterial({ color: 0x17181d, roughness: 0.92 });

    const offsets = [
      [-0.68, 0.14],
      [0.02, -0.18],
      [0.68, 0.12]
    ];
    for (const [ox, oz] of offsets) {
      const cGroup = new THREE.Group();
      cGroup.add(createContactShadow(0.9, 0.9, 0.65));

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.08, 8), rubberBaseMat);
      base.position.y = 0.04;
      cGroup.add(base);

      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.23, 0.92, 16), coneMat);
      cone.position.y = 0.54;
      cone.castShadow = true;
      cGroup.add(cone);

      const band1 = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.145, 0.17, 16), reflectMat);
      band1.position.y = 0.68;
      cGroup.add(band1);

      const band2 = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.195, 0.12, 16), reflectMat);
      band2.position.y = 0.38;
      cGroup.add(band2);

      cGroup.position.set(ox, 0, oz);
      cGroup.rotation.y = Math.random() * Math.PI;
      group.add(cGroup);
    }
  } else if (type === 'trash') {
    label = 'Roadside Trash';
    halfWidth = 1.15;
    halfDepth = 0.86;
    group.add(createContactShadow(2.7, 2.2, 0.72));

    const bagMat = new THREE.MeshPhysicalMaterial({
      color: 0x12151d,
      roughness: 0.34,
      metalness: 0.12,
      clearcoat: 0.65,
      clearcoatRoughness: 0.35
    });
    const metalBinMat = new THREE.MeshStandardMaterial({
      color: 0x7b8594,
      roughness: 0.36,
      metalness: 0.85
    });
    const cardboardMat = new THREE.MeshStandardMaterial({ color: 0xa67948, roughness: 0.92 });
    const tapeMat = new THREE.MeshStandardMaterial({ color: 0xd4b682, roughness: 0.55 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a5938, roughness: 0.92 });

    const binGroup = new THREE.Group();
    const binBody = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.31, 0.98, 18), metalBinMat);
    binBody.castShadow = true;
    binGroup.add(binBody);
    for (const ry of [-0.26, 0, 0.26]) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.02, 8, 18), metalBinMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.y = ry;
      binGroup.add(rib);
    }
    binGroup.rotation.z = Math.PI / 2 - 0.1;
    binGroup.rotation.y = 0.42;
    binGroup.position.set(-0.56, 0.36, 0.04);
    group.add(binGroup);

    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.06, 18), metalBinMat);
    lid.position.set(-0.98, 0.04, 0.46);
    lid.rotation.x = 0.14;
    group.add(lid);

    for (const [bx, by, bz, br] of [
      [0.12, 0.38, -0.08, 0.44],
      [0.64, 0.33, 0.20, 0.38],
      [0.24, 0.72, 0.14, 0.30]
    ]) {
      const bag = new THREE.Mesh(new THREE.IcosahedronGeometry(br, 1), bagMat);
      bag.scale.set(1.18, 0.85, 1.05);
      bag.position.set(bx, by, bz);
      bag.rotation.set(Math.random(), Math.random(), Math.random());
      bag.castShadow = true;
      group.add(bag);

      const knot = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 7), bagMat);
      knot.position.set(bx, by + br * 0.78, bz);
      knot.rotation.x = Math.PI;
      group.add(knot);
    }

    const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.46, 0.56), cardboardMat);
    box.position.set(0.76, 0.23, -0.34);
    box.rotation.y = -0.38;
    box.castShadow = true;
    group.add(box);

    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.02, 0.12), tapeMat);
    tape.position.set(0.76, 0.465, -0.34);
    tape.rotation.y = -0.38;
    group.add(tape);

    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.16), woodMat);
    plank.position.set(-0.08, 0.04, 0.54);
    plank.rotation.y = 0.25;
    group.add(plank);

    const paperMat = new THREE.MeshStandardMaterial({ color: 0xdce0e8, roughness: 0.9 });
    for (let i = 0; i < 3; i++) {
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.22), paperMat);
      sheet.rotation.x = -Math.PI / 2;
      sheet.rotation.z = Math.random() * Math.PI;
      sheet.position.set((Math.random() - 0.5) * 1.6, 0.03, 0.35 + Math.random() * 0.45);
      group.add(sheet);
    }
  } else if (type === 'low_stoplight') {
    label = 'a Low Stoplight';
    halfWidth = 1.28;
    halfDepth = 0.76;
    group.add(createContactShadow(3.0, 1.5, 0.65));

    const hazardMat = new THREE.MeshStandardMaterial({ map: s.hazardTex, roughness: 0.48 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: 0.45, metalness: 0.45 });
    const yellowSignalMat = new THREE.MeshStandardMaterial({ color: 0xdfa61c, roughness: 0.4, metalness: 0.25 });

    for (const px of [-1.24, 1.24]) {
      const concreteBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.46), hazardMat);
      concreteBase.position.set(px, 0.19, 0);
      group.add(concreteBase);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 2.38, 12), s.steelMat);
      post.position.set(px, 1.20, 0);
      post.castShadow = true;
      group.add(post);
    }

    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.22, 0.22), hazardMat);
    crossBeam.position.set(0, 1.84, 0);
    crossBeam.rotation.z = -0.045;
    crossBeam.castShadow = true;
    group.add(crossBeam);

    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.38, 0.05),
      new THREE.MeshStandardMaterial({ map: s.lowSignTex, roughness: 0.35 })
    );
    plaque.position.set(0.76, 1.62, 0.15);
    plaque.rotation.z = -0.05;
    group.add(plaque);

    const signalGroup = new THREE.Group();
    signalGroup.position.set(-0.14, 1.26, 0.08);
    signalGroup.rotation.z = 0.04;

    const backplate = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.28, 0.06), housingMat);
    backplate.position.z = -0.14;
    signalGroup.add(backplate);

    const yellowTrim = new THREE.Mesh(new THREE.BoxGeometry(0.50, 1.14, 0.34), yellowSignalMat);
    signalGroup.add(yellowTrim);

    const bodyBox = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1.08, 0.38), housingMat);
    signalGroup.add(bodyBox);

    const redLensMat = new THREE.MeshStandardMaterial({
      color: 0xff2233,
      emissive: 0xff1022,
      emissiveIntensity: 6.0
    });
    const amberLensMat = new THREE.MeshStandardMaterial({
      color: 0x4a330a,
      emissive: 0xffa000,
      emissiveIntensity: 0.35
    });
    const greenLensMat = new THREE.MeshStandardMaterial({
      color: 0x0a2e1a,
      emissive: 0x00ff66,
      emissiveIntensity: 0.12
    });

    const lensGeo = new THREE.CircleGeometry(0.135, 16);
    const visorGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.24, 12, 1, true, -Math.PI * 0.5, Math.PI);

    for (const [ly, lmat] of [
      [0.32, redLensMat],
      [0.0, amberLensMat],
      [-0.32, greenLensMat]
    ]) {
      const lens = new THREE.Mesh(lensGeo, lmat);
      lens.position.set(0, ly, 0.20);
      signalGroup.add(lens);

      const visor = new THREE.Mesh(visorGeo, housingMat);
      visor.rotation.x = Math.PI / 2;
      visor.position.set(0, ly + 0.01, 0.28);
      signalGroup.add(visor);
    }

    const redSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    redSprite.scale.set(2.4, 2.4, 1);
    redSprite.position.set(0, 0.32, 0.35);
    signalGroup.add(redSprite);

    group.add(signalGroup);

    const redGroundGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({
        map: s.redGlowTex,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    redGroundGlow.rotation.x = -Math.PI / 2;
    redGroundGlow.position.set(-0.14, 0.03, 0.6);
    group.add(redGroundGlow);

    flashParts.push({ mat: redLensMat, sprite: redSprite, kind: 'red' });
  } else if (type === 'barricade') {
    label = 'a Roadwork Barricade';
    halfWidth = 1.24;
    halfDepth = 0.68;
    group.add(createContactShadow(2.8, 1.4, 0.68));

    const stripeMat = new THREE.MeshStandardMaterial({ map: s.orangeHazardTex, roughness: 0.42 });
    const sandbagMat = new THREE.MeshStandardMaterial({ color: 0x9b8a6b, roughness: 0.95 });

    const topBoard = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.34, 0.10), stripeMat);
    topBoard.position.set(0, 0.90, 0);
    topBoard.castShadow = true;
    group.add(topBoard);

    const lowBoard = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.24, 0.10), stripeMat);
    lowBoard.position.set(0, 0.46, 0);
    group.add(lowBoard);

    for (const lx of [-0.96, 0.96]) {
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.12, 0.09), s.steelMat);
      leg1.position.set(lx, 0.54, -0.22);
      leg1.rotation.x = 0.22;
      group.add(leg1);

      const leg2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.12, 0.09), s.steelMat);
      leg2.position.set(lx, 0.54, 0.22);
      leg2.rotation.x = -0.22;
      group.add(leg2);

      const sandbag = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), sandbagMat);
      sandbag.scale.set(1.3, 0.52, 0.9);
      sandbag.position.set(lx, 0.11, 0);
      group.add(sandbag);

      const lampMat = new THREE.MeshStandardMaterial({
        color: 0xffb800,
        emissive: 0xffa600,
        emissiveIntensity: 5.0
      });
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 12), lampMat);
      lamp.position.set(lx, 1.16, 0);
      group.add(lamp);

      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: s.amberGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      sprite.scale.set(1.75, 1.75, 1);
      sprite.position.set(lx, 1.18, 0.1);
      group.add(sprite);

      flashParts.push({ mat: lampMat, sprite, kind: 'amber' });
    }
  } else {
    label = 'Construction Barrels';
    halfWidth = 1.08;
    halfDepth = 0.74;

    const orangeMat = new THREE.MeshPhysicalMaterial({ color: 0xff5500, roughness: 0.36, clearcoat: 0.45 });
    const reflectMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, emissive: 0x555c6a, roughness: 0.22 });
    const tireRingMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.92 });

    for (const [bx, bz] of [
      [-0.56, 0.1],
      [0.56, -0.1]
    ]) {
      const bGroup = new THREE.Group();
      bGroup.add(createContactShadow(1.15, 1.15, 0.68));

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.09, 10, 18), tireRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.08;
      bGroup.add(ring);

      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.35, 1.04, 16), orangeMat);
      drum.position.y = 0.56;
      drum.castShadow = true;
      bGroup.add(drum);

      const stripe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.328, 0.335, 0.16, 16), reflectMat);
      stripe1.position.y = 0.78;
      bGroup.add(stripe1);

      const stripe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.348, 0.16, 16), reflectMat);
      stripe2.position.y = 0.44;
      bGroup.add(stripe2);

      bGroup.position.set(bx, 0, bz);
      group.add(bGroup);
    }
  }

  group.userData = {
    type,
    label,
    halfWidth,
    halfDepth,
    flashParts,
    nearMissed: false,
    hit: false,
    vx: 0,
    vy: 0,
    vz: 0,
    rx: 0,
    ry: 0,
    rz: 0
  };

  return group;
}

/**
 * Realistic Highway Gooseneck Streetlamp with Warm Asphalt Light Pool
 */
export function createStreetLamp(side = -1) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 8.2, 10), s.steelMat);
  pole.position.y = 4.1;
  group.add(pole);

  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 7.6, 0),
    new THREE.Vector3(-side * 0.9, 8.25, 0),
    new THREE.Vector3(-side * 2.4, 8.2, 0)
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(armCurve, 12, 0.065, 8, false), s.steelMat));

  const fixture = new THREE.Mesh(new THREE.CapsuleGeometry(0.10, 0.52, 6, 10), s.darkMetalMat);
  fixture.rotation.z = Math.PI / 2;
  fixture.scale.set(0.65, 1, 1.4);
  fixture.position.set(-side * 2.5, 8.2, 0);
  group.add(fixture);

  const bulb = new THREE.Mesh(
    new THREE.BoxGeometry(0.50, 0.06, 0.20),
    new THREE.MeshBasicMaterial({ color: 0xffe4b0 })
  );
  bulb.position.set(-side * 2.5, 8.13, 0);
  group.add(bulb);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: s.amberGlowTex,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  glow.scale.set(4.2, 4.2, 1);
  glow.position.set(-side * 2.5, 8.0, 0);
  group.add(glow);

  const roadPool = new THREE.Mesh(
    new THREE.PlaneGeometry(8.5, 11.0),
    new THREE.MeshBasicMaterial({
      map: s.amberGlowTex,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  roadPool.rotation.x = -Math.PI / 2;
  roadPool.position.set(-side * 2.8, 0.02, 0);
  group.add(roadPool);

  return group;
}

/**
 * Hyper-Realistic California Highway Palm Tree (Curved ringed trunk + arched pinnate palm fronds!)
 */
export function createRealisticPalmTree(height = 11.5) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  const leanX = (Math.random() - 0.5) * 1.4;
  const leanZ = (Math.random() - 0.5) * 1.1;
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(leanX * 0.35, height * 0.4, leanZ * 0.35),
    new THREE.Vector3(leanX * 0.8, height * 0.78, leanZ * 0.8),
    new THREE.Vector3(leanX, height, leanZ)
  ]);

  const trunkMat = new THREE.MeshStandardMaterial({
    map: s.palmBarkTex,
    roughness: 0.92,
    metalness: 0.02
  });
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 14, 0.24, 9, false);
  // Gently taper trunk thickness toward the crown
  const pos = trunkGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp(y / height, 0, 1);
    const pt = trunkCurve.getPoint(t);
    const scale = 1.25 - t * 0.55;
    pos.setX(i, pt.x + (pos.getX(i) - pt.x) * scale);
    pos.setZ(i, pt.z + (pos.getZ(i) - pt.z) * scale);
  }
  trunkGeo.computeVertexNormals();
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.castShadow = true;
  group.add(trunk);

  // Palm crown & 11 gracefully arched pinnate fronds
  const crown = new THREE.Group();
  crown.position.set(leanX, height, leanZ);

  const frondMat = new THREE.MeshStandardMaterial({
    color: 0x244528,
    roughness: 0.72,
    side: THREE.DoubleSide
  });

  // Curved frond blade geometry (arched droop with tapered leaflet tip)
  const frondGeo = new THREE.PlaneGeometry(0.95, 4.1, 3, 7);
  frondGeo.translate(0, 2.05, 0);
  const fPos = frondGeo.attributes.position;
  for (let i = 0; i < fPos.count; i++) {
    const x = fPos.getX(i);
    const y = fPos.getY(i);
    const t = y / 4.1;
    // Taper width to pointed tip and narrow stem
    const widthScale = Math.sin(t * Math.PI) * (1 - 0.15 * t);
    // Arch upward then droop gracefully outward
    const zCurve = Math.sin(t * Math.PI * 0.85) * 0.95 - t * t * 1.35;
    // Slight V-fold along spine
    const vFold = -Math.abs(x) * 0.22;
    fPos.setX(i, x * widthScale);
    fPos.setZ(i, zCurve + vFold);
  }
  frondGeo.computeVertexNormals();

  const frondCount = 11;
  for (let i = 0; i < frondCount; i++) {
    const angle = (i / frondCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const frond = new THREE.Mesh(frondGeo, frondMat);
    frond.rotation.y = angle;
    frond.rotation.x = 0.55 + (i % 3) * 0.24;
    crown.add(frond);
  }

  group.add(crown);
  return group;
}

/**
 * Hyper-Realistic Leafy Roadside Oak / Cypress Tree (Rough bark trunk, branches, and layered alpha-tested leaf clusters!)
 */
export function createRealisticLeafyTree(scale = 1.0) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  const barkMat = new THREE.MeshStandardMaterial({
    map: s.oakBarkTex,
    roughness: 0.95,
    metalness: 0.02
  });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 4.6, 10), barkMat);
  trunk.position.y = 2.3;
  trunk.castShadow = true;
  group.add(trunk);

  // Organic diverging limbs
  const branches = [
    [-0.7, 4.3, 0.3, 0.45, 0.35],
    [0.75, 4.4, -0.35, -0.48, -0.32],
    [0.1, 4.7, 0.65, 0.12, -0.45]
  ];
  for (const [bx, by, bz, rz, rx] of branches) {
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 2.2, 7), barkMat);
    limb.position.set(bx * 0.55, by - 0.6, bz * 0.55);
    limb.rotation.set(rx, 0, rz);
    group.add(limb);
  }

  // Layered alpha-cutout realistic leaf clusters (cross-angled planes catching sunset rim light!)
  const leafMat = new THREE.MeshStandardMaterial({
    map: s.foliageTex,
    alphaTest: 0.34,
    roughness: 0.85,
    side: THREE.DoubleSide
  });

  const clusterCenters = [
    [0, 5.6, 0, 4.4],
    [-1.4, 4.8, 0.6, 3.3],
    [1.45, 5.0, -0.5, 3.4],
    [0.2, 5.1, 1.3, 3.1],
    [-0.3, 5.2, -1.2, 3.2],
    [0.1, 6.7, 0.1, 3.0]
  ];

  const cardGeo = new THREE.PlaneGeometry(1, 1);
  for (const [cx, cy, cz, sz] of clusterCenters) {
    for (let k = 0; k < 3; k++) {
      const card = new THREE.Mesh(cardGeo, leafMat);
      card.scale.set(sz, sz, 1);
      card.position.set(cx, cy, cz);
      card.rotation.set(
        (Math.random() - 0.5) * 0.7,
        (k / 3) * Math.PI + Math.random() * 0.4,
        (Math.random() - 0.5) * 0.5
      );
      group.add(card);
    }
  }

  group.scale.setScalar(scale);
  return group;
}

/**
 * Low Roadside Shrub / Verge Brush Cluster
 */
export function createRoadsideShrub() {
  const s = getSharedAssets();
  const group = new THREE.Group();
  const leafMat = new THREE.MeshStandardMaterial({
    map: s.foliageTex,
    alphaTest: 0.32,
    roughness: 0.9,
    side: THREE.DoubleSide
  });
  const cardGeo = new THREE.PlaneGeometry(1.9, 1.35);
  for (let i = 0; i < 4; i++) {
    const card = new THREE.Mesh(cardGeo, leafMat);
    card.position.set((Math.random() - 0.5) * 0.8, 0.58, (Math.random() - 0.5) * 0.8);
    card.rotation.set((Math.random() - 0.5) * 0.4, (i / 4) * Math.PI, 0);
    group.add(card);
  }
  return group;
}

/**
 * Hyper-Realistic Multi-Tiered Architectural Building (Podium base, cornices, setbacks, rooftop HVAC & aviation beacon)
 */
export function createRealisticBuilding(facadeTex, isGlass, width, height, depth) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  const wallMat = new THREE.MeshStandardMaterial({
    map: facadeTex,
    roughness: isGlass ? 0.18 : 0.72,
    metalness: isGlass ? 0.75 : 0.12
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: isGlass ? 0x262e3d : 0x625e58,
    roughness: 0.65,
    metalness: isGlass ? 0.45 : 0.08
  });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2b303a, roughness: 0.88 });

  // Ground podium / lobby base
  const podiumH = Math.min(4.2, height * 0.22);
  const podium = new THREE.Mesh(new THREE.BoxGeometry(width * 1.06, podiumH, depth * 1.06), trimMat);
  podium.position.y = podiumH * 0.5;
  group.add(podium);

  // Main architectural shaft
  const shaftH = height - podiumH;
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(width, shaftH, depth), wallMat);
  shaft.position.y = podiumH + shaftH * 0.5;
  group.add(shaft);

  // Architectural cornice & rooftop parapet ledge
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(width * 1.05, 0.55, depth * 1.05), trimMat);
  cornice.position.y = height + 0.15;
  group.add(cornice);

  // Upper setback tier on taller high-rises
  let topY = height + 0.4;
  if (height > 24) {
    const tierH = 5.5 + Math.random() * 5;
    const tier = new THREE.Mesh(new THREE.BoxGeometry(width * 0.74, tierH, depth * 0.74), wallMat);
    tier.position.y = topY + tierH * 0.5;
    group.add(tier);
    topY += tierH;
  }

  // Rooftop mechanical penthouse & HVAC chiller units
  const mech = new THREE.Mesh(new THREE.BoxGeometry(width * 0.42, 2.2, depth * 0.42), roofMat);
  mech.position.set(width * 0.12, topY + 1.1, 0);
  group.add(mech);

  for (let i = 0; i < 2; i++) {
    const hvac = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 1.1), s.steelMat);
    hvac.position.set(-width * 0.22, topY + 0.48, (i - 0.5) * 2.0);
    group.add(hvac);
  }

  // Tall skyscraper red aviation warning spire
  if (height > 30) {
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 7.5, 6), s.steelMat);
    spire.position.set(width * 0.12, topY + 5.8, 0);
    group.add(spire);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff2233 })
    );
    beacon.position.set(width * 0.12, topY + 9.6, 0);
    group.add(beacon);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    glow.scale.set(2.4, 2.4, 1);
    glow.position.set(width * 0.12, topY + 9.6, 0);
    group.add(glow);
  }

  return group;
}

/**
 * Illuminated Monopole Highway Billboard facing straight ahead (no angle, never clips into buildings!)
 */
export function createHighwayBillboard(variant = 0, side = 1) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 10.6, 12), s.steelMat);
  pole.position.y = 5.3;
  group.add(pole);

  // Straight-facing billboard cantilevered inward over the sidewalk (outer edge stays well clear of building walls!)
  const boardOffsetX = -side * 1.0;

  const frame = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.0, 0.32), s.darkMetalMat);
  frame.position.set(boardOffsetX, 10.8, 0);
  group.add(frame);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(5.1, 2.7),
    new THREE.MeshStandardMaterial({
      map: s.billboardTexs[variant % s.billboardTexs.length],
      emissiveMap: s.billboardTexs[variant % s.billboardTexs.length],
      emissive: 0xffffff,
      emissiveIntensity: 0.55,
      roughness: 0.35
    })
  );
  face.position.set(boardOffsetX, 10.8, 0.18);
  group.add(face);

  // Maintenance catwalk & floodlights along bottom edge
  const walk = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.10, 0.72), s.steelMat);
  walk.position.set(boardOffsetX, 9.2, 0.42);
  group.add(walk);

  for (const fx of [-1.6, 0, 1.6]) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: s.whiteGlowTex, transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    glow.scale.set(1.8, 1.8, 1);
    glow.position.set(boardOffsetX + fx, 9.35, 0.78);
    group.add(glow);
  }

  return group;
}

/**
 * Realistic Concrete & Steel Highway Overpass Bridge spanning high above the 4-lane highway
 */
export function createHighwayOverpass(concreteMat) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  // Tapered concrete support piers outside the shoulders
  for (const sx of [-10.5, 10.5]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 3.8), concreteMat);
    pier.position.set(sx, 3.8, 0);
    group.add(pier);

    // Concrete abutment embankment slope further out
    const slope = new THREE.Mesh(new THREE.BoxGeometry(14, 7.4, 7.5), concreteMat);
    slope.position.set(sx + (sx > 0 ? 9 : -9), 3.7, 0);
    group.add(slope);
  }

  // Heavy steel I-beam girders spanning over the highway (clear height = 7.4m!)
  const girderMat = new THREE.MeshStandardMaterial({ color: 0x3b4450, roughness: 0.55, metalness: 0.65 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(38, 1.35, 7.6), girderMat);
  deck.position.set(0, 8.1, 0);
  deck.castShadow = true;
  group.add(deck);

  // Concrete bridge side parapets
  for (const bz of [-3.6, 3.6]) {
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(38, 1.15, 0.45), concreteMat);
    parapet.position.set(0, 9.25, bz);
    group.add(parapet);
  }

  // Overhead highway bridge lights
  for (const lx of [-11, 0, 11]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.5, 8), s.steelMat);
    pole.position.set(lx, 11.4, 3.5);
    group.add(pole);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: s.amberGlowTex, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    glow.scale.set(3.2, 3.2, 1);
    glow.position.set(lx, 13.6, 3.5);
    group.add(glow);
  }

  return group;
}

/**
 * Modular Concrete Jersey Barrier segment (allows real open gaps for optional city turns!)
 */
export function createJerseyBarrierSegment(concreteMat, length = 18) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, 0);
  shape.lineTo(0.34, 0);
  shape.lineTo(0.24, 0.34);
  shape.lineTo(0.14, 0.94);
  shape.lineTo(-0.14, 0.94);
  shape.lineTo(-0.24, 0.34);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false });
  geo.translate(0, 0, -length * 0.5);
  const mesh = new THREE.Mesh(geo, concreteMat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

/**
 * Real 3D Open-Road City Side Street Intersection (Optional Left/Right Turn!)
 * Features paved intersecting asphalt with crosswalks, glowing directional chevrons,
 * overhead street-name turn sign, and deep side-street streetlights.
 */
export function createSideStreetIntersection(side = 1, streetName = 'HARBOR BLVD') {
  const s = getSharedAssets();
  const group = new THREE.Group();

  // 1. Intersecting asphalt side-street road deck branching out from the expressway edge
  const streetLen = 82;
  const streetWidth = 15.6;
  const roadGeo = new THREE.PlaneGeometry(streetLen, streetWidth);
  // Flip UV horizontally when branching left so crosswalk stripes sit right at the highway entrance!
  if (side < 0) {
    const uv = roadGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setX(i, 1 - uv.getX(i));
    }
  }
  const roadMat = new THREE.MeshStandardMaterial({
    map: s.crossStreetTex,
    roughness: 0.72,
    metalness: 0.10
  });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(side * (7.2 + streetLen * 0.5), 0.055, 0);
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  // Subtle glowing cyan/amber asphalt turn guide strip on the entrance mouth
  const guideMat = new THREE.MeshBasicMaterial({
    map: side > 0 ? s.chevronRightTex : s.chevronLeftTex,
    transparent: true,
    opacity: 0.9
  });
  const roadArrow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.2), guideMat);
  roadArrow.rotation.x = -Math.PI / 2;
  roadArrow.position.set(side * 9.8, 0.07, 0);
  group.add(roadArrow);

  // 2. Reflective Corner Chevron Warning Sign Posts at far corner of the turn
  const chevronMat = new THREE.MeshStandardMaterial({
    map: side > 0 ? s.chevronRightTex : s.chevronLeftTex,
    emissiveMap: side > 0 ? s.chevronRightTex : s.chevronLeftTex,
    emissive: 0xffcc44,
    emissiveIntensity: 0.45,
    roughness: 0.35
  });
  const chevronPost = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 3.0, 8), s.steelMat);
  chevronPost.position.set(side * 8.4, 1.5, -8.4);
  group.add(chevronPost);

  const chevronBoard = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.25, 0.12), chevronMat);
  chevronBoard.position.set(side * 8.4, 2.55, -8.4);
  group.add(chevronBoard);

  // 3. Illuminated Green Street-Name Sign Post flagging the optional turn ahead
  const signPole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 6.2, 10), s.steelMat);
  signPole.position.set(side * 8.6, 3.1, 8.2);
  group.add(signPole);

  const arrowLabel = side > 0 ? `${streetName} ▶` : `◀ ${streetName}`;
  const signTex = createSignTexture('OPTIONAL TURN', arrowLabel, '#0c5231', '#ffdf70');
  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.85, 0.16),
    new THREE.MeshStandardMaterial({
      map: signTex,
      emissiveMap: signTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.32,
      roughness: 0.35
    })
  );
  signBoard.position.set(side * 8.6, 5.4, 8.2);
  group.add(signBoard);

  // 4. Side-street lamps marching deep down the open turn street
  for (let d = 18; d <= 68; d += 22) {
    const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 7.6, 8), s.steelMat);
    lampPost.position.set(side * d, 3.8, -8.5);
    group.add(lampPost);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: s.amberGlowTex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    glow.scale.set(3.8, 3.8, 1);
    glow.position.set(side * d, 7.4, -7.8);
    group.add(glow);
  }

  return group;
}

/**
 * Shiny 3D Collectible Gold Coin with raised rim (shared geometry & PBR metallic gold material for 60 FPS!)
 */
export function createCoinMesh() {
  const s = getSharedAssets();
  if (!s.coinBodyGeo) {
    s.coinBodyGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.11, 18);
    s.coinBodyGeo.rotateX(Math.PI / 2);
    s.coinRimGeo = new THREE.TorusGeometry(0.44, 0.055, 8, 18);
    s.coinEmblemGeo = new THREE.OctahedronGeometry(0.16, 0);
    s.coinEmblemGeo.scale(0.85, 1.15, 0.45);
    s.coinGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xffc824,
      emissive: 0x6b4400,
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.94,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06
    });
    s.coinRimMat = new THREE.MeshStandardMaterial({
      color: 0xffe478,
      emissive: 0x553600,
      roughness: 0.18,
      metalness: 0.96
    });
  }

  const group = new THREE.Group();
  const disc = new THREE.Mesh(s.coinBodyGeo, s.coinGoldMat);
  group.add(disc);

  const rim = new THREE.Mesh(s.coinRimGeo, s.coinRimMat);
  group.add(rim);

  const emblem = new THREE.Mesh(s.coinEmblemGeo, s.coinRimMat);
  group.add(emblem);

  return group;
}

/**
 * Hyper-Realistic M1A2 Abrams Main Battle Tank (Wanted Level 2+):
 * Sculpted sloped composite armor hull (ExtrudeGeometry silhouette), riveted PBR armor + bump map,
 * articulated textured caterpillar treads + 7 dual-rimmed road wheels per side, bolted ERA armor tiles,
 * twin 4-tube smoke grenade launchers, roof .50-cal M2 commander MG, thermal CITV optics & 120mm cannon!
 */
export function createTankUnit() {
  const s = getSharedAssets();
  const root = new THREE.Group();

  const armorMat = new THREE.MeshStandardMaterial({
    map: s.tankArmorMaps.map,
    bumpMap: s.tankArmorMaps.bumpMap,
    bumpScale: 0.06,
    roughness: 0.72,
    metalness: 0.34
  });
  const darkArmorMat = new THREE.MeshStandardMaterial({
    color: 0x2c3426,
    bumpMap: s.tankArmorMaps.bumpMap,
    bumpScale: 0.04,
    roughness: 0.76,
    metalness: 0.42
  });
  const trackTex = s.tankTrackTex.clone();
  trackTex.needsUpdate = true;
  const trackMat = new THREE.MeshStandardMaterial({
    map: trackTex,
    roughness: 0.90,
    metalness: 0.28
  });
  const armyPlateMat = new THREE.MeshStandardMaterial({ map: s.armyDecalTex, roughness: 0.55 });
  const hlMat = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffd888, emissiveIntensity: 5.0 });
  const opticsMat = new THREE.MeshStandardMaterial({ color: 0x22ffaa, emissive: 0x10e088, emissiveIntensity: 3.5 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff1e2d, emissive: 0xff1022, emissiveIntensity: 3.2 });

  root.add(createContactShadow(4.2, 6.9, 0.92));

  // --- 1. SCULPTED SLOPED COMPOSITE ARMOR HULL (True stealth-angled Abrams side profile!) ---
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-2.85, 0.72); // Lower front belly beak
  hullShape.lineTo(-3.12, 0.98); // Sharp prow nose
  hullShape.lineTo(-1.85, 1.38); // Long sloped upper glacis plate
  hullShape.lineTo(2.45, 1.40);  // Flat armored engine deck
  hullShape.lineTo(2.92, 1.16);  // Angled rear exhaust grill
  hullShape.lineTo(2.75, 0.54);  // Rear hull lower bevel
  hullShape.lineTo(-2.42, 0.50); // Belly pan
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 2.32,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2
  });
  // ExtrudeGeometry builds in XY (x = front-to-back, y = up) and extrudes along +Z; rotate so -X -> -Z (front)
  hullGeo.translate(0, 0, -1.16);
  hullGeo.rotateY(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, armorMat);
  hull.castShadow = true;
  hull.receiveShadow = true;
  root.add(hull);

  // Rear turbine exhaust louver grilles & armored red blackout taillights
  const louver = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.42, 0.16), s.darkMetalMat);
  louver.position.set(0, 0.94, 2.84);
  root.add(louver);
  for (const tx of [-1.05, 1.05]) {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.08), tailMat);
    tl.position.set(tx, 1.18, 2.86);
    root.add(tl);
    // Heavy steel front towing shackles on glacis prow
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 6, 12), s.steelMat);
    shackle.position.set(tx * 0.85, 0.86, -3.12);
    root.add(shackle);
  }

  // Twin armored track assemblies, articulated treads, 7 road wheels & bolted ERA side skirts
  const wheels = [];
  for (const side of [-1, 1]) {
    const tx = side * 1.44;

    // Articulated rubber/steel continuous track belt shape
    const beltShape = new THREE.Shape();
    beltShape.moveTo(-2.72, 0.68);
    beltShape.lineTo(-2.22, 0.06);
    beltShape.lineTo(2.26, 0.06);
    beltShape.lineTo(2.74, 0.66);
    beltShape.lineTo(2.42, 1.02);
    beltShape.lineTo(-2.42, 1.02);
    beltShape.closePath();
    const beltGeo = new THREE.ExtrudeGeometry(beltShape, { depth: 0.66, bevelEnabled: false });
    beltGeo.translate(0, 0, -0.33);
    beltGeo.rotateY(-Math.PI / 2);
    const trackBelt = new THREE.Mesh(beltGeo, trackMat);
    trackBelt.position.x = tx;
    trackBelt.castShadow = true;
    root.add(trackBelt);

    // Front idler & rear toothed drive sprockets
    for (const tz of [-2.48, 2.48]) {
      const sprocket = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.70, 14), darkArmorMat);
      sprocket.rotation.z = Math.PI / 2;
      sprocket.position.set(tx, 0.64, tz);
      root.add(sprocket);
      wheels.push(sprocket);
    }

    // 7 dual-rimmed armored road wheels visible beneath ballistic skirts
    for (let i = 0; i < 7; i++) {
      const wz = -2.02 + i * 0.67;
      const rw = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.72, 14), darkArmorMat);
      rw.rotation.z = Math.PI / 2;
      rw.position.set(tx, 0.34, wz);
      root.add(rw);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.75, 10), armorMat);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(tx, 0.34, wz);
      root.add(hub);
      wheels.push(rw);
    }

    // Heavy ballistic side armor skirt + 6 bolted ERA Reactive Armor brick tiles!
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.60, 5.55), armorMat);
    skirt.position.set(side * 1.79, 0.86, 0);
    skirt.castShadow = true;
    root.add(skirt);

    for (let b = 0; b < 6; b++) {
      const era = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.44, 0.72), darkArmorMat);
      era.position.set(side * 1.88, 0.86, -2.05 + b * 0.82);
      root.add(era);
    }

    // Front mudguard fender & armored brush-guarded headlight
    const fender = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.10, 0.95), armorMat);
    fender.position.set(tx, 1.12, -2.62);
    fender.rotation.x = 0.22;
    root.add(fender);

    const hlHousing = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.20, 0.22), darkArmorMat);
    hlHousing.position.set(side * 1.24, 1.24, -2.68);
    root.add(hlHousing);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.04), hlMat);
    bulb.position.set(side * 1.24, 1.24, -2.80);
    root.add(bulb);

    // Crisp U.S. Army side plate
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.42), armyPlateMat);
    decal.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    decal.position.set(side * 1.94, 0.88, 0.0);
    root.add(decal);
  }

  // --- 2. SCULPTED ANGULAR WEDGE TURRET, SMOKE LAUNCHERS, M2 .50-CAL MG & 120MM CANNON ---
  const turret = new THREE.Group();
  turret.position.set(0, 1.40, -0.18);

  // True faceted Abrams wedge turret planform (ExtrudeGeometry vertically!)
  const tShape = new THREE.Shape();
  tShape.moveTo(-0.78, -1.68); // Front mantlet face left
  tShape.lineTo(0.78, -1.68);  // Front mantlet face right
  tShape.lineTo(1.36, -0.62);  // Sloped right composite cheek
  tShape.lineTo(1.24, 2.08);   // Right rear ammo bustle
  tShape.lineTo(-1.24, 2.08);  // Left rear ammo bustle
  tShape.lineTo(-1.36, -0.62); // Sloped left composite cheek
  tShape.closePath();

  const tGeo = new THREE.ExtrudeGeometry(tShape, {
    depth: 0.76,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 2
  });
  tGeo.rotateX(Math.PI / 2);
  tGeo.translate(0, 0.78, 0);
  const turretBody = new THREE.Mesh(tGeo, armorMat);
  turretBody.castShadow = true;
  turret.add(turretBody);

  // Rear tubular steel turret stowage rack + twin whip antennas
  const bustleRack = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.36, 0.65), darkArmorMat);
  bustleRack.position.set(0, 0.56, 2.38);
  turret.add(bustleRack);
  for (const ax of [-0.98, 0.98]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.024, 2.25, 6), s.darkMetalMat);
    ant.position.set(ax, 1.85, 1.85);
    ant.rotation.x = 0.16;
    turret.add(ant);
  }

  // Twin 4-tube armored smoke grenade dischargers angled on both turret cheeks!
  for (const side of [-1, 1]) {
    const pod = new THREE.Group();
    pod.position.set(side * 1.32, 0.52, -0.82);
    pod.rotation.set(-0.42, side * -0.45, 0);
    for (let g = 0; g < 4; g++) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.34, 8), darkArmorMat);
      tube.rotation.x = Math.PI / 2;
      tube.position.set((g - 1.5) * 0.095, 0, 0);
      pod.add(tube);
    }
    turret.add(pod);
  }

  // Commander armored cupola hatch + roof-mounted .50-cal M2 heavy machine gun!
  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.24, 14), darkArmorMat);
  cupola.position.set(0.56, 0.94, 0.28);
  turret.add(cupola);
  const mgReceiver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.52), s.darkMetalMat);
  mgReceiver.position.set(0.56, 1.24, 0.08);
  turret.add(mgReceiver);
  const mgBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.95, 8), s.darkMetalMat);
  mgBarrel.rotation.x = Math.PI / 2;
  mgBarrel.position.set(0.56, 1.26, -0.62);
  turret.add(mgBarrel);

  // Gunner CITV emerald thermal targeting optics turret
  const citv = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.32, 12), darkArmorMat);
  citv.position.set(-0.58, 0.98, -0.48);
  turret.add(citv);
  const citvGlass = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, 0.04), opticsMat);
  citvGlass.position.set(-0.58, 1.00, -0.70);
  turret.add(citvGlass);

  // Armored cannon mantlet + tapered 120mm smoothbore barrel + thermal sleeve + bore evacuator!
  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.52, 0.62), darkArmorMat);
  mantlet.position.set(0, 0.42, -1.78);
  turret.add(mantlet);

  const barrelRear = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 1.85, 16), armorMat);
  barrelRear.rotation.x = Math.PI / 2;
  barrelRear.position.set(0, 0.44, -2.85);
  barrelRear.castShadow = true;
  turret.add(barrelRear);

  const boreEvac = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.78, 16), darkArmorMat);
  boreEvac.rotation.x = Math.PI / 2;
  boreEvac.position.set(0, 0.44, -3.72);
  turret.add(boreEvac);

  const barrelFront = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.098, 2.35, 16), darkArmorMat);
  barrelFront.rotation.x = Math.PI / 2;
  barrelFront.position.set(0, 0.44, -5.05);
  barrelFront.castShadow = true;
  turret.add(barrelFront);

  const muzzleRef = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.092, 0.18, 14), s.steelMat);
  muzzleRef.rotation.x = Math.PI / 2;
  muzzleRef.position.set(0, 0.44, -6.22);
  turret.add(muzzleRef);

  root.add(turret);

  root.userData = { wheels, turret, trackTex };
  return root;
}

/**
 * Hyper-Realistic Tactical Police Aviation Helicopter (Bell 429 / Black Hawk hybrid — Wanted Level 3+):
 * Lofted sculpted fuselage with riveted brushed aircraft aluminum skin, recessed multi-pane cockpit glass,
 * twin jet turbine exhausts, chin FLIR thermal gimbal + Nightsun volumetric searchlight,
 * articulated swashplate 4-blade main rotor + shrouded Fenestron tail rotor & aviation strobes!
 */
export function createHelicopterUnit(isCivilian = false) {
  const s = getSharedAssets();
  const root = new THREE.Group();

  const skinMat = isCivilian
    ? new THREE.MeshPhysicalMaterial({
      color: 0xb8162c,
      roughness: 0.16,
      metalness: 0.78,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    })
    : new THREE.MeshPhysicalMaterial({
      map: s.heliSkinTex,
      roughness: 0.26,
      metalness: 0.68,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12
    });
  const darkAirMat = new THREE.MeshStandardMaterial({ color: 0x111722, roughness: 0.42, metalness: 0.65 });
  const airPlateMat = isCivilian
    ? new THREE.MeshStandardMaterial({ color: 0xffcf38, roughness: 0.22, metalness: 0.88 })
    : new THREE.MeshStandardMaterial({ map: s.airDecalTex, roughness: 0.35 });

  // --- 1. LOFTED SCULPTED AIRCRAFT FUSELAGE (True streamlined nose -> cabin -> tapered tail!) ---
  const heliLen = 6.8;
  const heliProfile = (u) => {
    const nose = smoothstep(0.0, 0.24, u);
    const rearTaper = 1.0 - 0.62 * smoothstep(0.62, 1.0, u);
    const halfW = (0.36 + 1.02 * nose) * rearTaper;
    const bottomY = -1.05 + 0.55 * (1 - nose) + 0.82 * smoothstep(0.62, 1.0, u);
    const topY = 0.22 + 0.96 * smoothstep(0.06, 0.34, u) - 0.38 * smoothstep(0.68, 1.0, u);
    return { bottomY, topY, halfW, crown: 0.14, tumble: 0.18, doorSculpt: 0 };
  };
  const fuselageMesh = new THREE.Mesh(
    createLoftedCarBodyGeometry({ length: heliLen, uSegs: 36, vSegs: 28, profileFn: heliProfile }),
    skinMat
  );
  fuselageMesh.castShadow = true;
  root.add(fuselageMesh);

  // Wrap-around recessed tinted armored cockpit windshield & side cabin windows
  const cockpitGlass = new THREE.Mesh(
    createCurvedCanopyGeometries({
      zStart: -2.92,
      zEnd: -0.35,
      baseYFn: (u) => -0.18 + 0.14 * u,
      peakYFn: (u) => 0.32 + 0.86 * smoothstep(0.0, 0.68, u),
      halfWFn: (u) => 0.74 + 0.56 * smoothstep(0.0, 0.55, u),
      roofUStart: 0.72,
      roofUEnd: 0.98
    }).glassGeo,
    s.glassMat
  );
  root.add(cockpitGlass);

  // Side sliding tactical cabin windows + AIR-1 police aviation door plates + boarding step rails
  for (const side of [-1, 1]) {
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 1.65), s.glassMat);
    sideWin.position.set(side * 1.32, 0.36, 0.45);
    root.add(sideWin);

    const airPlate = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.42), airPlateMat);
    airPlate.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    airPlate.position.set(side * 1.35, -0.32, 0.55);
    root.add(airPlate);

    // Twin jet turbine engine cowling pods with metallic intakes & heat-shield exhaust nozzles!
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 2.55, 14), darkAirMat);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(side * 0.52, 1.32, 0.55);
    root.add(pod);
    const intakeLip = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 8, 16), s.chromeMat);
    intakeLip.position.set(side * 0.52, 1.32, -0.72);
    root.add(intakeLip);
    const exhaustNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.52, 12), s.steelMat);
    exhaustNozzle.rotation.x = Math.PI / 2;
    exhaustNozzle.position.set(side * 0.52, 1.32, 2.02);
    root.add(exhaustNozzle);

    // Heavy tubular landing skids + angled dampers + step bar
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 4.95, 10), s.steelMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(side * 1.56, -1.78, -0.15);
    root.add(skid);
    const skidTip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.68, 8), s.steelMat);
    skidTip.position.set(side * 1.56, -1.62, -2.85);
    skidTip.rotation.x = 1.05;
    root.add(skidTip);
    for (const sz of [-1.25, 1.05]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.25, 8), s.steelMat);
      strut.position.set(side * 1.24, -1.24, sz);
      strut.rotation.z = side * 0.46;
      root.add(strut);
    }
  }

  // Tapered tail boom, horizontal stabilizer with endplate winglets & swept vertical tail fin!
  const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.56, 6.2, 14), skinMat);
  tailBoom.rotation.x = Math.PI / 2;
  tailBoom.position.set(0, 0.42, 5.85);
  root.add(tailBoom);

  const horizStab = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.10, 0.62), darkAirMat);
  horizStab.position.set(0, 0.46, 7.15);
  root.add(horizStab);
  for (const wx of [-1.42, 1.42]) {
    const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.56), skinMat);
    winglet.position.set(wx, 0.52, 7.15);
    root.add(winglet);
  }

  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.25, 1.38), skinMat);
  tailFin.position.set(0, 1.18, 8.85);
  tailFin.rotation.x = 0.28;
  root.add(tailFin);

  // Shrouded Fenestron-style tail rotor housing + spinning 4-blade tail rotor!
  const shroud = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.14, 10, 20), darkAirMat);
  shroud.rotation.y = Math.PI / 2;
  shroud.position.set(0.02, 0.92, 8.85);
  root.add(shroud);

  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.08, 0.92, 8.85);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.38, metalness: 0.65 });
  for (let i = 0; i < 4; i++) {
    const tb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.18, 0.14), bladeMat);
    tb.rotation.x = (i / 4) * Math.PI * 2;
    tailRotor.add(tb);
  }
  root.add(tailRotor);

  // --- 2. ARTICULATED SWASHPLATE 4-BLADE MAIN ROTOR ---
  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 2.18, 0.20);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.22, 0.78, 12), s.steelMat);
  mast.position.y = -0.32;
  mainRotor.add(mast);
  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.24, 14), darkAirMat);
  mainRotor.add(hubCap);

  const tipWarnMat = new THREE.MeshStandardMaterial({ color: 0xffcf38, emissive: 0x443200, roughness: 0.4 });
  for (let i = 0; i < 4; i++) {
    const bladeHolder = new THREE.Group();
    bladeHolder.rotation.y = (i / 4) * Math.PI * 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.042, 6.2), bladeMat);
    blade.position.z = 3.25;
    bladeHolder.add(blade);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.046, 0.55), tipWarnMat);
    tip.position.z = 6.08;
    bladeHolder.add(tip);
    mainRotor.add(bladeHolder);
  }
  const blurDisc = new THREE.Mesh(
    new THREE.RingGeometry(0.8, 6.35, 32),
    new THREE.MeshBasicMaterial({ color: 0x9bb2cf, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
  );
  blurDisc.rotation.x = -Math.PI / 2;
  mainRotor.add(blurDisc);
  root.add(mainRotor);

  // Chin FLIR thermal camera sphere + navigation lights & flashing aviation strobes
  const flirBall = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 12), darkAirMat);
  flirBall.position.set(-0.42, -1.02, -2.55);
  root.add(flirBall);
  const flirLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0x142838, metalness: 0.95, roughness: 0.05 })
  );
  flirLens.position.set(-0.42, -1.04, -2.90);
  flirLens.rotation.y = Math.PI;
  root.add(flirLens);

  const redBeaconMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xff1133, emissiveIntensity: 6 });
  const blueBeaconMat = new THREE.MeshStandardMaterial({ color: 0x1e88ff, emissive: 0x1177ff, emissiveIntensity: 6 });
  const redGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  redGlow.scale.set(4.8, 4.8, 1);
  redGlow.position.set(-1.42, -0.55, -0.3);
  redGlow.visible = !isCivilian;
  root.add(redGlow);
  const blueGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.blueGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  blueGlow.scale.set(4.8, 4.8, 1);
  blueGlow.position.set(1.42, -0.55, -0.3);
  blueGlow.visible = !isCivilian;
  root.add(blueGlow);

  // Nightsun gimbal searchlight & crisp volumetric spotlight beam
  const searchHub = new THREE.Group();
  searchHub.position.set(0.45, -1.05, -2.35);
  const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.45, 12), darkAirMat);
  lampHousing.rotation.x = Math.PI / 2;
  searchHub.add(lampHousing);
  const lampOrb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  lampOrb.position.z = 0.22;
  searchHub.add(lampOrb);

  const coneGeo = new THREE.ConeGeometry(4.4, 28, 20, 1, true);
  coneGeo.translate(0, -14, 0);
  coneGeo.rotateX(Math.PI / 2);
  const searchCone = new THREE.Mesh(
    coneGeo,
    new THREE.MeshBasicMaterial({
      color: 0xe6f5ff,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  searchCone.visible = !isCivilian;
  searchHub.add(searchCone);
  root.add(searchHub);

  // Bright ground searchlight disc tracking the getaway car on the asphalt
  const groundSpot = new THREE.Mesh(
    new THREE.PlaneGeometry(11.5, 11.5),
    new THREE.MeshBasicMaterial({
      map: s.whiteGlowTex,
      color: 0xe0f4ff,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  groundSpot.rotation.x = -Math.PI / 2;
  groundSpot.position.y = 0.045;
  groundSpot.visible = false;

  root.userData = {
    mainRotor,
    tailRotor,
    searchHub,
    groundSpot,
    redBeaconMat,
    blueBeaconMat,
    redGlow,
    blueGlow
  };
  return root;
}

/**
 * Hyper-Realistic FBI Tactical Matte-Black Armored SUV (Suburban/Escalade Interceptor — Wanted Level 4+):
 * Taut lofted armored SUV hull, flared wheel arches, slatted front grille, heavy tubular PIT push-bumper,
 * flush recessed headlights & side mirrors, roof comm rails + federal antennas, US-GOV plate & hidden LED strobes!
 */
export function createFbiSuvUnit() {
  const s = getSharedAssets();
  const root = new THREE.Group();

  const matteBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0e14,
    roughness: 0.36,
    metalness: 0.56,
    clearcoat: 0.48,
    clearcoatRoughness: 0.22
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1b202b, roughness: 0.45, metalness: 0.65 });
  const fbiPlateMat = new THREE.MeshStandardMaterial({ map: s.fbiDecalTex, roughness: 0.32, metalness: 0.38 });

  root.add(createContactShadow(3.2, 5.8, 0.90));

  const suvLength = 5.08;
  const suvProfileFn = (u) => {
    const noseTaper = smoothstep(0.0, 0.09, u);
    const tailTaper = 1.0 - 0.04 * smoothstep(0.92, 1.0, u);
    const archF = 0.05 * gaussian(u, 0.20, 0.08);
    const archR = 0.055 * gaussian(u, 0.78, 0.09);
    const halfW = (0.94 + 0.11 * noseTaper + archF + archR) * tailTaper;

    const bottomY = 0.34;
    const hoodRise = 0.34 * smoothstep(0.0, 0.16, u);
    const topY = 0.78 + hoodRise;
    return { bottomY, topY, halfW, crown: 0.025, tumble: 0.06, doorSculpt: 0.018 * gaussian(u, 0.5, 0.16) };
  };

  const bodyMesh = new THREE.Mesh(
    createLoftedCarBodyGeometry({ length: suvLength, uSegs: 46, vSegs: 34, profileFn: suvProfileFn }),
    matteBlackMat
  );
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  root.add(bodyMesh);

  // Sculpted fender wheel-arch flares & side running boards
  for (const [fx, fz] of [
    [-1.06, -1.52],
    [1.06, -1.52],
    [-1.07, 1.48],
    [1.07, 1.48]
  ]) {
    const lip = createWheelArchLip(0.47, 0.048, trimMat);
    lip.position.set(fx, 0.44, fz);
    root.add(lip);
  }
  for (const side of [-1, 1]) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 2.25), trimMat);
    board.position.set(side * 1.06, 0.32, 0.0);
    root.add(board);
  }

  // Tall armored SUV greenhouse canopy, flat roof, tactical roof rails & federal comm whip antennas
  const { glassGeo, roofGeo } = createCurvedCanopyGeometries({
    zStart: -1.05,
    zEnd: 2.34,
    baseYFn: () => 1.08,
    peakYFn: (u) => {
      const rise = smoothstep(0.0, 0.22, u);
      const fall = 1.0 - smoothstep(0.86, 1.0, u);
      return 1.08 + 0.76 * rise * fall + 0.03 * Math.sin(u * Math.PI);
    },
    halfWFn: (u) => 0.93 * Math.pow(Math.sin(u * Math.PI), 0.22) + 0.05,
    roofUStart: 0.18,
    roofUEnd: 0.90
  });
  root.add(new THREE.Mesh(glassGeo, s.glassMat));
  const roof = new THREE.Mesh(roofGeo, matteBlackMat);
  roof.castShadow = true;
  root.add(roof);

  for (const rx of [-0.66, 0.66]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 2.25), s.darkMetalMat);
    rail.position.set(rx, 1.88, 0.75);
    root.add(rail);
  }
  for (const [ax, az, h] of [
    [0, 1.45, 0.95],
    [-0.38, 1.78, 0.72]
  ]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.018, h, 6), s.steelMat);
    ant.position.set(ax, 1.85 + h * 0.5, az);
    root.add(ant);
  }

  // Flush mirrors, recessed LED headlights with dark bezels & FBI door markings
  const hlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xeaf4ff, emissiveIntensity: 5.2 });
  for (const side of [-1, 1]) {
    const mirror = createCurvedSideMirror(side, matteBlackMat);
    mirror.position.copy(sampleLoftedBodyPoint(suvLength, suvProfileFn, 0.36, side > 0 ? Math.PI * 0.68 : Math.PI * 1.32, 0.03));
    root.add(mirror);

    const hlCurve = new THREE.CatmullRomCurve3([
      sampleLoftedBodyPoint(suvLength, suvProfileFn, 0.028, side > 0 ? Math.PI * 0.80 : Math.PI * 1.20, 0.012),
      sampleLoftedBodyPoint(suvLength, suvProfileFn, 0.052, side > 0 ? Math.PI * 0.68 : Math.PI * 1.32, 0.010),
      sampleLoftedBodyPoint(suvLength, suvProfileFn, 0.090, side > 0 ? Math.PI * 0.60 : Math.PI * 1.40, 0.010)
    ]);
    const bezel = new THREE.Mesh(new THREE.TubeGeometry(hlCurve, 10, 0.062, 8, false), s.darkMetalMat);
    bezel.position.z += 0.016;
    root.add(bezel);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(hlCurve, 10, 0.042, 8, false), hlMat));

    const doorBadge = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.48), fbiPlateMat);
    doorBadge.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    doorBadge.position.set(side * 1.045, 0.84, 0.12);
    root.add(doorBadge);
  }

  // Blacked-out horizontal slatted SUV grille + heavy tubular steel PIT-maneuver push-bumper!
  for (let g = 0; g < 4; g++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.045, 0.08), s.darkMetalMat);
    slat.position.set(0, 0.66 + g * 0.09, -2.53);
    root.add(slat);
  }
  for (const by of [0.58, 0.92]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1.56, 10), s.darkMetalMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, by, -2.65);
    root.add(bar);
  }
  for (const bx of [-0.48, 0.48]) {
    const upright = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.66, 0.18), s.darkMetalMat);
    upright.position.set(bx, 0.74, -2.62);
    root.add(upright);
  }

  // Rear FBI emblem, US-GOV license plate, glowing red LED taillight blade & quad exhaust tips!
  const rearBadge = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.34), fbiPlateMat);
  rearBadge.position.set(0, 0.96, 2.55);
  root.add(rearBadge);
  const fbiPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.21), new THREE.MeshStandardMaterial({ map: s.fbiPlateTex, roughness: 0.4 }));
  fbiPlate.position.set(0, 0.64, 2.55);
  root.add(fbiPlate);
  const tailBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 0.12, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xff1932, emissive: 0xff162e, emissiveIntensity: 3.8 })
  );
  tailBar.position.set(0, 1.18, 2.52);
  root.add(tailBar);
  for (const ex of [-0.66, -0.52, 0.52, 0.66]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.20, 10), s.chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.36, 2.52);
    root.add(pipe);
  }

  // Hidden flashing FBI red/blue windshield visor & grille LED strobes
  const redBeaconMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xff1133, emissiveIntensity: 6.5 });
  const blueBeaconMat = new THREE.MeshStandardMaterial({ color: 0x1e88ff, emissive: 0x1177ff, emissiveIntensity: 6.5 });
  const visorRed = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.10), redBeaconMat);
  visorRed.position.set(-0.34, 1.72, -0.58);
  root.add(visorRed);
  const visorBlue = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.10), blueBeaconMat);
  visorBlue.position.set(0.34, 1.72, -0.58);
  root.add(visorBlue);
  const gRed = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.08), redBeaconMat);
  gRed.position.set(-0.28, 0.88, -2.69);
  root.add(gRed);
  const gBlue = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.08), blueBeaconMat);
  gBlue.position.set(0.28, 0.88, -2.69);
  root.add(gBlue);

  const redGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  redGlow.scale.set(3.6, 3.6, 1);
  redGlow.position.set(-0.36, 1.82, -0.62);
  root.add(redGlow);
  const blueGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.blueGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  blueGlow.scale.set(3.6, 3.6, 1);
  blueGlow.position.set(0.36, 1.82, -0.62);
  root.add(blueGlow);

  // Heavy blacked-out tactical SUV alloy wheels
  const darkRim = new THREE.MeshStandardMaterial({ color: 0x222732, roughness: 0.22, metalness: 0.88 });
  const wheels = [];
  for (const [wx, wz, isLeft] of [
    [-1.05, -1.52, true],
    [1.05, -1.52, false],
    [-1.06, 1.48, true],
    [1.06, 1.48, false]
  ]) {
    const w = createRealisticWheel(0.42, 0.32, isLeft, darkRim, s.caliperMat);
    w.position.set(wx, 0.42, wz);
    root.add(w);
    wheels.push(w);
  }

  root.userData = { wheels, redBeaconMat, blueBeaconMat, redGlow, blueGlow };
  return root;
}

/**
 * Hyper-Realistic Lenco BearCat Armored SWAT Tactical Truck (Wanted Level 5 MAX HEAT!):
 * Faceted ballistic-steel ExtrudeGeometry APC silhouette, riveted navy armor texture,
 * framed bulletproof windshield + armored gunport slits, roof 360-degree gunner turret shield,
 * steel running boards, wedge battering-ram bumper & heavy deep-tread armored tires!
 */
export function createSwatTruckUnit() {
  const s = getSharedAssets();
  const root = new THREE.Group();

  const swatMat = new THREE.MeshStandardMaterial({
    map: s.swatArmorTex,
    roughness: 0.56,
    metalness: 0.46
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1a202b, roughness: 0.48, metalness: 0.72 });
  const swatPlateMat = new THREE.MeshStandardMaterial({ map: s.swatDecalTex, roughness: 0.38 });
  const hlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe6f3ff, emissiveIntensity: 5.2 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff1e30, emissive: 0xff1428, emissiveIntensity: 3.6 });

  root.add(createContactShadow(3.5, 6.4, 0.92));

  // Faceted Lenco BearCat armored side silhouette (sloped hood -> angled windshield -> flat roof!)
  const apcShape = new THREE.Shape();
  apcShape.moveTo(-2.98, 0.58); // Lower front skid nose
  apcShape.lineTo(-3.04, 1.18); // Vertical front grille face
  apcShape.lineTo(-1.72, 1.48); // Sloped armored engine hood
  apcShape.lineTo(-1.26, 2.34); // Angled ballistic windshield pillar
  apcShape.lineTo(2.74, 2.34);  // Flat armored troop roof
  apcShape.lineTo(2.86, 0.58);  // Rear vertical troop doors
  apcShape.closePath();

  const apcGeo = new THREE.ExtrudeGeometry(apcShape, {
    depth: 2.32,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2
  });
  apcGeo.translate(0, 0, -1.16);
  apcGeo.rotateY(-Math.PI / 2);
  const apcBody = new THREE.Mesh(apcGeo, swatMat);
  apcBody.castShadow = true;
  apcBody.receiveShadow = true;
  root.add(apcBody);

  // Armored recessed ballistic split windshield + steel divider mullion
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.62, 0.14), darkSteelMat);
  winFrame.position.set(0, 1.92, -1.52);
  winFrame.rotation.x = -0.49;
  root.add(winFrame);
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.48, 0.16), s.glassMat);
  windshield.position.set(0, 1.92, -1.53);
  windshield.rotation.x = -0.49;
  root.add(windshield);
  const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.52, 0.18), darkSteelMat);
  mullion.position.set(0, 1.92, -1.54);
  mullion.rotation.x = -0.49;
  root.add(mullion);

  // Heavy wedge battering-ram front bumper, tow hooks, slotted armored grille & brush-guarded headlights
  const ram = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.48, 0.42), darkSteelMat);
  ram.position.set(0, 0.72, -3.14);
  root.add(ram);
  for (let g = 0; g < 4; g++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.05, 0.08), darkSteelMat);
    bar.position.set(0, 0.92 + g * 0.09, -3.09);
    root.add(bar);
  }
  for (const hx of [-0.90, 0.90]) {
    const hlBezel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.08), darkSteelMat);
    hlBezel.position.set(hx, 1.06, -3.08);
    root.add(hlBezel);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.04), hlMat);
    hl.position.set(hx, 1.06, -3.13);
    root.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.08), tailMat);
    tl.position.set(hx, 1.12, 2.92);
    root.add(tl);
  }

  // Side ballistic viewport windows, gunports, steel running boards, grab rails & SWAT livery!
  for (const side of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 0.68), swatPlateMat);
    plate.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    plate.position.set(side * 1.23, 1.24, 0.72);
    root.add(plate);

    // 3 recessed armored ballistic side windows + circular steel gunports underneath
    for (const wz of [-0.65, 0.45, 1.55]) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.62), s.glassMat);
      sw.position.set(side * 1.21, 1.92, wz);
      root.add(sw);
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 8), darkSteelMat);
      port.rotation.z = Math.PI / 2;
      port.position.set(side * 1.23, 1.62, wz);
      root.add(port);
    }

    // Steel tactical troop running board + vertical grab handles
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 2.65), darkSteelMat);
    step.position.set(side * 1.32, 0.56, 0.25);
    root.add(step);

    // Flush armored side mirror
    const mir = createCurvedSideMirror(side, darkSteelMat);
    mir.position.set(side * 1.20, 1.65, -1.15);
    root.add(mir);
  }

  // Rear SWAT door sign & roof armored 360-degree gunner hatch + ballistic shield!
  const rearSwat = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.46), swatPlateMat);
  rearSwat.position.set(0, 1.75, 2.93);
  root.add(rearSwat);

  const hatchRing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.22, 16), darkSteelMat);
  hatchRing.position.set(0, 2.48, 0.45);
  root.add(hatchRing);
  const shieldFront = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.48, 0.09), swatMat);
  shieldFront.position.set(0, 2.74, -0.08);
  shieldFront.rotation.x = -0.22;
  root.add(shieldFront);

  // Full-width LED tactical lightbar & flashing glow sprites
  const redBeaconMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xff1133, emissiveIntensity: 6.5 });
  const blueBeaconMat = new THREE.MeshStandardMaterial({ color: 0x1e88ff, emissive: 0x1177ff, emissiveIntensity: 6.5 });
  const barHousing = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.26), darkSteelMat);
  barHousing.position.set(0, 2.44, -1.06);
  root.add(barHousing);
  const barRed = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.28), redBeaconMat);
  barRed.position.set(-0.48, 2.46, -1.06);
  root.add(barRed);
  const barBlue = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.28), blueBeaconMat);
  barBlue.position.set(0.48, 2.46, -1.06);
  root.add(barBlue);

  const redGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  redGlow.scale.set(4.0, 4.0, 1);
  redGlow.position.set(-0.50, 2.58, -1.06);
  root.add(redGlow);
  const blueGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.blueGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  blueGlow.scale.set(4.0, 4.0, 1);
  blueGlow.position.set(0.50, 2.58, -1.06);
  root.add(blueGlow);

  // Heavy deep-tread off-road armored tires
  const darkRim = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.32, metalness: 0.82 });
  const wheels = [];
  for (const [wx, wz, isLeft] of [
    [-1.24, -1.86, true],
    [1.24, -1.86, false],
    [-1.24, 1.56, true],
    [1.24, 1.56, false]
  ]) {
    const w = createRealisticWheel(0.48, 0.36, isLeft, darkRim, s.caliperMat);
    w.position.set(wx, 0.48, wz);
    root.add(w);
    wheels.push(w);
  }

  root.userData = { wheels, redBeaconMat, blueBeaconMat, redGlow, blueGlow };
  return root;
}

function smoothstep01(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes smooth anatomical 11-bone humanoid skinIndex/skinWeight attributes directly onto a
 * sculpted character BufferGeometry so legs, knees, arms, elbows, torso & head animate seamlessly!
 * Bones: 0=hips, 1=spine, 2=head, 3=armLU, 4=armLL, 5=armRU, 6=armRL, 7=legLU, 8=legLL, 9=legRU, 10=legRL
 */
function attachHumanoidSkinWeights(geo) {
  const pos = geo.attributes.position;
  const vCount = pos.count;
  const skinIndices = new Uint16Array(vCount * 4);
  const skinWeights = new Float32Array(vCount * 4);

  // Measure character height so arm/leg/head split lines match EVERY character scale (1.71m..1.86m) identically!
  let maxY = 0;
  for (let i = 0; i < vCount; i++) {
    const py = pos.getY(i);
    if (py > maxY) maxY = py;
  }
  const hScale = maxY > 1.2 ? maxY / 1.78 : 1.0;

  for (let i = 0; i < vCount; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / hScale;
    const ny = y / hScale;
    const absNX = Math.abs(nx);

    const w = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    // 1. Pure COLOR-INDEPENDENT geometric arm vs torso/hip separation:
    //    Works identically for bare arms, blue/red long sleeves, orange shirts, khaki pants & police uniforms!
    //    Follows the exact measured air-gap valley between torso/hips and inner arms:
    //    ny <= 0.96 (hands/hips): splitX = 0.214 -> smoothly narrows to 0.180 across ny = 0.96..1.15 (ribs/armpit)
    const valleyT = smoothstep01(0.95, 1.15, ny);
    const splitX = 0.214 - valleyT * 0.034; // 0.214 at hip/wrist -> 0.180 at bicep/shoulder

    // Below ny = 1.06 (forearm/wrist/hand vs hip/pocket): crisp hard split so sleeves & wrists NEVER stretch to hips!
    // Above ny = 1.06 (upper arm/shoulder): smooth blend so armpits stay seamless with zero cuts!
    const armX = ny < 1.06
      ? (absNX >= splitX ? 1 : 0)
      : smoothstep01(splitX - 0.020, splitX + 0.020, absNX);
    const armY = smoothstep01(0.66, 0.72, ny) * (1 - smoothstep01(1.44, 1.52, ny));
    const armW = armX * armY;

    if (armW > 0.001) {
      const fore = 1 - smoothstep01(1.08, 1.18, ny);
      const uBone = nx < 0 ? 3 : 5;
      const lBone = nx < 0 ? 4 : 6;
      w[uBone] += armW * (1 - fore);
      w[lBone] += armW * fore;
    }

    const rem = 1 - armW;
    if (rem > 0.001) {
      if (ny < 0.88) {
        // 2. Legs (left nx < 0, right nx >= 0) smoothly blending into hips across ny = 0.72..0.88
        const legW = 1 - smoothstep01(0.72, 0.88, ny);
        const kneeLow = 1 - smoothstep01(0.40, 0.48, ny);
        const uBone = nx < 0 ? 7 : 9;
        const lBone = nx < 0 ? 8 : 10;
        w[uBone] += rem * legW * (1 - kneeLow);
        w[lBone] += rem * legW * kneeLow;
        w[0] += rem * (1 - legW);
      } else if (ny >= 1.48) {
        // 3. Head smoothly blending across neck ny = 1.48..1.58
        const headW = smoothstep01(1.48, 1.58, ny);
        w[2] += rem * headW;
        w[1] += rem * (1 - headW);
      } else {
        // 4. Torso / Spine / Pockets / Belt blending across waist ny = 0.90..1.14
        const spineW = smoothstep01(0.90, 1.14, ny);
        w[1] += rem * spineW;
        w[0] += rem * (1 - spineW);
      }
    }

    // Pick top 4 weights & normalize to 1.0
    const pairs = [];
    for (let b = 0; b < 11; b++) {
      if (w[b] > 0.0001) pairs.push([b, w[b]]);
    }
    pairs.sort((a, b) => b[1] - a[1]);
    let sum = 0;
    const count = Math.min(4, pairs.length);
    for (let k = 0; k < count; k++) sum += pairs[k][1];
    if (sum <= 0) {
      skinIndices[i * 4] = 0;
      skinWeights[i * 4] = 1;
    } else {
      for (let k = 0; k < count; k++) {
        skinIndices[i * 4 + k] = pairs[k][0];
        skinWeights[i * 4 + k] = pairs[k][1] / sum;
      }
    }
  }

  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));

  // Cleanly drop ONLY 3D-print hand/forearm-touching-hip/pocket bridge triangles (ny < 1.06)
  // so hands & long sleeves swing freely with ZERO rubber-band stretching to the waist/pockets!
  const idxAttr = geo.getIndex();
  if (idxAttr) {
    const isArmVert = new Uint8Array(vCount);
    for (let i = 0; i < vCount; i++) {
      let aw = 0;
      for (let k = 0; k < 4; k++) {
        const bi = skinIndices[i * 4 + k];
        if (bi >= 3 && bi <= 6) aw += skinWeights[i * 4 + k];
      }
      if (aw > 0.5) isArmVert[i] = 1;
    }
    const src = idxAttr.array;
    const kept = [];
    const cutY = 1.06 * hScale;
    for (let t = 0; t < src.length; t += 3) {
      const a = src[t], b = src[t + 1], c = src[t + 2];
      const maxTriY = Math.max(pos.getY(a), pos.getY(b), pos.getY(c));
      if (maxTriY < cutY) {
        const sumA = isArmVert[a] + isArmVert[b] + isArmVert[c];
        if (sumA === 1 || sumA === 2) continue;
      }
      kept.push(a, b, c);
    }
    const NewIdx = src instanceof Uint16Array ? Uint16Array : Uint32Array;
    geo.setIndex(new THREE.BufferAttribute(new NewIdx(kept), 1));
  }
}

/**
 * Builds a live 11-bone humanoid SkinnedMesh bound cleanly in rest pose!
 */
function createRiggedSkinnedMesh(geo, mat) {
  const mesh = new THREE.SkinnedMesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  const hips = new THREE.Bone(); hips.position.set(0, 0.88, 0);
  const spine = new THREE.Bone(); spine.position.set(0, 0.28, 0);
  const head = new THREE.Bone(); head.position.set(0, 0.38, 0);

  const armLU = new THREE.Bone(); armLU.position.set(-0.22, 0.25, 0);
  const armLL = new THREE.Bone(); armLL.position.set(-0.03, -0.25, 0);
  const armRU = new THREE.Bone(); armRU.position.set(0.22, 0.25, 0);
  const armRL = new THREE.Bone(); armRL.position.set(0.03, -0.25, 0);

  const legLU = new THREE.Bone(); legLU.position.set(-0.11, -0.02, 0);
  const legLL = new THREE.Bone(); legLL.position.set(0, -0.42, 0);
  const legRU = new THREE.Bone(); legRU.position.set(0.11, -0.02, 0);
  const legRL = new THREE.Bone(); legRL.position.set(0, -0.42, 0);

  hips.add(spine);
  spine.add(head);
  spine.add(armLU); armLU.add(armLL);
  spine.add(armRU); armRU.add(armRL);
  hips.add(legLU); legLU.add(legLL);
  hips.add(legRU); legRU.add(legRL);

  const bones = [hips, spine, head, armLU, armLL, armRU, armRL, legLU, legLL, legRU, legRL];
  const skeleton = new THREE.Skeleton(bones);
  mesh.add(hips);
  mesh.updateMatrixWorld(true);
  mesh.bind(skeleton);

  return {
    mesh,
    bones: { hips, spine, head, armLU, armLL, armRU, armRL, legLU, legLL, legRU, legRL }
  };
}

/**
 * Shared humanoid run / walk / realistic physics-driven jump / landing / idle skeletal animator!
 * Drives realistic takeoff, apex tuck, descending foot-reach, landing knee-bend shock absorption,
 * opposite-limb leg kicks, backward knee bends, forward elbow bends, torso counter-twist & hip bob!
 */
export function animateHumanoidBones(bones, phase, speedRatio = 0, airborne = false, jumpState = null) {
  if (!bones) return;
  const s = Math.max(0, Math.min(1.25, speedRatio));
  const dt = jumpState && jumpState.dt ? Math.min(jumpState.dt, 0.05) : 0.016;
  const blend = (cur, target, rate = 16) => cur + (target - cur) * Math.min(1, dt * rate);

  // 1. Pre-jump Wind-Up / Countermovement: deeper knee bend + arms swung further BACK right before springing off!
  const windupT = jumpState && jumpState.windupT > 0 ? THREE.MathUtils.clamp(jumpState.windupT, 0, 1) : 0;
  if (!airborne && windupT > 0.01) {
    const w = Math.sin(windupT * Math.PI * 0.78);
    bones.hips.position.y = blend(bones.hips.position.y, 0.88 - 0.21 * w, 30);
    bones.hips.rotation.y = blend(bones.hips.rotation.y, 0, 20);
    bones.spine.rotation.x = blend(bones.spine.rotation.x, -0.34 * w, 28);
    bones.spine.rotation.y = blend(bones.spine.rotation.y, 0, 20);
    bones.head.rotation.x = blend(bones.head.rotation.x, 0.22 * w, 24);
    bones.head.rotation.y = blend(bones.head.rotation.y, 0, 20);

    // Deeper athletic knee bend loading the jump
    bones.legLU.rotation.x = blend(bones.legLU.rotation.x, 0.68 * w, 30);
    bones.legLU.rotation.z = blend(bones.legLU.rotation.z, 0.10, 20);
    bones.legLL.rotation.x = blend(bones.legLL.rotation.x, -1.24 * w, 30);
    bones.legLL.rotation.z = blend(bones.legLL.rotation.z, -0.04, 20);
    bones.legRU.rotation.x = blend(bones.legRU.rotation.x, 0.68 * w, 30);
    bones.legRU.rotation.z = blend(bones.legRU.rotation.z, -0.10, 20);
    bones.legRL.rotation.x = blend(bones.legRL.rotation.x, -1.24 * w, 30);
    bones.legRL.rotation.z = blend(bones.legRL.rotation.z, 0.04, 20);

    // Swing BOTH arms further BACK behind the body to build jump momentum!
    bones.armLU.rotation.x = blend(bones.armLU.rotation.x, -1.12 * w, 30);
    bones.armLU.rotation.z = blend(bones.armLU.rotation.z, -0.16 * w, 22);
    bones.armLL.rotation.x = blend(bones.armLL.rotation.x, 0.16 * w + 0.06, 24);
    bones.armRU.rotation.x = blend(bones.armRU.rotation.x, -1.12 * w, 30);
    bones.armRU.rotation.z = blend(bones.armRU.rotation.z, 0.16 * w, 22);
    bones.armRL.rotation.x = blend(bones.armRL.rotation.x, 0.16 * w + 0.06, 24);
    return;
  }

  if (airborne) {
    // Natural Countermovement Jump: Arms swing UP on liftoff -> Athletic knee bend at apex (NOT full-full ball!) -> Reach down to land!
    const vy = jumpState && typeof jumpState.vy === 'number' ? jumpState.vy : 0;
    const lead = jumpState && jumpState.leadSign ? jumpState.leadSign : 1;
    const vyNorm = THREE.MathUtils.clamp(vy / 7.4, -1.15, 1.15);
    const riseT = Math.max(0, vyNorm); // 1 at takeoff, 0 at apex
    const fallT = Math.max(0, -vyNorm); // 0 at apex, 1 while descending
    const apexT = 1 - Math.min(1, Math.abs(vyNorm) * 1.02);
    const runBias = THREE.MathUtils.clamp(s, 0, 1);

    const tgtHipY = 0.88 + riseT * 0.04 + apexT * 0.08 - fallT * 0.03;
    const tgtSpineX = -0.08 * riseT - 0.19 * apexT - 0.14 * fallT;
    const tgtHeadX = 0.10 * riseT + 0.08 * apexT - 0.12 * fallT;

    // Athletic mid-air knee bend (thigh ~1.02 rad, knee ~-1.48 rad at apex — clearly bent without being a full ball tuck!)
    const baseThigh = 0.40 * riseT + 1.02 * apexT + 0.18 * fallT;
    const baseKnee = -(0.56 * riseT + 1.48 * apexT + 0.28 * fallT);
    const runOffset = 0.16 * runBias * (riseT + apexT * 0.6);

    const thighL = baseThigh + (lead > 0 ? runOffset : -runOffset);
    const kneeL = baseKnee + (lead > 0 ? -0.10 * runBias : 0.10 * runBias);
    const thighR = baseThigh + (lead > 0 ? -runOffset : runOffset);
    const kneeR = baseKnee + (lead > 0 ? 0.10 * runBias : -0.10 * runBias);

    // Arms whip UP & FORWARD out of the backswing on takeoff, then ease naturally for mid-air & landing balance!
    const armX = 1.15 * riseT + 0.62 * apexT + 0.26 * fallT;
    const elbowX = 0.42 * riseT + 0.72 * apexT + 0.44 * fallT;
    const armOut = 0.12 * riseT + 0.20 * apexT + 0.28 * fallT;

    bones.hips.position.y = blend(bones.hips.position.y, tgtHipY, 20);
    bones.hips.rotation.y = blend(bones.hips.rotation.y, lead * 0.04 * runBias, 14);
    bones.spine.rotation.x = blend(bones.spine.rotation.x, tgtSpineX, 18);
    bones.spine.rotation.y = blend(bones.spine.rotation.y, -lead * 0.08 * runBias * (1 - fallT * 0.5), 14);
    bones.head.rotation.x = blend(bones.head.rotation.x, tgtHeadX, 16);
    bones.head.rotation.y = blend(bones.head.rotation.y, 0, 14);

    bones.legLU.rotation.x = blend(bones.legLU.rotation.x, thighL, 20);
    bones.legLU.rotation.z = blend(bones.legLU.rotation.z, 0.11, 16);
    bones.legLL.rotation.x = blend(bones.legLL.rotation.x, kneeL, 20);
    bones.legLL.rotation.z = blend(bones.legLL.rotation.z, -0.04, 16);

    bones.legRU.rotation.x = blend(bones.legRU.rotation.x, thighR, 20);
    bones.legRU.rotation.z = blend(bones.legRU.rotation.z, -0.11, 16);
    bones.legRL.rotation.x = blend(bones.legRL.rotation.x, kneeR, 20);
    bones.legRL.rotation.z = blend(bones.legRL.rotation.z, 0.04, 16);

    bones.armLU.rotation.x = blend(bones.armLU.rotation.x, armX, 20);
    bones.armLU.rotation.z = blend(bones.armLU.rotation.z, -armOut, 16);
    bones.armLL.rotation.x = blend(bones.armLL.rotation.x, elbowX, 20);

    bones.armRU.rotation.x = blend(bones.armRU.rotation.x, armX, 20);
    bones.armRU.rotation.z = blend(bones.armRU.rotation.z, armOut, 16);
    bones.armRL.rotation.x = blend(bones.armRL.rotation.x, elbowX, 20);
    return;
  }

  // Smooth knee-bend shock absorption right after touching down from a jump!
  const landTimer = jumpState && jumpState.landTimer > 0 ? jumpState.landTimer : 0;
  const landPower = jumpState && jumpState.landPower ? jumpState.landPower : 0.7;
  const landK = landTimer > 0 ? Math.sin(THREE.MathUtils.clamp(landTimer / 0.24, 0, 1) * Math.PI) * landPower : 0;

  if (s > 0.03) {
    // Crisp, biomechanically clear running/walking stride (supports BOTH forward moveDir=+1 AND true backward moveDir=-1!)
    const moveDir = jumpState && jumpState.moveDir === -1 ? -1 : 1;
    const effS = moveDir < 0 ? s * 0.76 : s;
    const sinP = Math.sin(phase);
    const cosP = Math.cos(phase);

    // True biomechanics (ZERO moonwalking forward OR backward!):
    // - Forward (phase increasing): cosP > 0 = forward swing (knee bends high); cosP < 0 = ground push back (leg straight)
    // - Backward (phase decreasing): cosP > 0 = backward swing (knee bends high stepping back); cosP < 0 = ground push forward (leg straight)
    const thighL = (sinP >= 0 ? sinP * 0.74 : sinP * 0.54) * effS + landK * 0.34;
    const thighR = (-sinP >= 0 ? -sinP * 0.74 : -sinP * 0.54) * effS + landK * 0.34;

    const kneeFlexL = Math.max(0, Math.cos(phase + 0.15 * moveDir)) * 1.42;
    const kneeFlexR = Math.max(0, Math.cos(phase + Math.PI + 0.15 * moveDir)) * 1.42;

    // Upper arm swings opposite its leg (+0.62 forward, -0.48 back)
    const upperArmL = (-sinP >= 0 ? -sinP * 0.62 : -sinP * 0.48) * effS;
    const upperArmR = (sinP >= 0 ? sinP * 0.62 : sinP * 0.48) * effS;

    // Elbow flexes forward as the arm drives forward and extends cleanly on the backswing!
    const elbowFlexL = (0.16 + Math.max(0, -sinP * 0.75 + cosP * 0.35 * moveDir) * 1.28) * Math.min(1.1, effS + 0.15);
    const elbowFlexR = (0.16 + Math.max(0, sinP * 0.75 - cosP * 0.35 * moveDir) * 1.28) * Math.min(1.1, effS + 0.15);

    // Energetic sprint hip bob, forward torso lean (or upright/slightly back-balanced when walking backwards!)
    const torsoLean = moveDir < 0 ? 0.06 * effS : -0.14 * effS;
    bones.hips.position.y = blend(bones.hips.position.y, 0.88 + Math.abs(sinP) * 0.075 * effS - landK * 0.14, 20);
    bones.hips.rotation.y = blend(bones.hips.rotation.y, sinP * 0.055 * effS, 18);
    bones.spine.rotation.x = blend(bones.spine.rotation.x, torsoLean - landK * 0.18, 18);
    bones.spine.rotation.y = blend(bones.spine.rotation.y, -sinP * 0.18 * effS, 18);
    bones.head.rotation.x = blend(bones.head.rotation.x, (moveDir < 0 ? -0.04 : 0.10) * effS + landK * 0.08, 18);
    bones.head.rotation.y = blend(bones.head.rotation.y, sinP * 0.06 * effS, 18);

    // Apply Thighs & Knees tucked cleanly inward (+0.15 / -0.15 adduction -> straight narrow athletic stride!)
    bones.legLU.rotation.x = blend(bones.legLU.rotation.x, thighL, 22);
    bones.legLU.rotation.z = blend(bones.legLU.rotation.z, 0.15, 18);
    bones.legLL.rotation.x = blend(bones.legLL.rotation.x, -(0.08 + Math.min(1.48, kneeFlexL * effS + landK * 0.64)), 22);
    bones.legLL.rotation.z = blend(bones.legLL.rotation.z, -0.05, 18);
    bones.legRU.rotation.x = blend(bones.legRU.rotation.x, thighR, 22);
    bones.legRU.rotation.z = blend(bones.legRU.rotation.z, -0.15, 18);
    bones.legRL.rotation.x = blend(bones.legRL.rotation.x, -(0.08 + Math.min(1.48, kneeFlexR * effS + landK * 0.64)), 22);
    bones.legRL.rotation.z = blend(bones.legRL.rotation.z, 0.05, 18);

    // Apply Shoulders & Elbows (positive X bends elbow cleanly forward!)
    bones.armLU.rotation.x = blend(bones.armLU.rotation.x, upperArmL, 20);
    bones.armLU.rotation.z = blend(bones.armLU.rotation.z, -0.06 - landK * 0.14, 18);
    bones.armLL.rotation.x = blend(bones.armLL.rotation.x, Math.min(1.52, elbowFlexL + landK * 0.25), 20);
    bones.armRU.rotation.x = blend(bones.armRU.rotation.x, upperArmR, 20);
    bones.armRU.rotation.z = blend(bones.armRU.rotation.z, 0.06 + landK * 0.14, 18);
    bones.armRL.rotation.x = blend(bones.armRL.rotation.x, Math.min(1.52, elbowFlexR + landK * 0.25), 20);
  } else {
    // Subtle relaxed breathing idle pose (+ crisp knee-bend shock absorption on stationary jump landing!)
    const breath = Math.sin(phase * 0.25) * 0.025;
    bones.hips.position.y = blend(bones.hips.position.y, 0.88 - landK * 0.16, 18);
    bones.hips.rotation.y = blend(bones.hips.rotation.y, 0, 14);
    bones.spine.rotation.x = blend(bones.spine.rotation.x, breath - landK * 0.24, 16);
    bones.spine.rotation.y = blend(bones.spine.rotation.y, 0, 14);
    bones.head.rotation.x = blend(bones.head.rotation.x, landK * 0.10, 14);
    bones.head.rotation.y = blend(bones.head.rotation.y, 0, 14);
    bones.legLU.rotation.x = blend(bones.legLU.rotation.x, landK * 0.46, 18);
    bones.legLU.rotation.z = blend(bones.legLU.rotation.z, 0.11, 16);
    bones.legLL.rotation.x = blend(bones.legLL.rotation.x, -landK * 0.86, 18);
    bones.legLL.rotation.z = blend(bones.legLL.rotation.z, -0.04, 16);
    bones.legRU.rotation.x = blend(bones.legRU.rotation.x, landK * 0.46, 18);
    bones.legRU.rotation.z = blend(bones.legRU.rotation.z, -0.11, 16);
    bones.legRL.rotation.x = blend(bones.legRL.rotation.x, -landK * 0.86, 18);
    bones.legRL.rotation.z = blend(bones.legRL.rotation.z, 0.04, 16);
    bones.armLU.rotation.x = blend(bones.armLU.rotation.x, -landK * 0.18, 16);
    bones.armLU.rotation.z = blend(bones.armLU.rotation.z, -landK * 0.20, 16);
    bones.armLL.rotation.x = blend(bones.armLL.rotation.x, 0.08 + landK * 0.44, 16);
    bones.armRU.rotation.x = blend(bones.armRU.rotation.x, -landK * 0.18, 16);
    bones.armRU.rotation.z = blend(bones.armRU.rotation.z, landK * 0.20, 16);
    bones.armRL.rotation.x = blend(bones.armRL.rotation.x, 0.08 + landK * 0.44, 16);
  }
}

/**
 * Poses any 11-bone humanoid SkinnedMesh naturally in a seated posture:
 * - 'sit'   : upright seated on café/office/boardroom chair with thighs forward & knees bent down cleanly
 * - 'couch' : relaxed plush lounge sofa posture with slight recline & gentle idle look-around
 * - 'drive' : seated inside a car bucket seat with both hands gripping & steering the wheel!
 */
export function poseHumanoidSeated(bones, phase = 0, mode = 'sit', steerAngle = 0) {
  if (!bones) return;
  const breath = Math.sin(phase * 1.1) * 0.018;
  const lookY = mode === 'drive'
    ? THREE.MathUtils.clamp(steerAngle * 0.34, -0.35, 0.35) + Math.sin(phase * 0.7) * 0.04
    : Math.sin(phase * 0.55) * 0.22;
  const lookX = mode === 'drive' ? -0.04 : Math.sin(phase * 0.38) * 0.05;

  if (mode === 'drive') {
    const steer = THREE.MathUtils.clamp(steerAngle, -1, 1);
    bones.hips.position.set(0, 0.55, 0);
    bones.hips.rotation.set(0, 0, 0);
    bones.spine.rotation.set(0.06 + breath, -steer * 0.08, -steer * 0.05);
    bones.head.rotation.set(lookX, -steer * 0.34 + Math.sin(phase * 0.6) * 0.04, 0);

    bones.legLU.rotation.set(1.36, 0, 0.08);
    bones.legLL.rotation.set(-1.26, 0, -0.03);
    bones.legRU.rotation.set(1.36, 0, -0.08);
    bones.legRL.rotation.set(-1.26, 0, 0.03);

    // Hands locked directly onto the 9-and-3 steering wheel rim!
    // Both hands curve INWARD along the circular rim whether arcing UP (toward 12) or DOWN (toward 6)!
    // Turning right (steer > 0): Left hand arcs UP & IN, Right hand pulls DOWN & IN (clockwise!).
    // Turning left  (steer < 0): Right hand arcs UP & IN, Left hand pulls DOWN & IN (counter-clockwise!).
    const absS = Math.abs(steer);
    bones.armLU.rotation.set(1.40 + steer * 0.28, -0.05 - absS * 0.20, 0.04 + Math.max(0, steer) * 0.06);
    bones.armLL.rotation.set(0.22 + absS * 0.08, 0, 0);
    bones.armRU.rotation.set(1.40 - steer * 0.28, 0.05 + absS * 0.20, -0.04 - Math.max(0, -steer) * 0.06);
    bones.armRL.rotation.set(0.22 + absS * 0.08, 0, 0);
    return;
  }

  const isCouch = mode === 'couch';
  bones.hips.position.set(0, isCouch ? 0.52 : 0.55, 0);
  bones.hips.rotation.set(0, 0, 0);
  bones.spine.rotation.set((isCouch ? 0.14 : 0.05) + breath, Math.sin(phase * 0.35) * 0.04, 0);
  bones.head.rotation.set(lookX, lookY, 0);

  bones.legLU.rotation.set(isCouch ? 1.44 : 1.50, 0, isCouch ? 0.04 : 0.08);
  bones.legLL.rotation.set(isCouch ? -1.36 : -1.48, 0, -0.03);
  bones.legRU.rotation.set(isCouch ? 1.44 : 1.50, 0, isCouch ? -0.04 : -0.08);
  bones.legRL.rotation.set(isCouch ? -1.36 : -1.48, 0, 0.03);

  const armShift = Math.sin(phase * 0.85) * 0.035;
  bones.armLU.rotation.set((isCouch ? 0.30 : 0.42) + armShift, 0.08, isCouch ? -0.18 : -0.10);
  bones.armLL.rotation.set(isCouch ? 0.68 : 0.86, 0, 0);
  bones.armRU.rotation.set((isCouch ? 0.30 : 0.42) - armShift, -0.08, isCouch ? 0.18 : 0.10);
  bones.armRL.rotation.set(isCouch ? 0.68 : 0.86, 0, 0);
}

/**
 * Athletic last-second dive-out-of-the-way skeletal pose:
 * - t in [0..0.52]: outstretched forward leap & dive (arms reaching ahead, knees tucked/trailing)
 * - t in [0.52..1.0]: tuck, brace hands & pop smoothly back up onto feet to keep walking!
 */
export function poseHumanoidDive(bones, t = 0) {
  if (!bones) return;
  const p = THREE.MathUtils.clamp(t, 0, 1);
  if (p < 0.55) {
    // Athletic sideways dive leap (kept safely ABOVE ground -> knees & hands NEVER clip into sidewalk!)
    const a = Math.sin((p / 0.55) * Math.PI);
    bones.hips.position.set(0, 0.90 - a * 0.04, 0);
    bones.hips.rotation.set(0, 0, 0);
    bones.spine.rotation.set(-0.24 * a, 0, 0);
    bones.head.rotation.set(0.28 * a, 0, 0);
    bones.armLU.rotation.set(1.15 * a + 0.22, 0, -0.28 * a);
    bones.armLL.rotation.set(0.65 * a + 0.15, 0, 0);
    bones.armRU.rotation.set(1.15 * a + 0.22, 0, 0.28 * a);
    bones.armRL.rotation.set(0.65 * a + 0.15, 0, 0);
    bones.legLU.rotation.set(0.35 * a, 0, 0.10);
    bones.legLL.rotation.set(-0.95 * a, 0, -0.04);
    bones.legRU.rotation.set(-0.15 * a, 0, -0.10);
    bones.legRL.rotation.set(-0.85 * a, 0, 0.04);
  } else {
    // Clean upright athletic landing crouch & immediate recovery onto feet (zero ground clipping!)
    const r = 1 - (p - 0.55) / 0.45;
    bones.hips.position.set(0, 0.88 - r * 0.12, 0);
    bones.hips.rotation.set(0, 0, 0);
    bones.spine.rotation.set(-0.22 * r, 0, 0);
    bones.head.rotation.set(0.16 * r, 0, 0);
    bones.armLU.rotation.set(0.62 * r, 0, -0.18 * r);
    bones.armLL.rotation.set(0.68 * r, 0, 0);
    bones.armRU.rotation.set(0.62 * r, 0, 0.18 * r);
    bones.armRL.rotation.set(0.68 * r, 0, 0);
    bones.legLU.rotation.set(0.42 * r, 0, 0.06);
    bones.legLL.rotation.set(-0.68 * r, 0, -0.03);
    bones.legRU.rotation.set(0.26 * r, 0, -0.06);
    bones.legRL.rotation.set(-0.54 * r, 0, 0.03);
  }
}

/**
 * Post-Dive Civilian Reaction Animation:
 * - Phase 1 (0.00..0.48): Briskly brushes dust off chest, shirt & pants with both hands!
 * - Phase 2 (0.48..1.00): Raises right fist & shakes arm angrily yelling at the driver!
 */
export function poseHumanoidDustAndYell(bones, progress = 0, yellAtPlayer = true) {
  if (!bones) return;
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  bones.hips.position.set(0, 0.88, 0);
  bones.hips.rotation.set(0, 0, 0);
  bones.legLU.rotation.set(0.04, 0, 0.05);
  bones.legLL.rotation.set(-0.06, 0, -0.02);
  bones.legRU.rotation.set(-0.04, 0, -0.05);
  bones.legRL.rotation.set(-0.06, 0, 0.02);

  if (p < 0.48 || !yellAtPlayer) {
    // Brisk alternating dust-off swipe across chest & legs while looking slightly down at clothes!
    const t = (p / 0.48) * Math.PI * 5.0;
    const swL = Math.sin(t);
    const swR = Math.sin(t + Math.PI);
    bones.spine.rotation.set(-0.14, swL * 0.06, 0);
    bones.head.rotation.set(-0.24, swL * 0.08, 0);
    bones.armLU.rotation.set(0.62 + swL * 0.28, 0, 0.24 + swL * 0.12);
    bones.armLL.rotation.set(1.05 + swL * 0.35, 0, 0);
    bones.armRU.rotation.set(0.62 + swR * 0.28, 0, -0.24 - swR * 0.12);
    bones.armRL.rotation.set(1.05 + swR * 0.35, 0, 0);
  } else {
    // Angry fist-shake & shouting at the car that almost hit them!
    const yt = ((p - 0.48) / 0.52);
    const shake = Math.sin(yt * Math.PI * 7.5);
    const fade = Math.sin(Math.min(1, yt * 1.15) * Math.PI);
    bones.spine.rotation.set(-0.10 - 0.06 * Math.abs(shake), -0.14 * fade, 0);
    bones.head.rotation.set(0.14 + shake * 0.10, 0, 0);
    // Right arm raised high shaking fist forward angrily!
    bones.armRU.rotation.set(2.15 * fade + shake * 0.34, 0, -0.18 * fade);
    bones.armRL.rotation.set(0.75 * fade + shake * 0.22, 0, 0);
    // Left arm gesturing out indignantly
    bones.armLU.rotation.set(0.55 * fade - shake * 0.16, 0, -0.36 * fade);
    bones.armLL.rotation.set(0.82 * fade, 0, 0);
  }
}

const _driverGeoPromiseCache = new Map();

/**
 * Lightweight Seated Car Driver ('player' | 'civilian' | 'police') — shares cached GPU geometry,
 * zero ground shadow inside the cabin, immediately posed with hands on the steering wheel!
 */
export function createSeatedDriverUnit(kind = 'civilian', variantIdx = 0) {
  const root = new THREE.Group();
  let url = './models/civilian_1.bin';
  if (kind === 'player') {
    url = './models/player_character.bin';
  } else if (kind === 'police') {
    url = './models/police_officer.bin';
  } else {
    const idx = ((variantIdx % 6) + 6) % 6 + 1;
    url = `./models/civilian_${idx}.bin`;
  }

  root.userData = {
    kind,
    bones: null,
    phase: Math.random() * Math.PI * 2,
    hiResLoaded: false
  };

  if (typeof fetch === 'function') {
    let geoPromise = _driverGeoPromiseCache.get(url);
    if (!geoPromise) {
      geoPromise = loadCharacterGeometry(url);
      _driverGeoPromiseCache.set(url, geoPromise);
    }
    geoPromise
      .then((geo) => {
        const rigged = createRiggedSkinnedMesh(geo, getCharacterMaterial());
        rigged.mesh.castShadow = false;
        rigged.mesh.receiveShadow = false;
        poseHumanoidSeated(rigged.bones, root.userData.phase, 'drive', 0);
        root.add(rigged.mesh);
        root.userData.bones = rigged.bones;
        root.userData.hiResLoaded = true;
      })
      .catch(() => {
        // Ignore offline/Node errors
      });
  }

  return root;
}

const _charBinCache = new Map();

/**
 * Zero-dependency loader for our compact vertex-colored M3D1 binary character meshes
 * converted from the user's 3MF file. Automatically verifies the M3D1 magic header and
 * checks root ./models/, ./public/models/, and module-relative paths so it works identically
 * on localhost, GitHub Pages / root static publish, and Vite dist/ publish!
 */
function loadCharacterGeometry(url, maxY = null) {
  let bufPromise = _charBinCache.get(url);
  if (!bufPromise) {
    const fileName = url.split('/').pop();
    const candidates = [
      url,
      `./models/${fileName}`,
      `./public/models/${fileName}`,
      `./dist/models/${fileName}`
    ];
    try {
      const baseHref = typeof import.meta !== 'undefined' ? import.meta.url : '';
      if (baseHref) {
        const relModels = '../../models/' + fileName;
        const relPublicModels = '../../public/models/' + fileName;
        candidates.push(new URL(relModels, baseHref).href);
        candidates.push(new URL(relPublicModels, baseHref).href);
      }
    } catch {
      // Ignore URL errors in non-standard loaders
    }
    const uniqueCandidates = [...new Set(candidates)];

    bufPromise = (async () => {
      let lastErr = null;
      for (const cand of uniqueCandidates) {
        try {
          const res = await fetch(cand);
          if (!res.ok) continue;
          const ab = await res.arrayBuffer();
          if (ab.byteLength < 16) continue;
          const dv = new DataView(ab);
          // Verify "M3D1" magic bytes so HTML 404 fallback pages never fool the loader
          if (
            dv.getUint8(0) === 77 &&
            dv.getUint8(1) === 51 &&
            dv.getUint8(2) === 68 &&
            dv.getUint8(3) === 49
          ) {
            return ab;
          }
        } catch (err) {
          lastErr = err;
        }
      }
      throw lastErr || new Error(`Failed to load M3D1 model: ${url}`);
    })();
    _charBinCache.set(url, bufPromise);
  }

  return bufPromise.then((ab) => {
    const dv = new DataView(ab);
    const vCount = dv.getUint32(4, true);
    const iCount = dv.getUint32(8, true);
    const flags = dv.getUint32(12, true);
    const useU16 = (flags & 1) !== 0;

    let off = 16;
    const positions = new Float32Array(ab.slice(off, off + vCount * 12));
    off += vCount * 12;
    const normals = new Float32Array(ab.slice(off, off + vCount * 12));
    off += vCount * 12;
    const colors = new Uint8Array(ab.slice(off, off + vCount * 3));
    off += Math.ceil((vCount * 3) / 4) * 4;
    const rawIdx = useU16
      ? new Uint16Array(ab.slice(off, off + iCount * 2))
      : new Uint32Array(ab.slice(off, off + iCount * 4));

    let indices = rawIdx;
    if (maxY !== null) {
      // Clip head/neck triangles cleanly for First-Person look-down body view!
      const kept = [];
      for (let i = 0; i < rawIdx.length; i += 3) {
        const a = rawIdx[i], b = rawIdx[i + 1], c = rawIdx[i + 2];
        if (positions[a * 3 + 1] <= maxY && positions[b * 3 + 1] <= maxY && positions[c * 3 + 1] <= maxY) {
          kept.push(a, b, c);
        }
      }
      indices = useU16 ? new Uint16Array(kept) : new Uint32Array(kept);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3, true));
    geo.setIndex(new THREE.BufferAttribute(indices, 1));
    attachHumanoidSkinWeights(geo);
    geo.computeBoundingSphere();
    return geo;
  });
}

let _charSharedMat = null;
function getCharacterMaterial() {
  if (!_charSharedMat) {
    _charSharedMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.56,
      metalness: 0.12,
      emissive: 0x161a24,
      emissiveIntensity: 0.28
    });
  }
  return _charSharedMat;
}

/**
 * Pursuing Tactical Police Officer using the user's hyper-realistic sculpted 3D Police Officer model
 * rigged as a live 11-bone SkinnedMesh (real moving thighs, knees, arms, elbows, torso & head!)
 */
export function createPoliceOfficerUnit() {
  const s = getSharedAssets();
  const root = new THREE.Group();

  root.add(createContactShadow(0.95, 0.95, 0.54));

  const modelPivot = new THREE.Group();
  root.add(modelPivot);

  // Instant lightweight fallback silhouette while the 313 KB binary mesh fetches (~15ms)
  const fallbackMat = new THREE.MeshStandardMaterial({ color: 0x162542, roughness: 0.72 });
  const fallbackBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.25, 6, 10), fallbackMat);
  fallbackBody.position.y = 0.92;
  modelPivot.add(fallbackBody);

  // Flashing red & blue shoulder tactical beacons so you spot pursuing cops down hallways & stairs!
  const redBeaconMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xff1133, emissiveIntensity: 6.0 });
  const blueBeaconMat = new THREE.MeshStandardMaterial({ color: 0x1e88ff, emissive: 0x1177ff, emissiveIntensity: 6.0 });
  const beaconL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.06), redBeaconMat);
  beaconL.position.set(-0.24, 1.48, 0);
  modelPivot.add(beaconL);
  const beaconR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.06), blueBeaconMat);
  beaconR.position.set(0.24, 1.48, 0);
  modelPivot.add(beaconR);

  const redGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  redGlow.scale.set(1.15, 1.15, 1);
  redGlow.position.set(-0.24, 1.54, 0);
  modelPivot.add(redGlow);
  const blueGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: s.blueGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  blueGlow.scale.set(1.15, 1.15, 1);
  blueGlow.position.set(0.24, 1.54, 0);
  modelPivot.add(blueGlow);

  root.userData = {
    modelPivot,
    bones: null,
    redBeaconMat,
    blueBeaconMat,
    redGlow,
    blueGlow,
    stridePhase: 0,
    hiResLoaded: false
  };

  if (typeof fetch === 'function') {
    loadCharacterGeometry('./models/police_officer.bin')
      .then((geo) => {
        const rigged = createRiggedSkinnedMesh(geo, getCharacterMaterial());
        modelPivot.remove(fallbackBody);
        modelPivot.add(rigged.mesh);
        // Attach flashing shoulder beacons right onto the animated spine bone so they move with the officer's shoulders!
        beaconL.position.set(-0.23, 0.32, 0);
        beaconR.position.set(0.23, 0.32, 0);
        redGlow.position.set(-0.23, 0.38, 0);
        blueGlow.position.set(0.23, 0.38, 0);
        rigged.bones.spine.add(beaconL, beaconR, redGlow, blueGlow);
        root.userData.bones = rigged.bones;
        root.userData.hiResLoaded = true;
      })
      .catch(() => {
        // Keep fallback if offline/Node test environment
      });
  }

  return root;
}

const _civGeoPromiseCache = new Map();

/**
 * Touched-up, proportioned 3D Civilian Pedestrian (6 distinct variants from reduced_color (8).3mf)
 * rigged with live 11-bone SkinnedMesh leg, knee, arm, elbow & torso walking animation!
 * Shares cached GPU geometry per variant & uses lightweight contact shadows for locked 60 FPS!
 */
export function createCivilianUnit(variantIdx = 0, opts = {}) {
  const root = new THREE.Group();
  const shadow = opts.shadow !== false ? createContactShadow(0.84, 0.84, 0.44) : null;
  if (shadow) root.add(shadow);

  const modelPivot = new THREE.Group();
  root.add(modelPivot);

  const idx = ((variantIdx % 6) + 6) % 6 + 1;
  const url = `./models/civilian_${idx}.bin`;

  root.userData = {
    modelPivot,
    shadow,
    bones: null,
    stridePhase: Math.random() * Math.PI * 2,
    hiResLoaded: false
  };

  if (typeof fetch === 'function') {
    let geoPromise = _civGeoPromiseCache.get(url);
    if (!geoPromise) {
      geoPromise = loadCharacterGeometry(url);
      _civGeoPromiseCache.set(url, geoPromise);
    }
    geoPromise
      .then((geo) => {
        const rigged = createRiggedSkinnedMesh(geo, getCharacterMaterial());
        rigged.mesh.castShadow = false;
        rigged.mesh.receiveShadow = false;
        modelPivot.add(rigged.mesh);
        root.userData.bones = rigged.bones;
        root.userData.hiResLoaded = true;
      })
      .catch(() => {
        // Ignore offline/Node errors
      });
  }

  return root;
}

/**
 * Realistic Player Character using the user's sculpted 3D Player model (./models/player_character.bin)
 * rigged with live 11-bone SkinnedMesh leg, knee, arm, elbow & torso animation!
 * - fpBodyMesh: Headless animated body/arms/jeans/white sneakers visible when looking down in First-Person!
 * - fullMesh: Complete animated sculpted character for BUSTED arrest cam & optional 3rd-person view (C)!
 */
export function createPlayerCharacterUnit() {
  const root = new THREE.Group();
  root.add(createContactShadow(0.92, 0.92, 0.50));

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  root.userData = {
    bodyPivot,
    fullMesh: null,
    fullBones: null,
    fpBodyMesh: null,
    fpBones: null,
    stridePhase: 0
  };

  if (typeof fetch === 'function') {
    Promise.all([
      loadCharacterGeometry('./models/player_character.bin'),
      loadCharacterGeometry('./models/player_character.bin', 1.40)
    ])
      .then(([fullGeo, fpGeo]) => {
        const mat = getCharacterMaterial();
        // Dedicated cloned material for fullMesh so in First-Person we set colorWrite=false / depthWrite=false:
        // completely invisible to your FP eyes while STILL casting a complete shadow WITH YOUR HEAD!
        const fullMat = mat.clone();
        fullMat.colorWrite = false;
        fullMat.depthWrite = false;
        const fullRig = createRiggedSkinnedMesh(fullGeo, fullMat);
        fullRig.mesh.visible = true;
        fullRig.mesh.castShadow = true;
        fullRig.mesh.frustumCulled = false;
        bodyPivot.add(fullRig.mesh);

        const fpRig = createRiggedSkinnedMesh(fpGeo, mat);
        fpRig.mesh.position.z = 0.14; // Shifted slightly back under eyes so looking straight ahead is 100% clear!
        fpRig.mesh.visible = true;
        fpRig.mesh.castShadow = false; // Never cast a headless shadow from the clipped FP body!
        bodyPivot.add(fpRig.mesh);

        root.userData.fullMesh = fullRig.mesh;
        root.userData.fullMat = fullMat;
        root.userData.fullBones = fullRig.bones;
        root.userData.fpBodyMesh = fpRig.mesh;
        root.userData.fpBones = fpRig.bones;
      })
      .catch(() => {
        // Ignore in headless Node tests
      });
  }

  return root;
}

/**
 * Road Power-Ups (Good!) & Depower-Ups (Hazards!) usable by BOTH Cars and People On Foot!
 */
export const PICKUP_TYPES = {
  turbo: { id: 'turbo', kind: 'powerup', label: '⚡ TURBO BOOST', color: 0x00f0ff, hex: '#00f0ff', duration: 7.5 },
  shield: { id: 'shield', kind: 'powerup', label: '🛡️ SHIELD', color: 0x24ff88, hex: '#24ff88', duration: 10.0 },
  magnet: { id: 'magnet', kind: 'powerup', label: '🧲 COIN MAGNET 2×', color: 0xffd24d, hex: '#ffd24d', duration: 10.0 },
  heart: { id: 'heart', kind: 'powerup', label: '❤️ +1 LIFE', color: 0xff4d79, hex: '#ff4d79', duration: 2.2 },
  slow: { id: 'slow', kind: 'depower', label: '🐌 OIL SLOW-MO', color: 0xa855f7, hex: '#a855f7', duration: 5.5 },
  invert: { id: 'invert', kind: 'depower', label: '🔀 INVERTED STEER', color: 0xff2a6d, hex: '#ff2a6d', duration: 4.5 },
  heat: { id: 'heat', kind: 'depower', label: '🚨 COP HEAT SPIKE', color: 0xff2044, hex: '#ff2044', duration: 6.0 }
};

let pickupAssetCache = null;

function createHeartGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.44);
  shape.bezierCurveTo(0.04, -0.40, 0.48, -0.06, 0.48, 0.18);
  shape.bezierCurveTo(0.48, 0.40, 0.28, 0.50, 0.12, 0.42);
  shape.bezierCurveTo(0.04, 0.38, 0, 0.28, 0, 0.24);
  shape.bezierCurveTo(0, 0.28, -0.04, 0.38, -0.12, 0.42);
  shape.bezierCurveTo(-0.28, 0.50, -0.48, 0.40, -0.48, 0.18);
  shape.bezierCurveTo(-0.48, -0.06, -0.04, -0.40, 0, -0.44);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
    curveSegments: 10
  });
  geo.center();
  return geo;
}

function getPickupAssets() {
  if (pickupAssetCache) return pickupAssetCache;
  pickupAssetCache = {
    groundRing: new THREE.RingGeometry(0.95, 1.28, 24),
    haloRing: new THREE.TorusGeometry(0.76, 0.075, 10, 24),
    turboCore: new THREE.OctahedronGeometry(0.52, 0),
    shieldCore: new THREE.IcosahedronGeometry(0.50, 1),
    magnetCore: new THREE.TorusGeometry(0.36, 0.13, 10, 18, Math.PI * 1.25),
    heartCore: createHeartGeometry(),
    hazardCore: new THREE.OctahedronGeometry(0.50, 0),
    hazardBar: new THREE.BoxGeometry(1.18, 0.16, 0.16),
    mats: {}
  };
  pickupAssetCache.groundRing.rotateX(-Math.PI / 2);

  for (const def of Object.values(PICKUP_TYPES)) {
    const isGood = def.kind === 'powerup';
    pickupAssetCache.mats[def.id] = {
      core: new THREE.MeshStandardMaterial({
        color: def.color,
        emissive: def.color,
        emissiveIntensity: isGood ? 1.85 : 2.1,
        roughness: 0.18,
        metalness: 0.72
      }),
      ring: new THREE.MeshBasicMaterial({
        color: def.color,
        transparent: true,
        opacity: isGood ? 0.84 : 0.90,
        side: THREE.DoubleSide
      }),
      dark: new THREE.MeshStandardMaterial({
        color: 0x161224,
        roughness: 0.4,
        metalness: 0.65
      })
    };
  }
  return pickupAssetCache;
}

/**
 * Creates a crisp, unmistakably readable floating 3D Road Power-Up (halo + glowing crystal/shield/magnet)
 * or Depower-Up (hazard X-frame + spiked core) using cached shared geometries & materials for locked 60 FPS!
 */
export function createRoadPickupMesh(typeId) {
  const def = PICKUP_TYPES[typeId] || PICKUP_TYPES.turbo;
  const a = getPickupAssets();
  const m = a.mats[def.id];
  const root = new THREE.Group();

  // Glowing ground ring flat on the road asphalt
  const ground = new THREE.Mesh(a.groundRing, m.ring);
  ground.position.y = 0.055;
  root.add(ground);

  // Floating & spinning icon pivot at waist/hood height (reachable by both cars AND people on foot!)
  const spinGroup = new THREE.Group();
  spinGroup.position.y = 1.05;
  root.add(spinGroup);

  if (def.kind === 'powerup') {
    const halo = new THREE.Mesh(a.haloRing, m.ring);
    spinGroup.add(halo);

    if (def.id === 'turbo') {
      const bolt = new THREE.Mesh(a.turboCore, m.core);
      bolt.scale.set(0.75, 1.25, 0.75);
      spinGroup.add(bolt);
    } else if (def.id === 'shield') {
      const orb = new THREE.Mesh(a.shieldCore, m.core);
      spinGroup.add(orb);
    } else if (def.id === 'heart') {
      const heart = new THREE.Mesh(a.heartCore, m.core);
      spinGroup.add(heart);
    } else {
      // Horseshoe Coin Magnet
      const mag = new THREE.Mesh(a.magnetCore, m.core);
      mag.rotation.z = Math.PI * 0.875;
      spinGroup.add(mag);
    }
  } else {
    // Depower-Up Hazard: distinct dark spiked diamond + glowing hazard X bars so you NEVER confuse it with a power-up!
    const core = new THREE.Mesh(a.hazardCore, m.dark);
    core.scale.set(0.92, 0.92, 0.92);
    spinGroup.add(core);

    const bar1 = new THREE.Mesh(a.hazardBar, m.core);
    bar1.rotation.z = Math.PI * 0.25;
    spinGroup.add(bar1);

    const bar2 = new THREE.Mesh(a.hazardBar, m.core);
    bar2.rotation.z = -Math.PI * 0.25;
    spinGroup.add(bar2);

    const halo = new THREE.Mesh(a.haloRing, m.ring);
    halo.rotation.x = Math.PI * 0.35;
    spinGroup.add(halo);
  }

  root.userData = {
    typeId: def.id,
    kind: def.kind,
    spinGroup,
    ground,
    phase: Math.random() * Math.PI * 2
  };
  return root;
}

/**
 * Translucent glowing emerald Shield Bubble that wraps your car OR your on-foot character while Shield is active!
 */
export function createShieldAuraMesh() {
  const geo = new THREE.SphereGeometry(1, 20, 14);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x24ff88,
    transparent: true,
    opacity: 0.20,
    wireframe: false,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  const wire = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({ color: 0x66ffb2, transparent: true, opacity: 0.32, wireframe: true, depthWrite: false })
  );
  wire.scale.setScalar(1.015);
  mesh.add(wire);
  mesh.visible = false;
  return mesh;
}
