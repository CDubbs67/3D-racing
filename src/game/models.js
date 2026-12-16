import * as THREE from 'three';
import {
  createContactShadowTexture,
  createDashboardClusterTexture,
  createGlowTexture,
  createHazardTexture,
  createLicensePlateTexture,
  createLowClearanceSignTexture,
  createPoliceDoorTexture
} from './textures.js';

const shared = {};

function getSharedAssets() {
  if (shared.initialized) return shared;
  shared.initialized = true;

  shared.hazardTex = createHazardTexture('#f5b82e', '#14161c');
  shared.orangeHazardTex = createHazardTexture('#ff5e00', '#f0f3f9');
  shared.policeDoorTex = createPoliceDoorTexture();
  shared.plateTex = createLicensePlateTexture('OUTLAW');
  shared.copPlateTex = createLicensePlateTexture('911-PD');
  shared.lowSignTex = createLowClearanceSignTexture();
  shared.clusterTex = createDashboardClusterTexture();
  shared.shadowTex = createContactShadowTexture();

  shared.redGlowTex = createGlowTexture('rgba(255,34,62,1)', 'rgba(255,34,62,0)');
  shared.blueGlowTex = createGlowTexture('rgba(32,144,255,1)', 'rgba(32,144,255,0)');
  shared.whiteGlowTex = createGlowTexture('rgba(255,248,232,1)', 'rgba(255,248,232,0)');
  shared.amberGlowTex = createGlowTexture('rgba(255,186,62,1)', 'rgba(255,186,62,0)');

  shared.tireMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.88, metalness: 0.08 });
  shared.rimMat = new THREE.MeshStandardMaterial({ color: 0xd9e1ec, roughness: 0.16, metalness: 0.94 });
  shared.rotorMat = new THREE.MeshStandardMaterial({ color: 0x8b93a2, roughness: 0.35, metalness: 0.85 });
  shared.caliperMat = new THREE.MeshStandardMaterial({ color: 0xd91c2b, roughness: 0.3, metalness: 0.4 });
  shared.carbonMat = new THREE.MeshStandardMaterial({ color: 0x191d26, roughness: 0.36, metalness: 0.42 });
  shared.chromeMat = new THREE.MeshStandardMaterial({ color: 0xeaf0f8, roughness: 0.08, metalness: 0.98 });
  shared.steelMat = new THREE.MeshStandardMaterial({ color: 0x5d6778, roughness: 0.42, metalness: 0.78 });
  shared.darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e232e, roughness: 0.45, metalness: 0.72 });

  shared.glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1422,
    roughness: 0.05,
    metalness: 0.1,
    transmission: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
    transparent: true,
    opacity: 0.86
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

function createContactShadow(width, depth, opacity = 0.82) {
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

/**
 * Multi-spoke alloy wheel with tire sidewall bevel, brake rotor & red caliper
 */
function createRealisticWheel(radius = 0.36, width = 0.28, isLeft = true) {
  const s = getSharedAssets();
  const wheel = new THREE.Group();

  // Outer rubber tire
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 24), s.tireMat);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  wheel.add(tire);

  // Outer metallic rim lip
  const rimOuter = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.68, radius * 0.68, width + 0.015, 20), s.rimMat);
  rimOuter.rotation.z = Math.PI / 2;
  wheel.add(rimOuter);

  // Recessed dark barrel
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.60, radius * 0.60, width + 0.02, 18), s.darkMetalMat);
  barrel.rotation.z = Math.PI / 2;
  wheel.add(barrel);

  // Vented brake rotor inside
  const rotor = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, 0.04, 16), s.rotorMat);
  rotor.rotation.z = Math.PI / 2;
  rotor.position.x = isLeft ? -0.02 : 0.02;
  wheel.add(rotor);

  // Red brake caliper
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.11), s.caliperMat);
  caliper.position.set(isLeft ? -0.04 : 0.04, 0.06, -0.14);
  wheel.add(caliper);

  // 5 twin alloy spokes
  const faceX = isLeft ? -width * 0.44 : width * 0.44;
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.045, radius * 1.18, 0.042), s.rimMat);
    spoke.position.x = faceX;
    spoke.rotation.x = angle;
    wheel.add(spoke);
  }

  // Center lug hub
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, width + 0.04, 12), s.chromeMat);
  hub.rotation.z = Math.PI / 2;
  wheel.add(hub);

  return wheel;
}

/**
 * Helper to extrude a realistic sculpted car side silhouette along X (centered at X = 0)
 */
function createExtrudedProfile(points, width, bevelSize = 0.09) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize,
    bevelThickness: bevelSize
  });
  // Center on X and align profile X -> -Z so car faces -Z
  geo.translate(0, 0, -width / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Hyper-Realistic Player Getaway Sports Coupe (with full enclosed interior & roof for Cockpit View!)
 */
export function createPlayerCar() {
  const s = getSharedAssets();
  const root = new THREE.Group();

  // Automotive metallic crimson clearcoat paint
  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xb81128,
    roughness: 0.16,
    metalness: 0.78,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 1.0
  });

  // Ground contact shadow
  root.add(createContactShadow(2.8, 5.2, 0.88));

  // --- Exterior Sculpted Lower Body (always visible, including hood & fenders in Cockpit view!) ---
  const lowerProfile = [
    [-2.22, 0.30], // rear bumper low
    [-2.26, 0.68], // rear deck corner
    [-1.75, 0.84], // trunk lip
    [-0.95, 0.88], // beltline rear
    [0.85, 0.86],  // windshield cowl
    [1.82, 0.72],  // sloped hood nose
    [2.24, 0.54],  // front bumper upper
    [2.22, 0.26],  // front splitter edge
    [1.85, 0.24],
    [-1.85, 0.24]
  ];
  const lowerGeo = createExtrudedProfile(lowerProfile, 1.80, 0.10);
  const lowerBody = new THREE.Mesh(lowerGeo, paintMat);
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  root.add(lowerBody);

  // Sculpted Hood Power Bulge & Carbon Vents (visible out the windshield in Cockpit View!)
  const hoodBulge = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 1.25), paintMat);
  hoodBulge.position.set(0, 0.84, -1.25);
  hoodBulge.rotation.x = 0.08;
  root.add(hoodBulge);

  for (const vx of [-0.48, 0.48]) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.42), s.carbonMat);
    vent.position.set(vx, 0.84, -1.28);
    vent.rotation.x = 0.09;
    root.add(vent);
  }

  // Widebody fender flares over all 4 wheels
  for (const [fx, fz] of [
    [-0.98, -1.34],
    [0.98, -1.34],
    [-1.0, 1.34],
    [1.0, 1.34]
  ]) {
    const flare = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.96), paintMat);
    flare.position.set(fx, 0.56, fz);
    root.add(flare);
  }

  // Front carbon splitter, aggressive mesh radiator grille & intake ducts
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.08, 0.36), s.carbonMat);
  splitter.position.set(0, 0.24, -2.14);
  root.add(splitter);

  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.24, 0.08), s.darkMetalMat);
  grille.position.set(0, 0.44, -2.29);
  root.add(grille);

  // Rear carbon diffuser, quad chrome exhaust tips & California license plate
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.22, 0.22), s.carbonMat);
  diffuser.position.set(0, 0.32, 2.24);
  root.add(diffuser);

  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.22),
    new THREE.MeshStandardMaterial({ map: s.plateTex, roughness: 0.4, emissive: 0x222630 })
  );
  plate.position.set(0, 0.52, 2.34);
  root.add(plate);

  // Carbon GT Wing Spoiler
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.06, 0.32), s.carbonMat);
  wing.position.set(0, 1.08, 2.02);
  wing.rotation.x = 0.1;
  wing.castShadow = true;
  root.add(wing);
  for (const sx of [-0.98, 0.98]) {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.38), paintMat);
    endplate.position.set(sx, 1.07, 2.02);
    root.add(endplate);
  }
  for (const sx of [-0.58, 0.58]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.16), s.darkMetalMat);
    strut.position.set(sx, 0.92, 1.98);
    root.add(strut);
  }

  // Side Wing Mirrors (visible in both exterior AND Cockpit view!)
  for (const mx of [-1.06, 1.06]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.08), s.carbonMat);
    arm.position.set(mx * 0.94, 0.91, -0.52);
    root.add(arm);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.18), paintMat);
    housing.position.set(mx, 0.95, -0.48);
    root.add(housing);
    const mirrorGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.19, 0.10),
      new THREE.MeshStandardMaterial({ color: 0xc8daf0, metalness: 1.0, roughness: 0.05 })
    );
    mirrorGlass.position.set(mx, 0.95, -0.388);
    root.add(mirrorGlass);
  }

  // --- Exterior Greenhouse / Roof Group (shown in Chase View; replaced by full hollow Interior Cabin in Cockpit View!) ---
  const exteriorCabinGroup = new THREE.Group();
  const cabinProfile = [
    [-1.48, 0.84], // fastback rear glass base
    [-0.56, 1.34], // roof rear
    [0.32, 1.35],  // roof front
    [0.98, 0.85]   // windshield base
  ];
  const glassGeo = createExtrudedProfile(cabinProfile, 1.46, 0.06);
  const cabinGlass = new THREE.Mesh(glassGeo, s.glassMat);
  cabinGlass.castShadow = true;
  exteriorCabinGroup.add(cabinGlass);

  // Sculpted painted roof panel & rear louvers
  const roofProfile = [
    [-0.64, 1.32],
    [-0.55, 1.39],
    [0.32, 1.39],
    [0.42, 1.32]
  ];
  const roofMesh = new THREE.Mesh(createExtrudedProfile(roofProfile, 1.36, 0.04), paintMat);
  roofMesh.castShadow = true;
  exteriorCabinGroup.add(roofMesh);
  root.add(exteriorCabinGroup);

  // --- Realistic LED Headlights + Volumetric Cones + LED Taillight Bar ---
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff4dc,
    emissiveIntensity: 5.0
  });
  for (const hx of [-0.70, 0.70]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.12), headlightMat);
    hl.position.set(hx, 0.62, -2.22);
    hl.rotation.y = hx < 0 ? 0.16 : -0.16;
    root.add(hl);

    // Volumetric dusk headlight beam cone
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(1.75, 16, 14, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfff1d6,
        transparent: true,
        opacity: 0.045,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.set(hx, 0.56, -10.2);
    root.add(beam);
  }

  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xff1932,
    emissive: 0xff162e,
    emissiveIntensity: 3.8
  });
  // Recessed taillight housing + dual LED signature rings & center lightbar
  const tailBacking = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.22, 0.08), s.darkMetalMat);
  tailBacking.position.set(0, 0.68, 2.28);
  root.add(tailBacking);

  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.06, 0.05), tailMat);
  tailBar.position.set(0, 0.71, 2.32);
  root.add(tailBar);

  for (const tx of [-0.66, 0.66]) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.06), tailMat);
    pod.position.set(tx, 0.66, 2.32);
    root.add(pod);
  }

  // Quad Chrome Exhaust Tips & Nitro Afterburner Flames
  const nitroFlames = [];
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0x00d9ff,
    transparent: true,
    opacity: 0.85,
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

  for (const ex of [-0.60, -0.44, 0.44, 0.60]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12), s.chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.30, 2.32);
    root.add(pipe);
  }

  for (const ex of [-0.52, 0.52]) {
    const flameGroup = new THREE.Group();
    flameGroup.position.set(ex, 0.30, 2.40);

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

  // Wheels
  const wheels = [];
  for (const [wx, wy, wz, isLeft] of [
    [-0.98, 0.36, -1.34, true],
    [0.98, 0.36, -1.34, false],
    [-1.00, 0.36, 1.34, true],
    [1.00, 0.36, 1.34, false]
  ]) {
    const w = createRealisticWheel(0.36, 0.28, isLeft);
    w.position.set(wx, wy, wz);
    root.add(w);
    wheels.push(w);
  }

  // =========================================================================
  // FULL ENCLOSED HYPER-REALISTIC INTERIOR COCKPIT (WITH REAL ROOF HEADLINER!)
  // =========================================================================
  const cockpitGroup = new THREE.Group();
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x13161e, roughness: 0.78, metalness: 0.08 });
  const alcantaraMat = new THREE.MeshStandardMaterial({ color: 0x1a1e28, roughness: 0.92, metalness: 0.04 });
  const stitchRedMat = new THREE.MeshBasicMaterial({ color: 0xd92638 });

  // 1) REAL INTERIOR ROOF HEADLINER + EXTERIOR ROOF CAP + WINDSHIELD HEADER RAIL
  const interiorRoof = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.09, 1.72), alcantaraMat);
  interiorRoof.position.set(0, 1.48, 0.22);
  cockpitGroup.add(interiorRoof);

  // Painted exterior roof shell directly on top of headliner
  const cockpitExteriorRoof = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.04, 1.70), paintMat);
  cockpitExteriorRoof.position.set(0, 1.53, 0.22);
  cockpitGroup.add(cockpitExteriorRoof);

  // Thick front windshield header bar (visibly frames top of screen!)
  const headerBar = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.11, 0.22), leatherMat);
  headerBar.position.set(0, 1.42, -0.54);
  headerBar.rotation.x = 0.18;
  cockpitGroup.add(headerBar);

  // Left & Right Sun Visors tucked cleanly under the roof header
  for (const vx of [-0.42, 0.42]) {
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.045, 0.22), alcantaraMat);
    visor.position.set(vx, 1.385, -0.42);
    visor.rotation.x = 0.14;
    cockpitGroup.add(visor);
  }

  // Overhead Dome Light / Map Console
  const domeHousing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.20), leatherMat);
  domeHousing.position.set(0, 1.42, -0.28);
  cockpitGroup.add(domeHousing);
  const domeLens = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.02, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xffecd2 })
  );
  domeLens.position.set(0, 1.39, -0.28);
  cockpitGroup.add(domeLens);

  // 3D Interior Rearview Mirror Mount Stem hanging from the roof header
  const mirrorStem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 8), s.darkMetalMat);
  mirrorStem.position.set(0, 1.36, -0.48);
  mirrorStem.rotation.x = 0.35;
  cockpitGroup.add(mirrorStem);

  // 2) ENCLOSED SIDE ROOF RAILS, A-PILLARS, B-PILLARS & DOOR CARDS
  for (const side of [-1, 1]) {
    // Angled Windshield A-Pillar (connects dashboard up to roof header)
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.78, 0.11), alcantaraMat);
    aPillar.position.set(side * 0.76, 1.15, -0.74);
    aPillar.rotation.x = -0.56;
    aPillar.rotation.z = side * 0.06;
    cockpitGroup.add(aPillar);

    // Side Roof Rail running back from A-pillar to B-pillar
    const roofRail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 1.58), alcantaraMat);
    roofRail.position.set(side * 0.76, 1.44, 0.20);
    cockpitGroup.add(roofRail);

    // Rear B-Pillar
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.68, 0.14), alcantaraMat);
    bPillar.position.set(side * 0.78, 1.08, 0.65);
    cockpitGroup.add(bPillar);

    // Interior Door Card & Sill
    const doorCard = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 1.55), leatherMat);
    doorCard.position.set(side * 0.84, 0.74, -0.05);
    cockpitGroup.add(doorCard);

    // Red leather accent trim strip on door
    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.025, 1.25), stitchRedMat);
    doorTrim.position.set(side * 0.77, 0.84, -0.05);
    cockpitGroup.add(doorTrim);
  }

  // Subtle angled realistic glass windshield pane + resting windshield wipers
  const windshieldPane = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 0.74), s.interiorWindshieldMat);
  windshieldPane.position.set(0, 1.13, -0.76);
  windshieldPane.rotation.x = -0.62;
  cockpitGroup.add(windshieldPane);

  for (const wx of [-0.30, 0.25]) {
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.018, 0.024), s.darkMetalMat);
    wiper.position.set(wx, 0.88, -0.98);
    wiper.rotation.z = 0.08;
    cockpitGroup.add(wiper);
  }

  // 3) SCULPTED LEATHER DASHBOARD, INSTRUMENT CLUSTER & CARBON CENTER CONSOLE
  const dashBase = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.34, 0.66), leatherMat);
  dashBase.position.set(0, 0.78, -0.68);
  cockpitGroup.add(dashBase);

  // Red contrast stitched dash trim
  const dashStitch = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.016, 0.02), stitchRedMat);
  dashStitch.position.set(0, 0.94, -0.36);
  cockpitGroup.add(dashStitch);

  // Driver gauge binnacle hood
  const binnacle = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.36), leatherMat);
  binnacle.position.set(-0.36, 0.98, -0.58);
  cockpitGroup.add(binnacle);

  // Illuminated analog+digital gauge screen
  const clusterPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.15),
    new THREE.MeshBasicMaterial({ map: s.clusterTex })
  );
  clusterPlane.position.set(-0.36, 0.96, -0.41);
  clusterPlane.rotation.x = -0.18;
  cockpitGroup.add(clusterPlane);

  // Live animated Speedometer & RPM needles on the 3D dashboard!
  const needleGeo = new THREE.BoxGeometry(0.008, 0.055, 0.006);
  needleGeo.translate(0, 0.022, 0);
  const needleMat = new THREE.MeshBasicMaterial({ color: 0xff2a4b });

  const rpmNeedle = new THREE.Mesh(needleGeo, needleMat);
  rpmNeedle.position.set(-0.47, 0.955, -0.402);
  cockpitGroup.add(rpmNeedle);

  const speedNeedle = new THREE.Mesh(needleGeo, needleMat);
  speedNeedle.position.set(-0.245, 0.955, -0.402);
  cockpitGroup.add(speedNeedle);

  // Center Infotainment Screen & Carbon Console
  const centerConsole = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.95), s.carbonMat);
  centerConsole.position.set(0.06, 0.66, -0.18);
  cockpitGroup.add(centerConsole);

  const navScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.15),
    new THREE.MeshBasicMaterial({ color: 0x0d2b45 })
  );
  navScreen.position.set(0.08, 0.94, -0.46);
  navScreen.rotation.y = -0.18;
  cockpitGroup.add(navScreen);

  const navRoadLine = new THREE.Mesh(
    new THREE.PlaneGeometry(0.03, 0.12),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff })
  );
  navRoadLine.position.set(0.08, 0.94, -0.456);
  navRoadLine.rotation.y = -0.18;
  cockpitGroup.add(navRoadLine);

  // 4) SPORTS STEERING WHEEL WITH CARBON TRIM & SHIFT PADDLES
  const steeringWheel = new THREE.Group();
  steeringWheel.position.set(-0.36, 0.92, -0.22);
  steeringWheel.rotation.x = -0.32;

  const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.023, 12, 28), leatherMat);
  steeringWheel.add(rimTorus);

  // Red 12-o'clock motorsport centering stripe
  const rallyMark = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.052, 0.052), stitchRedMat);
  rallyMark.position.set(0, 0.185, 0);
  steeringWheel.add(rallyMark);

  // Metallic spokes + airbag center pad
  const hubPad = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.045, 16), leatherMat);
  hubPad.rotation.x = Math.PI / 2;
  steeringWheel.add(hubPad);

  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.022, 12), s.chromeMat);
  emblem.position.set(0, 0, 0.025);
  steeringWheel.add(emblem);

  const barH = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.034, 0.022), s.steelMat);
  steeringWheel.add(barH);
  const barV = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.16, 0.022), s.steelMat);
  barV.position.set(0, -0.095, 0);
  steeringWheel.add(barV);

  // Aluminum Shift Paddles behind the wheel
  for (const px of [-0.12, 0.12]) {
    const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.11, 0.012), s.chromeMat);
    paddle.position.set(px, 0.03, -0.04);
    steeringWheel.add(paddle);
  }

  cockpitGroup.add(steeringWheel);

  // Subtle ambient red/blue interior cabin reflection light (animated with police sirens!)
  const cabinSirenLight = new THREE.PointLight(0xff2244, 0, 3.2, 2);
  cabinSirenLight.position.set(0, 1.15, 0.15);
  cockpitGroup.add(cabinSirenLight);

  cockpitGroup.visible = false;
  root.add(cockpitGroup);

  // Powerful forward LED headlamp SpotLight
  const headlight = new THREE.SpotLight(0xfff4df, 42, 65, Math.PI / 4.0, 0.52, 1.25);
  headlight.position.set(0, 0.72, -2.15);
  headlight.target.position.set(0, 0, -28);
  root.add(headlight);
  root.add(headlight.target);

  root.userData = {
    wheels,
    nitroFlames,
    cockpitGroup,
    steeringWheel,
    exteriorCabinGroup,
    tailMat,
    rpmNeedle,
    speedNeedle,
    cabinSirenLight
  };

  return root;
}

/**
 * Hyper-Realistic Police Interceptor Cruiser (Black & White Livery, Decals, Push-Bumper, Polycarbonate Lightbar)
 */
export function createPoliceCar(withDynamicLights = true) {
  const s = getSharedAssets();
  const root = new THREE.Group();

  const blackPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d1118,
    roughness: 0.15,
    metalness: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const whitePaintMat = new THREE.MeshPhysicalMaterial({
    color: 0xeff3fa,
    roughness: 0.18,
    metalness: 0.3,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });
  const doorDecalMat = new THREE.MeshPhysicalMaterial({
    map: s.policeDoorTex,
    roughness: 0.22,
    metalness: 0.22,
    clearcoat: 0.9
  });

  // Ground contact shadow
  root.add(createContactShadow(2.9, 5.4, 0.88));

  // Sculpted interceptor sedan body
  const sedanProfile = [
    [-2.28, 0.32],
    [-2.30, 0.78],
    [-1.78, 0.88],
    [-1.12, 0.92],
    [0.92, 0.90],
    [1.88, 0.78],
    [2.30, 0.62],
    [2.32, 0.30],
    [1.90, 0.26],
    [-1.92, 0.26]
  ];
  const lowerBody = new THREE.Mesh(createExtrudedProfile(sedanProfile, 1.84, 0.09), blackPaintMat);
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  root.add(lowerBody);

  // White police side doors with crisp POLICE 911 graphics
  for (const side of [-1, 1]) {
    const doorPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 0.56), doorDecalMat);
    doorPanel.position.set(side * 1.015, 0.58, 0.04);
    doorPanel.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    root.add(doorPanel);
  }

  // Sculpted cabin glass & white interceptor roof
  const cabinProfile = [
    [-1.36, 0.88],
    [-0.78, 1.40],
    [0.44, 1.41],
    [1.04, 0.88]
  ];
  const cabin = new THREE.Mesh(createExtrudedProfile(cabinProfile, 1.54, 0.06), s.glassMat);
  cabin.castShadow = true;
  root.add(cabin);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 1.38), whitePaintMat);
  roof.position.set(0, 1.43, 0.14);
  root.add(roof);

  // Heavy matte steel front push-bumper / ram bar + auxiliary red/blue grille strobes
  const bullMain = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.12, 0.12), s.darkMetalMat);
  bullMain.position.set(0, 0.66, -2.44);
  root.add(bullMain);
  const bullLow = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.12, 0.12), s.darkMetalMat);
  bullLow.position.set(0, 0.42, -2.44);
  root.add(bullLow);
  for (const bx of [-0.52, 0.52]) {
    const upright = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.58, 0.24), s.darkMetalMat);
    upright.position.set(bx, 0.56, -2.40);
    root.add(upright);
  }

  // Front grille & high-intensity LED headlights + volumetric beams
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.28, 0.08), s.darkMetalMat);
  grille.position.set(0, 0.58, -2.35);
  root.add(grille);

  const hlMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe6f3ff,
    emissiveIntensity: 4.5
  });
  for (const hx of [-0.70, 0.70]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.08), hlMat);
    hl.position.set(hx, 0.66, -2.35);
    root.add(hl);

    const hlGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: s.whiteGlowTex, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    hlGlow.scale.set(1.6, 1.6, 1);
    hlGlow.position.set(hx, 0.66, -2.42);
    root.add(hlGlow);

    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 12, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xdff0ff,
        transparent: true,
        opacity: 0.038,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.set(hx, 0.58, -8.3);
    root.add(beam);
  }

  // Rear license plate & taillights
  const copPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.22),
    new THREE.MeshStandardMaterial({ map: s.copPlateTex, roughness: 0.4 })
  );
  copPlate.position.set(0, 0.54, 2.38);
  root.add(copPlate);

  const copTail = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 0.12, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xff1a30, emissive: 0xcc1020, emissiveIntensity: 2.2 })
  );
  copTail.position.set(0, 0.72, 2.36);
  root.add(copTail);

  // Aerodynamic Translucent LED Roof Lightbar
  const barMount = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.06, 0.26), s.darkMetalMat);
  barMount.position.set(0, 1.50, -0.06);
  root.add(barMount);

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

  const redPod = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.24), redBeaconMat);
  redPod.position.set(-0.34, 1.58, -0.06);
  root.add(redPod);

  const bluePod = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.24), blueBeaconMat);
  bluePod.position.set(0.34, 1.58, -0.06);
  root.add(bluePod);

  // Auxiliary push-bumper grille strobes!
  const grilleRed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.06), redBeaconMat);
  grilleRed.position.set(-0.24, 0.66, -2.46);
  root.add(grilleRed);
  const grilleBlue = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.06), blueBeaconMat);
  grilleBlue.position.set(0.24, 0.66, -2.46);
  root.add(grilleBlue);

  const redGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: s.redGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  redGlow.scale.set(3.8, 3.8, 1);
  redGlow.position.set(-0.36, 1.65, -0.06);
  root.add(redGlow);

  const blueGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: s.blueGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  blueGlow.scale.set(3.8, 3.8, 1);
  blueGlow.position.set(0.36, 1.65, -0.06);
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

  // Wheels
  const wheels = [];
  for (const [wx, wy, wz, isLeft] of [
    [-1.0, 0.36, -1.40, true],
    [1.0, 0.36, -1.40, false],
    [-1.0, 0.36, 1.40, true],
    [1.0, 0.36, 1.40, false]
  ]) {
    const w = createRealisticWheel(0.36, 0.28, isLeft);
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

    // Tipped galvanized steel ribbed trash bin
    const binGroup = new THREE.Group();
    const binBody = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.31, 0.98, 18), metalBinMat);
    binBody.castShadow = true;
    binGroup.add(binBody);
    // Corrugated steel ribs around can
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

    // Metal lid knocked aside
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.06, 18), metalBinMat);
    lid.position.set(-0.98, 0.04, 0.46);
    lid.rotation.x = 0.14;
    group.add(lid);

    // Crinkled glossy black garbage bags with tied top knots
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

    // Crushed taped shipping box
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.46, 0.56), cardboardMat);
    box.position.set(0.76, 0.23, -0.34);
    box.rotation.y = -0.38;
    box.castShadow = true;
    group.add(box);

    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.02, 0.12), tapeMat);
    tape.position.set(0.76, 0.465, -0.34);
    tape.rotation.y = -0.38;
    group.add(tape);

    // Broken wooden pallet plank + scattered soda cans & paper debris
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

    // Concrete foundation blocks + galvanized steel bent truss posts straddling the lane
    for (const px of [-1.24, 1.24]) {
      const concreteBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.46), hazardMat);
      concreteBase.position.set(px, 0.19, 0);
      group.add(concreteBase);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 2.38, 12), s.steelMat);
      post.position.set(px, 1.20, 0);
      post.castShadow = true;
      group.add(post);
    }

    // Sagging low-clearance truss beam right at windshield/roof height!
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.22, 0.22), hazardMat);
    crossBeam.position.set(0, 1.84, 0);
    crossBeam.rotation.z = -0.045;
    crossBeam.castShadow = true;
    group.add(crossBeam);

    // Authentic yellow/black "LOW SIGNAL 5' 2"" plaque mounted beside the stoplight
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.38, 0.05),
      new THREE.MeshStandardMaterial({ map: s.lowSignTex, roughness: 0.35 })
    );
    plaque.position.set(0.76, 1.62, 0.15);
    plaque.rotation.z = -0.05;
    group.add(plaque);

    // Authentic Traffic Light Housing with Backplate & Arched Hooded Visors over each lens!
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

      // Arched metal traffic-light sun hood visor
      const visor = new THREE.Mesh(visorGeo, housingMat);
      visor.rotation.x = Math.PI / 2;
      visor.position.set(0, ly + 0.01, 0.28);
      signalGroup.add(visor);
    }

    // Bright red optical flare sprite + red asphalt reflection pool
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

      // Weighting sandbags over the feet
      const sandbag = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), sandbagMat);
      sandbag.scale.set(1.3, 0.52, 0.9);
      sandbag.position.set(lx, 0.11, 0);
      group.add(sandbag);

      // Flashing amber highway beacon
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

      // Heavy rubber tire ring weighting base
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

  const arm = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.11, 0.12), s.steelMat);
  arm.position.set(-side * 1.35, 8.1, 0);
  arm.rotation.z = side * 0.08;
  group.add(arm);

  const fixture = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.32), s.darkMetalMat);
  fixture.position.set(-side * 2.5, 8.22, 0);
  group.add(fixture);

  const bulb = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.08, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xffe4b0 })
  );
  bulb.position.set(-side * 2.5, 8.14, 0);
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

  // Projected pool of warm streetlight on the wet highway asphalt!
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
