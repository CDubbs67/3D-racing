import * as THREE from 'three';
import {
  createBarkTexture,
  createBillboardTexture,
  createContactShadowTexture,
  createCrossStreetTexture,
  createDashboardClusterTexture,
  createFoliageTexture,
  createGlowTexture,
  createHazardTexture,
  createLicensePlateTexture,
  createLowClearanceSignTexture,
  createPoliceBodyLiveryTexture,
  createSignTexture,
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
    color: 0x0a1322,
    roughness: 0.04,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    transparent: true,
    opacity: 0.88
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
 * Curved performance tire & alloy wheel (uses LatheGeometry for rounded bulging tire sidewalls!)
 */
function createRealisticWheel(radius = 0.36, width = 0.29, isLeft = true, rimMatOverride = null, caliperMatOverride = null) {
  const s = getSharedAssets();
  const rimMat = rimMatOverride || s.rimMat;
  const caliperMat = caliperMatOverride || s.caliperMat;
  const wheel = new THREE.Group();

  // Rounded curved tire tread & bulging sidewall profile revolved via LatheGeometry
  const hw = width * 0.5;
  const rRim = radius * 0.66;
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
  const tireGeo = new THREE.LatheGeometry(tireProfile, 28);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, s.tireMat);
  tire.castShadow = true;
  wheel.add(tire);

  // Outer metallic concave alloy rim lip
  const rimOuter = new THREE.Mesh(new THREE.TorusGeometry(rRim, 0.022, 10, 24), rimMat);
  rimOuter.rotation.y = Math.PI / 2;
  rimOuter.position.x = isLeft ? -hw * 0.78 : hw * 0.78;
  wheel.add(rimOuter);

  // Recessed dark barrel
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(rRim * 0.96, rRim * 0.96, width * 0.86, 20), s.darkMetalMat);
  barrel.rotation.z = Math.PI / 2;
  wheel.add(barrel);

  // Vented brake disc rotor inside
  const rotor = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, 0.04, 18), s.rotorMat);
  rotor.rotation.z = Math.PI / 2;
  rotor.position.x = isLeft ? -0.02 : 0.02;
  wheel.add(rotor);

  // Curved performance brake caliper
  const caliper = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.42, 0.045, 8, 12, Math.PI * 0.42), caliperMat);
  caliper.rotation.y = Math.PI / 2;
  caliper.rotation.x = 0.5;
  caliper.position.x = isLeft ? -0.04 : 0.04;
  wheel.add(caliper);

  // 5 sculpted curved Y-spokes
  const faceX = isLeft ? -hw * 0.72 : hw * 0.72;
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, rRim * 1.88, 8), rimMat);
    spoke.position.x = faceX;
    spoke.rotation.x = angle;
    wheel.add(spoke);
  }

  // Center lug cap
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), s.chromeMat);
  hub.scale.set(0.45, 1, 1);
  hub.position.x = faceX;
  wheel.add(hub);

  return wheel;
}

/**
 * Curved Aerodynamic Teardrop Side Mirror
 */
function createCurvedSideMirror(side, paintMat) {
  const s = getSharedAssets();
  const group = new THREE.Group();

  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.16, 10), s.carbonMat);
  stalk.rotation.z = side * -1.1;
  stalk.position.set(side * 0.04, 0.0, 0);
  group.add(stalk);

  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), paintMat);
  cap.scale.set(1.25, 0.65, 0.92);
  cap.position.set(side * 0.13, 0.04, 0.02);
  group.add(cap);

  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.068, 14),
    new THREE.MeshStandardMaterial({ color: 0xd0e2f7, metalness: 1.0, roughness: 0.05 })
  );
  glass.scale.set(1.35, 0.72, 1);
  glass.position.set(side * 0.13, 0.04, 0.115);
  group.add(glass);

  return group;
}

/**
 * Curved Sculpted Fender Wheel Arch Lip
 */
function createWheelArchLip(radius, tube, mat) {
  const arch = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, 22, Math.PI), mat);
  arch.rotation.y = Math.PI / 2;
  return arch;
}

/**
 * Hyper-Realistic Player Getaway Car (customizable paint, rims, body silhouette, spoiler & nitro flames!)
 */
export function createPlayerCar(carSpec = null) {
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

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: paintHex,
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
    reflectivity: 1.0
  });
  const customRimMat = new THREE.MeshStandardMaterial({ color: rimHex, roughness: 0.16, metalness: 0.92 });
  const customCaliperMat = new THREE.MeshStandardMaterial({ color: caliperHex, roughness: 0.28, metalness: 0.42 });

  root.add(createContactShadow(2.85, 5.25, 0.88));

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

  const bodyGeo = createLoftedCarBodyGeometry({
    length: carLength,
    uSegs: 44,
    vSegs: 32,
    profileFn(u) {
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
    }
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  root.add(bodyMesh);

  // Smooth curved wheel-arch flares dynamically matched to each body style's exact track width & wheelbase!
  for (const [fx, fz] of [
    [-(frontWheelX + 0.02), -axleZ],
    [frontWheelX + 0.02, -axleZ],
    [-(rearWheelX + 0.02), axleZ],
    [rearWheelX + 0.02, axleZ]
  ]) {
    const lip = createWheelArchLip(0.41, 0.045, paintMat);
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
  const splitterMesh = new THREE.Mesh(new THREE.TubeGeometry(splitterCurve, 24, 0.055, 10, false), s.carbonMat);
  splitterMesh.scale.set(1, 0.52, 1);
  splitterMesh.position.set(0, 0.22, -(halfL - 0.04));
  root.add(splitterMesh);

  // Curved aggressive front air intake mouth
  const grilleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 0.36, -(halfL - 0.10)),
    new THREE.Vector3(0, 0.36, -halfL),
    new THREE.Vector3(0.62, 0.36, -(halfL - 0.10))
  ]);
  const grilleMesh = new THREE.Mesh(new THREE.TubeGeometry(grilleCurve, 18, 0.085, 8, false), s.darkMetalMat);
  root.add(grilleMesh);

  // Curved rear diffuser & clearly visible license plate mounted cleanly proud of every bumper!
  const diffCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-(0.84 + extraWidth), 0.30, halfL - 0.13),
    new THREE.Vector3(0, 0.30, halfL - 0.01),
    new THREE.Vector3(0.84 + extraWidth, 0.30, halfL - 0.13)
  ]);
  const diffMesh = new THREE.Mesh(new THREE.TubeGeometry(diffCurve, 18, 0.09, 8, false), s.carbonMat);
  root.add(diffMesh);

  const plateFrame = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.25, 0.04), s.darkMetalMat);
  plateFrame.position.set(0, 0.53, halfL + 0.015);
  root.add(plateFrame);

  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.45, 0.21),
    new THREE.MeshStandardMaterial({ map: s.plateTex, roughness: 0.35, emissive: 0x262c38 })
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

  // Curved teardrop side mirrors
  for (const side of [-1, 1]) {
    const mirror = createCurvedSideMirror(side, paintMat);
    mirror.position.set(side * 0.92, 0.89, -0.50);
    root.add(mirror);
  }

  // --- 3. CURVED WRAP-AROUND GLASS CANOPY & CROWNED ROOF (Exterior Chase View) ---
  const exteriorCabinGroup = new THREE.Group();
  const { glassGeo, roofGeo } = createCurvedCanopyGeometries({
    zStart: -1.04,
    zEnd: 1.66,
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

  const cabinGlass = new THREE.Mesh(glassGeo, s.glassMat);
  cabinGlass.castShadow = true;
  exteriorCabinGroup.add(cabinGlass);

  const roofShell = new THREE.Mesh(roofGeo, carbonRoof ? s.carbonMat : paintMat);
  roofShell.castShadow = true;
  exteriorCabinGroup.add(roofShell);
  root.add(exteriorCabinGroup);

  // --- 4. CURVED WRAP-AROUND LED HEADLIGHTS & TAILLIGHT SIGNATURE ---
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff4dc,
    emissiveIntensity: 5.5
  });
  for (const side of [-1, 1]) {
    const hlCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * (0.44 + extraWidth * 0.4), 0.56, -(halfL - 0.10)),
      new THREE.Vector3(side * (0.68 + extraWidth * 0.7), 0.61, -(halfL - 0.22)),
      new THREE.Vector3(side * (0.86 + extraWidth), 0.68, -(halfL - 0.46))
    ]);
    const hlMesh = new THREE.Mesh(new THREE.TubeGeometry(hlCurve, 14, 0.042, 8, false), headlightMat);
    root.add(hlMesh);
  }

  const tailMat = new THREE.MeshStandardMaterial({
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
  const tailBlade = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 24, 0.036, 8, false), tailMat);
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
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.22, 14), s.chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.30, halfL);
    root.add(pipe);
  }

  for (const ex of [-0.50, 0.50]) {
    const flameGroup = new THREE.Group();
    flameGroup.position.set(ex, 0.30, halfL + 0.10);

    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.15, 1.55, 12), flameOuterMat);
    outer.rotation.x = Math.PI / 2;
    outer.position.z = 0.75;
    flameGroup.add(outer);

    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.95, 10), flameInnerMat);
    inner.rotation.x = Math.PI / 2;
    inner.position.z = 0.45;
    flameGroup.add(inner);

    flameGroup.visible = false;
    root.add(flameGroup);
    nitroFlames.push(flameGroup);
  }

  // Curved Performance Wheels (dynamically aligned to exact front & rear track width on ALL 100 cars!)
  const wheels = [];
  for (const [wx, wy, wz, isLeft] of [
    [-frontWheelX, 0.36, -axleZ, true],
    [frontWheelX, 0.36, -axleZ, false],
    [-rearWheelX, 0.36, axleZ, true],
    [rearWheelX, 0.36, axleZ, false]
  ]) {
    const w = createRealisticWheel(0.36, 0.29, isLeft, customRimMat, customCaliperMat);
    w.position.set(wx, wy, wz);
    root.add(w);
    wheels.push(w);
  }

  root.userData = {
    wheels,
    nitroFlames,
    tailMat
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
  const sedanBodyGeo = createLoftedCarBodyGeometry({
    length: 4.72,
    uSegs: 52,
    vSegs: 40,
    profileFn(u) {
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
    }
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

  const cabin = new THREE.Mesh(glassGeo, s.glassMat);
  cabin.castShadow = true;
  root.add(cabin);

  const roof = new THREE.Mesh(roofGeo, whitePaintMat);
  roof.castShadow = true;
  root.add(roof);

  // Curved side mirrors
  for (const side of [-1, 1]) {
    const mirror = createCurvedSideMirror(side, blackPaintMat);
    mirror.position.set(side * 0.94, 0.93, -0.52);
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
    const hlCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.48, 0.64, -2.30),
      new THREE.Vector3(side * 0.72, 0.66, -2.20),
      new THREE.Vector3(side * 0.86, 0.69, -2.02)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(hlCurve, 12, 0.048, 8, false), hlMat));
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
    blueLight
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
