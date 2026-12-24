import * as THREE from 'three';

/**
 * High-resolution procedural PBR textures (Albedo, Normal/Bump, Roughness, Sky HDRI, Decals)
 * crafted for photorealistic lighting, clearcoat reflections, and weathered asphalt depth.
 */

// Deterministic pseudo-random helper for clean procedural detail
function mulberry32(seed) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates matched Albedo, Bump, and Roughness maps for hyper-realistic weathered highway asphalt.
 */
export function createRoadPBRMaps() {
  const width = 1024;
  const height = 1024;
  const rand = mulberry32(42099);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const actx = albedoCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bctx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rctx = roughCanvas.getContext('2d');

  // 1. Base asphalt fill
  actx.fillStyle = '#22262e';
  actx.fillRect(0, 0, width, height);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, width, height);

  // Medium-high roughness base with damp sheen variation
  rctx.fillStyle = '#b4b4b4';
  rctx.fillRect(0, 0, width, height);

  // 2. Subtle patchy asphalt discoloration & damp specular puddles/streaks
  for (let i = 0; i < 90; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const rx = 28 + rand() * 95;
    const ry = 60 + rand() * 210;
    const darker = rand() > 0.45;
    const gradA = actx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
    gradA.addColorStop(0, darker ? 'rgba(12, 14, 19, 0.32)' : 'rgba(54, 58, 68, 0.18)');
    gradA.addColorStop(1, 'rgba(0,0,0,0)');
    actx.fillStyle = gradA;
    actx.fillRect(x - rx, y - ry, rx * 2, ry * 2);

    // Glossy damp patch in roughness map (darker = smoother/shinier!)
    if (darker) {
      const gradR = rctx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
      gradR.addColorStop(0, 'rgba(38, 38, 38, 0.65)');
      gradR.addColorStop(1, 'rgba(180, 180, 180, 0)');
      rctx.fillStyle = gradR;
      rctx.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    }
  }

  // 3. Fine mineral aggregate speckle (albedo + bump + roughness)
  for (let i = 0; i < 65000; i++) {
    const x = Math.floor(rand() * width);
    const y = Math.floor(rand() * height);
    const v = 24 + Math.floor(rand() * 38);
    const sz = rand() > 0.85 ? 2 : 1;
    actx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 5})`;
    actx.fillRect(x, y, sz, sz);

    const bv = 95 + Math.floor(rand() * 70);
    bctx.fillStyle = `rgb(${bv}, ${bv}, ${bv})`;
    bctx.fillRect(x, y, sz, sz);
  }

  // 4. Longitudinal tar-sealed asphalt cracks
  actx.strokeStyle = 'rgba(10, 11, 15, 0.72)';
  bctx.strokeStyle = 'rgba(30, 30, 30, 0.8)';
  rctx.strokeStyle = 'rgba(55, 55, 55, 0.85)'; // tar is shinier than asphalt
  for (let c = 0; c < 7; c++) {
    let cx = 70 + rand() * (width - 140);
    let cy = rand() * height;
    const segs = 12 + Math.floor(rand() * 14);
    for (const [ctx, lw] of [
      [actx, 2.2],
      [bctx, 2.5],
      [rctx, 3.5]
    ]) {
      ctx.lineWidth = lw;
      ctx.beginPath();
      let tx = cx;
      let ty = cy;
      ctx.moveTo(tx, ty);
      const localRand = mulberry32(1000 + c * 97);
      for (let s = 0; s < segs; s++) {
        tx += (localRand() - 0.5) * 26;
        ty += 14 + localRand() * 34;
        ctx.lineTo(tx, ty);
      }
      ctx.stroke();
    }
  }

  // 5. Worn rubber tire tracks along all 4 lanes (darker + smoother rubber sheen)
  const laneCenters = [width * 0.17, width * 0.39, width * 0.61, width * 0.83];
  for (const cx of laneCenters) {
    for (const wheelOff of [-44, 44]) {
      const gA = actx.createLinearGradient(cx + wheelOff - 28, 0, cx + wheelOff + 28, 0);
      gA.addColorStop(0, 'rgba(10,12,16,0)');
      gA.addColorStop(0.5, 'rgba(10,12,16,0.36)');
      gA.addColorStop(1, 'rgba(10,12,16,0)');
      actx.fillStyle = gA;
      actx.fillRect(cx + wheelOff - 28, 0, 56, height);

      const gR = rctx.createLinearGradient(cx + wheelOff - 24, 0, cx + wheelOff + 24, 0);
      gR.addColorStop(0, 'rgba(90,90,90,0)');
      gR.addColorStop(0.5, 'rgba(65,65,65,0.45)');
      gR.addColorStop(1, 'rgba(90,90,90,0)');
      rctx.fillStyle = gR;
      rctx.fillRect(cx + wheelOff - 24, 0, 48, height);
    }
  }

  // 6. Concrete/asphalt shoulder strips + milled rumble grooves
  actx.fillStyle = '#2d313b';
  actx.fillRect(0, 0, 48, height);
  actx.fillRect(width - 48, 0, 48, height);

  for (let y = 0; y < height; y += 20) {
    actx.fillStyle = 'rgba(12, 14, 18, 0.55)';
    actx.fillRect(10, y, 22, 8);
    actx.fillRect(width - 32, y, 22, 8);
    bctx.fillStyle = '#383838';
    bctx.fillRect(10, y, 22, 8);
    bctx.fillRect(width - 32, y, 22, 8);
  }

  // 7. Crisp highway markings with subtle realistic wear
  const drawWornStripe = (x, y, w, h, color) => {
    actx.fillStyle = color;
    actx.fillRect(x, y, w, h);
    bctx.fillStyle = '#a8a8a8';
    bctx.fillRect(x, y, w, h);
    rctx.fillStyle = '#909090';
    rctx.fillRect(x, y, w, h);
  };

  // Solid outer fog lines (white)
  drawWornStripe(52, 0, 10, height, 'rgba(232, 236, 242, 0.9)');
  drawWornStripe(width - 62, 0, 10, height, 'rgba(232, 236, 242, 0.9)');

  // Center double yellow highway divider
  drawWornStripe(width / 2 - 14, 0, 10, height, 'rgba(238, 178, 36, 0.92)');
  drawWornStripe(width / 2 + 4, 0, 10, height, 'rgba(238, 178, 36, 0.92)');

  // Dashed lane lines + reflective cat's-eye road studs
  const dashX1 = Math.round(width * 0.28);
  const dashX2 = Math.round(width * 0.72);
  for (let y = 24; y < height; y += 128) {
    drawWornStripe(dashX1 - 5, y, 10, 62, 'rgba(228, 233, 242, 0.86)');
    drawWornStripe(dashX2 - 5, y, 10, 62, 'rgba(228, 233, 242, 0.86)');

    // Raised reflective highway stud between dashes
    actx.fillStyle = '#fff9d6';
    actx.fillRect(dashX1 - 4, y + 88, 8, 8);
    actx.fillRect(dashX2 - 4, y + 88, 8, 8);
    bctx.fillStyle = '#ffffff';
    bctx.fillRect(dashX1 - 4, y + 88, 8, 8);
    bctx.fillRect(dashX2 - 4, y + 88, 8, 8);
  }

  // Light abrasion noise over paint so markings feel painted onto asphalt
  for (let i = 0; i < 4200; i++) {
    const x = Math.floor(rand() * width);
    const y = Math.floor(rand() * height);
    actx.fillStyle = 'rgba(28, 32, 40, 0.35)';
    actx.fillRect(x, y, 2, 2);
  }

  const configure = (canvas, isColor = false) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 24);
    tex.anisotropy = 16;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  return {
    map: configure(albedoCanvas, true),
    bumpMap: configure(bumpCanvas, false),
    roughnessMap: configure(roughCanvas, false)
  };
}

/**
 * Realistic equirectangular Golden-Hour / Dusk sky texture used BOTH for the sky dome
 * AND compiled via PMREMGenerator into `scene.environment` so car paint reflects real clouds & sunset!
 */
export function createRealisticSkyTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(7712);

  // Atmospheric gradient (zenith -> upper sky -> golden dusk horizon -> ground bounce)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#091224');
  grad.addColorStop(0.22, '#17294a');
  grad.addColorStop(0.37, '#3b4f73');
  grad.addColorStop(0.45, '#9d6b68');
  grad.addColorStop(0.495, '#e8965c');
  grad.addColorStop(0.52, '#ffbe78');
  grad.addColorStop(0.555, '#59424d');
  grad.addColorStop(0.68, '#1b1d26');
  grad.addColorStop(1.0, '#0d0f15');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Sun glow aligned down -Z highway axis (equirectangular u = 0.75 or 0.25 depending on sphere rotation)
  const sunX = w * 0.5;
  const sunY = h * 0.485;
  const sunHalo = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 210);
  sunHalo.addColorStop(0.0, 'rgba(255, 248, 224, 1)');
  sunHalo.addColorStop(0.08, 'rgba(255, 214, 146, 0.88)');
  sunHalo.addColorStop(0.28, 'rgba(244, 134, 78, 0.42)');
  sunHalo.addColorStop(0.65, 'rgba(166, 78, 92, 0.12)');
  sunHalo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sunHalo;
  ctx.fillRect(0, 0, w, h);

  // Layered realistic dusk stratocumulus clouds lit warm underneath, cool slate on top
  for (let i = 0; i < 160; i++) {
    const cx = rand() * w;
    const cy = h * (0.14 + rand() * 0.34);
    const cw = 45 + rand() * 140;
    const ch = 8 + rand() * 26;
    const nearHorizon = Math.max(0, 1 - Math.abs(cy - h * 0.47) / (h * 0.25));

    // Cool cloud belly/top
    const cGrad = ctx.createRadialGradient(cx, cy, ch * 0.15, cx, cy, cw * 0.65);
    cGrad.addColorStop(0, `rgba(${62 + Math.floor(nearHorizon * 110)}, ${54 + Math.floor(nearHorizon * 58)}, ${78 + Math.floor(nearHorizon * 18)}, ${0.22 + rand() * 0.28})`);
    cGrad.addColorStop(1, 'rgba(30, 36, 54, 0)');
    ctx.save();
    ctx.scale(1, ch / cw);
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.arc(cx, cy * (cw / ch), cw * 0.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sunlit golden under-rim on clouds near horizon
    if (nearHorizon > 0.25) {
      const rimGrad = ctx.createRadialGradient(cx, cy + ch * 0.32, 2, cx, cy + ch * 0.32, cw * 0.55);
      rimGrad.addColorStop(0, `rgba(255, 178, 108, ${0.28 * nearHorizon})`);
      rimGrad.addColorStop(1, 'rgba(255, 140, 80, 0)');
      ctx.save();
      ctx.scale(1, (ch * 0.55) / cw);
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, (cy + ch * 0.32) * (cw / (ch * 0.55)), cw * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Subtle distant mountain/city horizon ridge
  ctx.fillStyle = '#181c2b';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.53);
  for (let x = 0; x <= w; x += 8) {
    const ridge = Math.sin(x * 0.018) * 6 + Math.sin(x * 0.047) * 3.5 + (rand() - 0.5) * 2;
    ctx.lineTo(x, h * 0.515 - Math.abs(ridge));
  }
  ctx.lineTo(w, h * 0.56);
  ctx.lineTo(0, h * 0.56);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Bright, sunlit Tropical Island Sky Dome (vibrant azure zenith -> turquoise horizon -> coral-gold sun -> sunlit ocean bounce)
 * for Map 2: Palm Bay Island!
 */
export function createTropicalSkyTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(99123);

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#0a64b8');
  grad.addColorStop(0.22, '#1c96e3');
  grad.addColorStop(0.39, '#62ccf5');
  grad.addColorStop(0.475, '#b8f0ff');
  grad.addColorStop(0.505, '#ffe7b8');
  grad.addColorStop(0.54, '#24a8c4');
  grad.addColorStop(0.72, '#0d6f8a');
  grad.addColorStop(1.0, '#073c52');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Warm radiant tropical sun high above the horizon
  const sunX = w * 0.5;
  const sunY = h * 0.36;
  const sunHalo = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 210);
  sunHalo.addColorStop(0.0, 'rgba(255, 254, 240, 1)');
  sunHalo.addColorStop(0.10, 'rgba(255, 242, 188, 0.92)');
  sunHalo.addColorStop(0.32, 'rgba(255, 218, 138, 0.38)');
  sunHalo.addColorStop(0.68, 'rgba(130, 224, 255, 0.12)');
  sunHalo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sunHalo;
  ctx.fillRect(0, 0, w, h);

  // Fluffy sunlit white tropical cumulus clouds
  for (let i = 0; i < 130; i++) {
    const cx = rand() * w;
    const cy = h * (0.14 + rand() * 0.32);
    const cw = 42 + rand() * 125;
    const ch = 12 + rand() * 30;
    const cGrad = ctx.createRadialGradient(cx, cy, ch * 0.1, cx, cy, cw * 0.62);
    cGrad.addColorStop(0, `rgba(255, 255, 255, ${0.42 + rand() * 0.35})`);
    cGrad.addColorStop(0.6, `rgba(232, 248, 255, ${0.18 + rand() * 0.16})`);
    cGrad.addColorStop(1, 'rgba(220, 244, 255, 0)');
    ctx.save();
    ctx.scale(1, ch / cw);
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.arc(cx, cy * (cw / ch), cw * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHazardTexture(colorA = '#f5b82e', colorB = '#14161c') {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = colorA;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = colorB;
  const stripeW = 32;
  for (let i = -size; i < size * 2; i += stripeW * 2) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + stripeW, 0);
    ctx.lineTo(i + stripeW - size, size);
    ctx.lineTo(i - size, size);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle weathering grit
  const rand = mulberry32(991);
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(rand() * size, rand() * size, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Helper: auto-scales font size so sign text ALWAYS fits comfortably inside maxWidth with zero clipping.
 */
function drawFittedText(ctx, text, x, y, maxWidth, fontWeight, startPx, family = '"Segoe UI", Arial, sans-serif') {
  let px = startPx;
  ctx.font = `${fontWeight} ${px}px ${family}`;
  while (px > 12 && ctx.measureText(text).width > maxWidth) {
    px -= 2;
    ctx.font = `${fontWeight} ${px}px ${family}`;
  }
  ctx.fillText(text, x, y);
}

/**
 * Full wrap-around UV livery texture for the curved lofted Police Interceptor body.
 * UV layout: u = 0 (nose) -> 1 (tail); v = 0 (bottom) -> 0.25 (right flank) -> 0.5 (top) -> 0.75 (left flank) -> 1.0 (bottom).
 * Canvas Y = (1 - v) * h.
 * - Left flank (-X):  v in [0.66..0.86] -> canvas y in [0.14h..0.34h], door center v = 0.775 (y = 0.225h), scale(1, -1)
 * - Right flank (+X): v in [0.14..0.34] -> canvas y in [0.66h..0.86h], door center v = 0.225 (y = 0.775h), scale(-1, 1)
 */
export function createPoliceBodyLiveryTexture() {
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Glossy black base (front nose, rear fenders, trunk, underbody)
  ctx.fillStyle = '#0c1018';
  ctx.fillRect(0, 0, w, h);

  // Crisp white middle doors section wrapping both flanks (u from 0.29 to 0.69)
  const doorX = Math.round(w * 0.29);
  const doorW = Math.round(w * 0.40);

  // Lowered onto the clean mid-door panel (not high up on the fender shoulder!)
  const bands = [
    // Left flank (-X): v = 0.67..0.87 => canvas y = 0.13h..0.33h, top of door is higher y (0.33h), bottom is lower y (0.13h)
    { y: Math.round(h * 0.13), bh: Math.round(h * 0.20), centerY: Math.round(h * 0.225), sx: 1, sy: -1 },
    // Right flank (+X): v = 0.13..0.33 => canvas y = 0.67h..0.87h, top of door is lower y (0.67h), bottom is higher y (0.87h)
    { y: Math.round(h * 0.67), bh: Math.round(h * 0.20), centerY: Math.round(h * 0.775), sx: -1, sy: 1 }
  ];

  for (const b of bands) {
    ctx.fillStyle = '#eef2f9';
    ctx.fillRect(doorX, b.y, doorW, b.bh);

    // Draw side stripe + upright, forward-reading POLICE lettering in local door coordinates
    ctx.save();
    ctx.translate(doorX + doorW * 0.5, b.centerY);
    ctx.scale(b.sx, b.sy);

    // Sleek navy & gold patrol stripe running along the lower door
    ctx.fillStyle = '#182b4d';
    ctx.fillRect(-w * 0.38, 30, w * 0.76, 15);
    ctx.fillStyle = '#e0b13a';
    ctx.fillRect(-w * 0.38, 25, w * 0.76, 5);
    ctx.fillRect(-w * 0.38, 45, w * 0.76, 4);

    // Gold 911 highway patrol shield badge on the left of POLICE
    ctx.fillStyle = '#e0b13a';
    ctx.beginPath();
    ctx.arc(-114, -4, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#101b30';
    ctx.font = '900 16px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('911', -114, -3);

    // Crisp, forward-reading POLICE lettering centered cleanly on the mid-door
    ctx.fillStyle = '#101b30';
    drawFittedText(ctx, 'POLICE', 22, -4, 240, '900', 52);

    ctx.fillStyle = '#47566e';
    drawFittedText(ctx, 'HIGHWAY INTERCEPTOR', 6, 62, 300, '800', 14);
    ctx.restore();
  }

  // Subtle hood crest accent on top centerline
  ctx.fillStyle = '#d8e0ec';
  ctx.fillRect(w * 0.08, h * 0.495, w * 0.04, h * 0.01);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createPoliceDoorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#edf1f7';
  ctx.fillRect(0, 0, 512, 192);

  // Subtle metallic lower trim stripe
  ctx.fillStyle = '#182438';
  ctx.fillRect(0, 128, 512, 18);
  ctx.fillStyle = '#d4a63a';
  ctx.fillRect(0, 122, 512, 6);

  // Bold POLICE lettering
  ctx.fillStyle = '#121c2e';
  ctx.font = '900 66px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('POLICE', 256, 72);

  // Badge shield emblem
  ctx.fillStyle = '#d4a63a';
  ctx.beginPath();
  ctx.arc(82, 72, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#121c2e';
  ctx.font = '900 18px sans-serif';
  ctx.fillText('911', 82, 73);

  ctx.fillStyle = '#47566e';
  ctx.font = '800 18px "Segoe UI", sans-serif';
  ctx.fillText('HIGHWAY INTERCEPTOR • UNIT 04', 256, 166);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Photorealistic feathered pinnate Palm Frond alpha-cutout texture
 * with woody central rachis spine and 56 serrated sunlit leaflets.
 */
export function createPalmFrondTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(44921);

  ctx.clearRect(0, 0, w, h);

  // Woody central stem / rachis tapering from base (bottom) to tip (top)
  const stemGrad = ctx.createLinearGradient(0, h, 0, 0);
  stemGrad.addColorStop(0, '#5a5328');
  stemGrad.addColorStop(0.5, '#466828');
  stemGrad.addColorStop(1, '#688a34');
  ctx.fillStyle = stemGrad;
  ctx.beginPath();
  ctx.moveTo(w * 0.5 - 6, h);
  ctx.lineTo(w * 0.5 + 6, h);
  ctx.lineTo(w * 0.5 + 1.5, 16);
  ctx.lineTo(w * 0.5 - 1.5, 16);
  ctx.closePath();
  ctx.fill();

  // Individual feathered pinnate leaflets radiating cleanly off both sides
  const pairs = 28;
  for (let i = 0; i < pairs; i++) {
    const t = i / (pairs - 1); // 0 at base, 1 at tip
    const y = h - 36 - t * (h - 56);
    const env = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.94 + 0.14);
    const len = 18 + env * (w * 0.45);

    for (const side of [-1, 1]) {
      const droop = 10 + (1 - t) * 14 + (rand() - 0.5) * 6;
      const tipX = w * 0.5 + side * len;
      const tipY = y - droop;
      const midX = w * 0.5 + side * len * 0.52;
      const midY = y - droop * 0.45 - 6;

      const g = Math.floor(72 + t * 34 + rand() * 24);
      const r = Math.floor(32 + t * 24 + rand() * 14);
      const b = Math.floor(24 + rand() * 12);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;

      ctx.beginPath();
      ctx.moveTo(w * 0.5, y + 3);
      ctx.quadraticCurveTo(midX, midY - 4, tipX, tipY);
      ctx.quadraticCurveTo(midX, midY + 5, w * 0.5, y - 3);
      ctx.closePath();
      ctx.fill();

      // Subtle sunlit upper vein highlight on leaflet
      ctx.strokeStyle = `rgba(170, 206, 86, ${0.18 + t * 0.16})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, y);
      ctx.quadraticCurveTo(midX, midY, tipX, tipY);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Weathered teak/cedar wood plank texture for park benches and outdoor fixtures
 */
export function createWoodGrainTexture() {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(99103);

  ctx.fillStyle = '#6c472a';
  ctx.fillRect(0, 0, w, h);

  // Horizontal wood grain fibers
  for (let y = 0; y < h; y += 2) {
    const shade = Math.floor((rand() - 0.5) * 26);
    ctx.fillStyle = `rgb(${108 + shade}, ${71 + Math.floor(shade * 0.7)}, ${42 + Math.floor(shade * 0.5)})`;
    ctx.fillRect(0, y, w, 2);
  }
  // Plank slat seams
  ctx.fillStyle = 'rgba(20, 12, 6, 0.55)';
  for (let y = 32; y < h; y += 32) {
    ctx.fillRect(0, y, w, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLicensePlateTexture(text = 'OUTLAW') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#eef2f8';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#1c3b7a';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 112);

  ctx.fillStyle = '#c82032';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CALIFORNIA', 128, 34);

  ctx.fillStyle = '#13244a';
  ctx.font = '900 54px monospace';
  ctx.fillText(text, 128, 88);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createConcreteTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(3133);

  ctx.fillStyle = '#6c7078';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 6500; i++) {
    const v = 85 + Math.floor(rand() * 44);
    ctx.fillStyle = `rgb(${v},${v},${v + 2})`;
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }
  ctx.fillStyle = 'rgba(25, 27, 32, 0.5)';
  ctx.fillRect(0, 0, 4, size);
  ctx.fillRect(128, 0, 3, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Urban city concrete ground / paved city blocks & side streets texture (replaces open grass plains!)
 */
export function createUrbanGroundTexture() {
  const size = 512;
  const rand = mulberry32(7331);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Dark urban asphalt & paved concrete plaza base
  ctx.fillStyle = '#252932';
  ctx.fillRect(0, 0, size, size);

  // Subtle concrete/asphalt aggregate texture
  for (let i = 0; i < 24000; i++) {
    const v = 30 + Math.floor(rand() * 28);
    ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 6})`;
    ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 2);
  }

  // City block grid sidewalks & cross-street markings
  ctx.fillStyle = '#3a3f4a';
  ctx.fillRect(0, 0, size, 34);
  ctx.fillRect(0, size / 2, size, 34);
  ctx.fillRect(0, 0, 34, size);
  ctx.fillRect(size / 2, 0, 34, size);

  // Concrete sidewalk expansion joint lines
  ctx.strokeStyle = 'rgba(15, 18, 24, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < size; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 34);
    ctx.moveTo(i, size / 2);
    ctx.lineTo(i, size / 2 + 34);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 22);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Paved intersecting city cross-street asphalt with crosswalk stripes & double-yellow centerlines
 */
export function createCrossStreetTexture() {
  const w = 512;
  const h = 512;
  const rand = mulberry32(8129);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#232730';
  ctx.fillRect(0, 0, w, h);

  // Fine asphalt grain
  for (let i = 0; i < 16000; i++) {
    const v = 26 + Math.floor(rand() * 30);
    ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 5})`;
    ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 2, 2);
  }

  // Double yellow centerline running down the side street (horizontal in canvas)
  ctx.fillStyle = 'rgba(238, 178, 36, 0.9)';
  ctx.fillRect(48, h / 2 - 9, w - 48, 6);
  ctx.fillRect(48, h / 2 + 3, w - 48, 6);

  // White edge lines
  ctx.fillStyle = 'rgba(232, 236, 242, 0.85)';
  ctx.fillRect(0, 26, w, 7);
  ctx.fillRect(0, h - 33, w, 7);

  // Crisp zebra crosswalk stripes at the intersection entrance (left edge x = 8..44)
  ctx.fillStyle = 'rgba(238, 242, 248, 0.9)';
  for (let y = 48; y < h - 56; y += 44) {
    ctx.fillRect(10, y, 36, 22);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Glowing turn chevron road sign texture (yellow/black reflective highway turn arrow)
 */
export function createTurnChevronTexture(dir = 1) {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f5b82e';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#14161c';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  // Draw bold double directional chevrons
  ctx.fillStyle = '#14161c';
  for (const ox of [72, 160]) {
    ctx.beginPath();
    if (dir > 0) {
      // Pointing right ▶
      ctx.moveTo(ox - 28, 22);
      ctx.lineTo(ox + 12, 22);
      ctx.lineTo(ox + 42, 64);
      ctx.lineTo(ox + 12, 106);
      ctx.lineTo(ox - 28, 106);
      ctx.lineTo(ox + 2, 64);
    } else {
      // Pointing left ◀
      ctx.moveTo(ox + 28, 22);
      ctx.lineTo(ox - 12, 22);
      ctx.lineTo(ox - 42, 64);
      ctx.lineTo(ox - 12, 106);
      ctx.lineTo(ox + 28, 106);
      ctx.lineTo(ox - 2, 64);
    }
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Urban concrete sidewalk & curb strip immediately outside the highway barriers
 */
export function createSidewalkTexture() {
  const size = 256;
  const rand = mulberry32(4119);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#5c606a';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 9000; i++) {
    const v = 76 + Math.floor(rand() * 34);
    ctx.fillStyle = `rgb(${v}, ${v}, ${v + 4})`;
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }

  // Crisp sidewalk paving slabs
  ctx.strokeStyle = 'rgba(24, 27, 34, 0.55)';
  ctx.lineWidth = 3;
  for (let y = 0; y < size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 46);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Photorealistic roadside terrain texture (gravel highway verge, weathered dirt, dry dusk grass patches)
 */
export function createTerrainPBRMaps() {
  const size = 512;
  const rand = mulberry32(55123);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  cctx.fillStyle = '#2d3328';
  cctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Organic soil, dry golden grass & lush dark green grass patches
  for (let i = 0; i < 140; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 72;
    const pick = rand();
    const color = pick < 0.35
      ? 'rgba(66, 62, 48, 0.34)'   // dry gravel/dirt
      : pick < 0.72
        ? 'rgba(34, 52, 32, 0.36)' // dusk grass
        : 'rgba(84, 72, 46, 0.25)'; // sun-baked dry grass
    const grad = cctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    cctx.fillStyle = grad;
    cctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine pebble & grass blade noise
  for (let i = 0; i < 32000; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const g = 34 + Math.floor(rand() * 38);
    const r = g - 4 + Math.floor(rand() * 14);
    const b = g - 12 + Math.floor(rand() * 8);
    cctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    cctx.fillRect(x, y, 2, 2);

    const bv = 70 + Math.floor(rand() * 115);
    bctx.fillStyle = `rgb(${bv}, ${bv}, ${bv})`;
    bctx.fillRect(x, y, 2, 2);
  }

  const wrap = (canvas, isColor) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(22, 28);
    tex.anisotropy = 8;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  return {
    map: wrap(colorCanvas, true),
    bumpMap: wrap(bumpCanvas, false)
  };
}

/**
 * Gravel highway shoulder texture (crushed stone & weeds along the Jersey barriers)
 */
export function createGravelShoulderTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(9021);

  ctx.fillStyle = '#484a4e';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 14000; i++) {
    const v = 50 + Math.floor(rand() * 58);
    ctx.fillStyle = `rgb(${v + 4}, ${v + 2}, ${v})`;
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 42);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic Tree Bark texture for palms & roadside oaks/pines
 */
export function createBarkTexture(isPalm = false) {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(isPalm ? 441 : 882);

  ctx.fillStyle = isPalm ? '#5a4a3c' : '#3d2e22';
  ctx.fillRect(0, 0, w, h);

  if (isPalm) {
    // Horizontal ringed palm trunk scars
    for (let y = 0; y < h; y += 10) {
      ctx.fillStyle = 'rgba(26, 20, 15, 0.55)';
      ctx.fillRect(0, y, w, 3);
      ctx.fillStyle = 'rgba(135, 114, 92, 0.25)';
      ctx.fillRect(0, y + 3, w, 3);
    }
  } else {
    // Vertical rough oak/pine bark fissures
    for (let i = 0; i < 65; i++) {
      const x = rand() * w;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(20, 14, 10, 0.5)' : 'rgba(92, 74, 56, 0.28)';
      ctx.fillRect(x, 0, 2 + rand() * 4, h);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, isPalm ? 4 : 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Alpha-cutout realistic clustered leaf foliage card texture for lifelike trees & bushes!
 */
export function createFoliageTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(6161);

  ctx.clearRect(0, 0, size, size);

  // Draw dozens of overlapping realistic organic leaf blades in dusk greens & warm backlit tips
  for (let i = 0; i < 170; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * 92;
    const cx = size / 2 + Math.cos(angle) * dist;
    const cy = size / 2 + Math.sin(angle) * dist;
    const rot = rand() * Math.PI * 2;
    const lw = 10 + rand() * 14;
    const lh = 20 + rand() * 24;

    const shade = rand();
    ctx.fillStyle = shade < 0.35
      ? '#162d1c'
      : shade < 0.72
        ? '#244528'
        : shade < 0.90
          ? '#355c31'
          : '#576b36'; // warm golden-hour rim leaf

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, lw * 0.5, lh * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Multiple distinct architectural facade textures (Glass Curtain-Wall Tower, Brick/Precast Apartment, Commercial Plaza)
 */
export function createBuildingFacadeTextures() {
  // 0. Modern Poured Architectural Cement & Brushed Steel Cladding (ZERO fake painted windows — real 3D windows only!)
  const makeArchitecturalCement = (seed, baseR, baseG, baseB) => {
    const w = 256;
    const h = 512;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const rand = mulberry32(seed);

    ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
    ctx.fillRect(0, 0, w, h);

    // Fine poured-concrete aggregate grain & weathering
    for (let i = 0; i < 6500; i++) {
      const v = Math.floor((rand() - 0.5) * 24);
      ctx.fillStyle = `rgba(${Math.max(0, baseR + v)}, ${Math.max(0, baseG + v)}, ${Math.max(0, baseB + v)}, 0.42)`;
      ctx.fillRect(rand() * w, rand() * h, 2 + rand() * 3, 2);
    }

    // Crisp precast concrete panel seam grid & horizontal architectural floor bands
    const panelW = 64;
    const panelH = 48;
    for (let y = 0; y < h; y += panelH) {
      const bandTint = (y / panelH) % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
      ctx.fillStyle = bandTint;
      ctx.fillRect(0, y, w, panelH);

      ctx.fillStyle = 'rgba(18, 22, 28, 0.34)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(0, y + 2, w, 1);

      for (let x = 0; x < w; x += panelW) {
        ctx.fillStyle = 'rgba(18, 22, 28, 0.24)';
        ctx.fillRect(x, y, 2, panelH);
        // Subtle recessed concrete tie-rod holes
        ctx.fillStyle = 'rgba(20, 24, 30, 0.28)';
        ctx.fillRect(x + 12, y + 12, 3, 3);
        ctx.fillRect(x + panelW - 15, y + 12, 3, 3);
        ctx.fillRect(x + 12, y + panelH - 15, 3, 3);
        ctx.fillRect(x + panelW - 15, y + panelH - 15, 3, 3);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  };

  // 2 & 3. Hyper-Realistic Running-Bond Brick Masonry (ZERO fake painted windows — real 3D windows only!)
  const makeBrickWall = (seed, mortarHex, rBase, gBase, bBase) => {
    const w = 256;
    const h = 512;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const rand = mulberry32(seed);

    ctx.fillStyle = mortarHex;
    ctx.fillRect(0, 0, w, h);

    const bw = 32;
    const bh = 12;
    const rows = Math.ceil(h / bh);
    for (let r = 0; r < rows; r++) {
      const y = r * bh;
      const offset = (r % 2) * (bw * 0.5);
      for (let x = -bw; x < w + bw; x += bw) {
        const d = Math.floor((rand() - 0.5) * 32);
        const warm = Math.floor((rand() - 0.5) * 14);
        const rr = Math.min(255, Math.max(0, rBase + d + warm));
        const gg = Math.min(255, Math.max(0, gBase + Math.floor(d * 0.8)));
        const bb = Math.min(255, Math.max(0, bBase + Math.floor(d * 0.7)));
        ctx.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
        ctx.fillRect(x + offset + 1, y + 1, bw - 2, bh - 2);
        // Subtle top highlight & bottom shadow bevel per brick
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(x + offset + 1, y + 1, bw - 2, 1);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
        ctx.fillRect(x + offset + 1, y + bh - 2, bw - 2, 1);
      }
      // Concrete cornice stringcourse every 12 brick courses
      if (r > 0 && r % 16 === 0) {
        ctx.fillStyle = 'rgba(192, 188, 180, 0.45)';
        ctx.fillRect(0, y - 2, w, 5);
      }
    }

    // Fine masonry dust & brick weathering
    for (let i = 0; i < 3500; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.05)';
      ctx.fillRect(rand() * w, rand() * h, 4, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  };

  return [
    makeArchitecturalCement(101, 108, 118, 130), // 0: Sleek Slate-Grey Architectural Cement
    makeArchitecturalCement(202, 148, 144, 136), // 1: Warm Limestone / Architectural Stone Concrete
    makeBrickWall(303, '#a89f96', 132, 74, 58),  // 2: Warm Red-Brown Running-Bond Brick
    makeBrickWall(404, '#8d9299', 94, 98, 106)   // 3: Urban Charcoal-Grey Brick Masonry
  ];
}

/**
 * Realistic highway billboard advertisement / metro alert texture
 */
export function createBillboardTexture(variant = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const styles = [
    { bg1: '#0e1b33', bg2: '#1f3d6e', accent: '#ffb703', l1: 'PACIFIC MOTORS', l2: 'TURBO GT • ZERO TO 60 IN 2.8s' },
    { bg1: '#2b121a', bg2: '#5c1d2e', accent: '#ff4d6d', l1: 'METRO FM 98.7', l2: 'LIVE TRAFFIC & PURSUIT ALERTS' },
    { bg1: '#102622', bg2: '#1d4d42', accent: '#52e5a8', l1: 'APEX ENERGY', l2: 'STAY SHARP ON THE INTERSTATE' }
  ];
  const st = styles[variant % styles.length];

  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, st.bg1);
  grad.addColorStop(1, st.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle diagonal gloss reflection
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(260, 0);
  ctx.lineTo(140, 256);
  ctx.lineTo(0, 256);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = st.accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 232);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawFittedText(ctx, st.l1, 256, 102, 430, '900', 46);

  ctx.fillStyle = st.accent;
  drawFittedText(ctx, st.l2, 256, 166, 436, '800', 24);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingTexture() {
  const width = 256;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(8421);

  ctx.fillStyle = '#1d2432';
  ctx.fillRect(0, 0, width, height);

  // Architectural floor spandrels
  const cols = 6;
  const rows = 18;
  const padX = 8;
  const padY = 7;
  const winW = (width - padX * (cols + 1)) / cols;
  const winH = (height - padY * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = rand() > 0.55;
      if (lit) {
        const warm = rand() > 0.28;
        ctx.fillStyle = warm
          ? `rgba(255, ${208 + Math.floor(rand() * 36)}, 148, ${0.48 + rand() * 0.44})`
          : `rgba(175, 218, 255, ${0.38 + rand() * 0.35})`;
      } else {
        // Dusk sky reflection in unlit glass
        ctx.fillStyle = `rgb(${32 + Math.floor(rand() * 14)}, ${44 + Math.floor(rand() * 16)}, ${64 + Math.floor(rand() * 18)})`;
      }
      ctx.fillRect(padX + c * (winW + padX), padY + r * (winH + padY), winW, winH);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hyper-realistic mowed park lawn grass PBR textures (Albedo + Bump) for Central Fountain Plaza
 */
export function createHyperGrassPBRMaps() {
  const size = 512;
  const rand = mulberry32(8381);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  cctx.fillStyle = '#244524';
  cctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle mowed park lawn stripes
  for (let x = 0; x < size; x += 64) {
    cctx.fillStyle = (x / 64) % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    cctx.fillRect(x, 0, 64, size);
  }

  // Organic grass blade & clover variation
  for (let i = 0; i < 42000; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const g = 48 + Math.floor(rand() * 48);
    const r = Math.floor(g * (0.52 + rand() * 0.16));
    const b = Math.floor(g * (0.36 + rand() * 0.12));
    cctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    cctx.fillRect(x, y, 2, 3);

    const bv = 55 + Math.floor(rand() * 145);
    bctx.fillStyle = `rgb(${bv}, ${bv}, ${bv})`;
    bctx.fillRect(x, y, 2, 3);
  }

  const make = (canvas, isColor) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  return { map: make(colorCanvas, true), bumpMap: make(bumpCanvas, false) };
}

/**
 * High-res 512x512 hyper-realistic botanical leaf cluster texture with twigs & sunlit depth
 */
export function createHyperLeafFoliageTexture() {
  const size = 512;
  const rand = mulberry32(9491);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Fine dark woody inner twigs branching outward
  ctx.strokeStyle = '#36261a';
  ctx.lineCap = 'round';
  for (let b = 0; b < 14; b++) {
    const a = (b / 14) * Math.PI * 2 + (rand() - 0.5) * 0.3;
    const len = 110 + rand() * 90;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.quadraticCurveTo(
      256 + Math.cos(a + 0.2) * len * 0.5,
      256 + Math.sin(a + 0.2) * len * 0.5,
      256 + Math.cos(a) * len,
      256 + Math.sin(a) * len
    );
    ctx.stroke();
  }

  // 420 overlapping realistic organic leaves (deep shadow core -> mid emerald -> golden-hour backlit edge leaves!)
  for (let i = 0; i < 420; i++) {
    const angle = rand() * Math.PI * 2;
    const r = Math.pow(rand(), 0.62) * 208;
    const cx = 256 + Math.cos(angle) * r;
    const cy = 256 + Math.sin(angle) * r;
    const rot = angle + (rand() - 0.5) * 1.6;
    const lw = 14 + rand() * 18;
    const lh = 26 + rand() * 26;

    const edgeFactor = r / 208;
    const shade = rand();
    let col;
    if (edgeFactor < 0.45 && shade < 0.6) {
      col = '#112516'; // deep interior canopy shadow
    } else if (shade < 0.45) {
      col = '#1d3c21';
    } else if (shade < 0.80) {
      col = '#2d572a';
    } else if (shade < 0.94) {
      col = '#447032';
    } else {
      col = '#6b853a'; // warm golden-hour sunset rim leaf
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -lh * 0.5);
    ctx.quadraticCurveTo(lw * 0.65, 0, 0, lh * 0.5);
    ctx.quadraticCurveTo(-lw * 0.65, 0, 0, -lh * 0.5);
    ctx.closePath();
    ctx.fill();

    // Subtle central leaf vein highlight
    ctx.strokeStyle = 'rgba(255, 255, 220, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -lh * 0.4);
    ctx.lineTo(0, lh * 0.4);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Dense trimmed boxwood hedge leafy texture for plaza borders
 */
export function createHedgeTexture() {
  const size = 256;
  const rand = mulberry32(4141);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#142d18';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const g = 38 + Math.floor(rand() * 54);
    ctx.fillStyle = `rgb(${Math.floor(g * 0.45)}, ${g}, ${Math.floor(g * 0.38)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 4 + rand() * 3, 2.5 + rand() * 2, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft glowing water mist / spray puff texture for realistic fountain cascades & splashes
 */
export function createWaterMistTexture() {
  const size = 128;
  const rand = mulberry32(7878);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 58);
  g.addColorStop(0.0, 'rgba(235, 252, 255, 0.92)');
  g.addColorStop(0.35, 'rgba(170, 238, 255, 0.52)');
  g.addColorStop(0.7, 'rgba(110, 215, 250, 0.16)');
  g.addColorStop(1.0, 'rgba(80, 195, 240, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Sparkling water droplet specks inside the mist
  for (let i = 0; i < 24; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * 44;
    ctx.fillStyle = `rgba(255, 255, 255, ${0.35 + rand() * 0.5})`;
    ctx.beginPath();
    ctx.arc(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 1.4 + rand() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic Metro General Hospital facade texture (precast white architectural concrete + lit clinical ribbon windows)
 */
export function createPodiumStorefrontTexture() {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = w;
  alphaCanvas.height = h;
  const actx = alphaCanvas.getContext('2d');
  actx.fillStyle = '#ffffff';
  actx.fillRect(0, 0, w, h);

  // Solid, grounded polished dark granite ground-floor lobby facade (heavy piers + base sill -> NEVER looks floating!)
  ctx.fillStyle = '#2d313a';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#3c424e';
  ctx.fillRect(0, 0, w, 40);
  ctx.fillRect(0, h - 68, w, 68);

  // Just 2 clean, well-proportioned architectural storefront windows per wall (warmly lit while driving, see-through when on foot!)
  const bays = 2;
  const outerMargin = 64;
  const centerPier = 72;
  const bayW = (w - outerMargin * 2 - centerPier) / bays;
  for (let i = 0; i < bays; i++) {
    const bx = outerMargin + i * (bayW + centerPier);
    const by = 46;
    const bh = h - 120;
    ctx.fillStyle = '#151921';
    ctx.fillRect(bx - 6, by - 6, bayW + 12, bh + 12);
    ctx.fillStyle = 'rgba(255, 224, 168, 0.78)';
    ctx.fillRect(bx, by, bayW, bh);
    // Cut open just these 2 clean framed window bays in alphaMap (preserving crisp frame & center mullion!)
    actx.fillStyle = '#000000';
    actx.fillRect(bx + 3, by + 3, bayW - 6, bh - 6);
    actx.fillStyle = '#ffffff';
    actx.fillRect(bx + bayW * 0.5 - 3, by, 6, bh);
    actx.fillRect(bx, by + bh * 0.5 - 2, bayW, 4);
    ctx.fillStyle = '#1a202b';
    ctx.fillRect(bx + bayW * 0.5 - 3, by, 6, bh);
    ctx.fillRect(bx, by + bh * 0.5 - 2, bayW, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData = { windowAlphaMap: new THREE.CanvasTexture(alphaCanvas) };
  return tex;
}

export function createHospitalFacadeTexture() {
  // Pure Crisp White Precast Architectural Concrete Panels (ZERO fake painted windows — real 3D windows only!)
  const w = 256;
  const h = 256;
  const rand = mulberry32(5151);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e2e7ef';
  ctx.fillRect(0, 0, w, h);

  // Fine white architectural precast cement texture
  for (let i = 0; i < 4000; i++) {
    const v = 216 + Math.floor(rand() * 24);
    ctx.fillStyle = `rgba(${v}, ${v + 3}, ${v + 8}, 0.45)`;
    ctx.fillRect(rand() * w, rand() * h, 3, 2);
  }

  // Clean architectural precast concrete panel joints & clinical trim reveals
  ctx.strokeStyle = 'rgba(130, 144, 162, 0.42)';
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Pure Carved Neoclassical Ashlar Limestone Stone Texture for First National Bank & City Hall (ZERO fake painted windows!)
 */
export function createCivicStoneFacadeTexture() {
  const w = 256;
  const h = 256;
  const rand = mulberry32(6262);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#dbd4c6';
  ctx.fillRect(0, 0, w, h);

  // Carved ashlar cut limestone block courses with subtle chisel variation
  const bh = 24;
  const bw = 48;
  for (let y = 0; y < h; y += bh) {
    const offset = ((y / bh) % 2) * (bw * 0.5);
    for (let x = -bw; x < w + bw; x += bw) {
      const shade = Math.floor((rand() - 0.5) * 18);
      ctx.fillStyle = `rgb(${216 + shade}, ${209 + shade}, ${194 + shade})`;
      ctx.fillRect(x + offset + 1, y + 1, bw - 2, bh - 2);
      ctx.strokeStyle = 'rgba(105, 96, 84, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + offset + 1, y + 1, bw - 2, bh - 2);
    }
  }
  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(rand() * w, rand() * h, 3, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Red-and-cream striped café awning fabric texture
 */
export function createCafeAwningTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = (x / 32) % 2 === 0 ? '#a81c2e' : '#f2ece1';
    ctx.fillRect(x, 0, 32, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


export function createGlowTexture(innerColor = '#ffffff', outerColor = 'rgba(255,255,255,0)') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.32, innerColor);
  grad.addColorStop(1, outerColor);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.52)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

export function createSignTexture(line1, line2, bgColor = '#0c5231', borderColor = '#f4f7fb') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawFittedText(ctx, line1, canvas.width / 2, 70, canvas.width - 68, '800', 48);

  ctx.fillStyle = '#ffe58f';
  drawFittedText(ctx, line2, canvas.width / 2, 134, canvas.width - 68, '800', 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLowClearanceSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f5b82e';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#111318';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 240, 112);

  ctx.fillStyle = '#111318';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawFittedText(ctx, 'LOW SIGNAL', 128, 46, 208, '900', 30, 'Arial, sans-serif');
  drawFittedText(ctx, '5\' 2"', 128, 92, 208, '900', 36, 'Arial, sans-serif');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hyper-realistic billowing volumetric smoke puff sprite texture (multi-lobe cloudy alpha)
 */
export function createSmokePuffTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(5051);

  ctx.clearRect(0, 0, size, size);

  // Layer 26 overlapping soft organic cloud puffs for realistic turbulent smoke volume
  for (let i = 0; i < 26; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * 56;
    const cx = size * 0.5 + Math.cos(angle) * dist;
    const cy = size * 0.5 + Math.sin(angle) * dist;
    const r = 34 + rand() * 44;

    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const shade = 195 + Math.floor(rand() * 60);
    grad.addColorStop(0, `rgba(${shade}, ${shade}, ${shade}, 0.24)`);
    grad.addColorStop(0.55, `rgba(${shade - 25}, ${shade - 25}, ${shade - 20}, 0.12)`);
    grad.addColorStop(1, 'rgba(120, 120, 120, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hyper-realistic incandescent explosion fireball plasma texture
 */
export function createFireballTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(9909);

  ctx.clearRect(0, 0, size, size);

  // Hot white-yellow incandescent plasma core + turbulent flame tongues
  const core = ctx.createRadialGradient(128, 128, 6, 128, 128, 118);
  core.addColorStop(0.0, 'rgba(255, 255, 240, 1)');
  core.addColorStop(0.22, 'rgba(255, 224, 120, 0.96)');
  core.addColorStop(0.48, 'rgba(255, 118, 22, 0.78)');
  core.addColorStop(0.75, 'rgba(198, 32, 8, 0.32)');
  core.addColorStop(1.0, 'rgba(80, 10, 0, 0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 18; i++) {
    const a = rand() * Math.PI * 2;
    const d = 16 + rand() * 48;
    const cx = 128 + Math.cos(a) * d;
    const cy = 128 + Math.sin(a) * d;
    const r = 24 + rand() * 34;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    g.addColorStop(0, 'rgba(255, 240, 175, 0.52)');
    g.addColorStop(0.5, 'rgba(255, 110, 16, 0.30)');
    g.addColorStop(1, 'rgba(180, 20, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Razor-sharp incandescent spark streak texture (stretched along spark flight trajectory!)
 */
export function createSparkStreakTexture() {
  const w = 128;
  const h = 32;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, w, h);

  // Tapered bright white-hot head fading into fiery orange tail
  const grad = ctx.createLinearGradient(0, 16, w, 16);
  grad.addColorStop(0.0, 'rgba(255, 70, 0, 0)');
  grad.addColorStop(0.35, 'rgba(255, 145, 20, 0.7)');
  grad.addColorStop(0.78, 'rgba(255, 238, 170, 1)');
  grad.addColorStop(0.92, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(w * 0.56, h * 0.5, w * 0.44, h * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Intense pinpoint white core
  const head = ctx.createRadialGradient(w * 0.84, h * 0.5, 1, w * 0.84, h * 0.5, 12);
  head.addColorStop(0, 'rgba(255,255,255,1)');
  head.addColorStop(1, 'rgba(255,210,100,0)');
  ctx.fillStyle = head;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Expanding radial shockwave heat-ring texture for crash explosions
 */
export function createShockwaveTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(128, 128, 72, 128, 128, 124);
  grad.addColorStop(0.0, 'rgba(255, 180, 90, 0)');
  grad.addColorStop(0.45, 'rgba(255, 145, 50, 0.15)');
  grad.addColorStop(0.74, 'rgba(255, 224, 150, 0.85)');
  grad.addColorStop(0.86, 'rgba(255, 120, 30, 0.45)');
  grad.addColorStop(1.0, 'rgba(255, 60, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDashboardClusterTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#090c14';
  ctx.fillRect(0, 0, 512, 192);

  // Two analog dial rings (RPM left, Speed right)
  for (const [cx, label] of [
    [130, 'RPM x1000'],
    [382, 'MPH']
  ]) {
    ctx.strokeStyle = '#3c4d6e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, 102, 70, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    // Redline zone
    ctx.strokeStyle = '#ff2a4b';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, 102, 70, Math.PI * 1.9, Math.PI * 2.22);
    ctx.stroke();

    // Tick marks
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      ctx.strokeStyle = i >= 8 ? '#ff4455' : '#dce8ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 56, 102 + Math.sin(a) * 56);
      ctx.lineTo(cx + Math.cos(a) * 68, 102 + Math.sin(a) * 68);
      ctx.stroke();
    }

    ctx.fillStyle = '#8fa6cc';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, cx, 152);
  }

  // Center digital readout box
  ctx.fillStyle = '#111b2e';
  ctx.fillRect(216, 48, 80, 96);
  ctx.strokeStyle = '#00d2ff';
  ctx.lineWidth = 2;
  ctx.strokeRect(216, 48, 80, 96);

  ctx.fillStyle = '#00e5ff';
  ctx.font = '900 22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SPORT', 256, 86);
  ctx.fillStyle = '#ff3850';
  ctx.font = '900 18px monospace';
  ctx.fillText('CHASE', 256, 122);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crisp illuminated architectural landmark signage (Banks, Office Towers, Police HQ, Hotel, Hospital, Parking)
 */
export function createLandmarkSignTexture(title, subtitle = '', bg = '#101828', accent = '#ffcf48', textColor = '#ffffff') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 140);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textColor;
  if (subtitle) {
    drawFittedText(ctx, title, 256, 62, 444, '900', 50);
    ctx.fillStyle = accent;
    drawFittedText(ctx, subtitle, 256, 118, 444, '800', 28);
  } else {
    drawFittedText(ctx, title, 256, 82, 444, '900', 58);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Glowing LED financial stock ticker wrap for the Metro Investment Bank
 */
export function createStockTickerTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#080e1a';
  ctx.fillRect(0, 0, 1024, 96);
  ctx.fillStyle = '#142642';
  ctx.fillRect(0, 0, 1024, 6);
  ctx.fillRect(0, 90, 1024, 6);

  ctx.font = '900 36px monospace';
  ctx.textBaseline = 'middle';
  const items = [
    ['METRO +4.8%', '#24ff88'],
    ['GOLD $2,840', '#ffd24d'],
    ['APEX +9.2%', '#24ff88'],
    ['BANK +3.1%', '#44ccff'],
    ['DOW +214', '#24ff88']
  ];
  let x = 22;
  for (const [txt, col] of items) {
    ctx.fillStyle = col;
    ctx.fillText(txt, x, 48);
    x += ctx.measureText(txt).width + 36;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Veined classical travertine marble texture for the Central Fountain, First National Bank & City Hall
 */
export function createMarbleStoneTexture(baseHex = '#d8d2c6') {
  const size = 256;
  const rand = mulberry32(6041);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Fine mineral grain
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(60,55,48,0.08)';
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }

  // Subtle carved stone masonry joints & marble veins
  ctx.strokeStyle = 'rgba(72, 66, 58, 0.24)';
  ctx.lineWidth = 2;
  for (let y = 0; y < size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = 'rgba(120, 112, 102, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    let vx = rand() * size;
    let vy = 0;
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 8; s++) {
      vx += (rand() - 0.5) * 34;
      vy += 32;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Warm granite plaza cobblestone paving texture for Central Fountain Plaza
 */
export function createPlazaStoneTexture() {
  const size = 256;
  const rand = mulberry32(2277);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#7c7872';
  ctx.fillRect(0, 0, size, size);

  const tile = 32;
  for (let y = 0; y < size; y += tile) {
    for (let x = 0; x < size; x += tile) {
      const shade = 112 + Math.floor(rand() * 26);
      ctx.fillStyle = `rgb(${shade + 6}, ${shade + 2}, ${shade - 4})`;
      ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 10);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Shimmering turquoise water caustics texture for the Central Water Fountain basin
 */
export function createFountainWaterTexture() {
  const size = 256;
  const rand = mulberry32(9182);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
  grad.addColorStop(0, '#3be8ff');
  grad.addColorStop(0.55, '#1396c4');
  grad.addColorStop(1, '#094f75');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Concentric sunlit ripple rings & bright caustic sparkles
  ctx.strokeStyle = 'rgba(205, 252, 255, 0.28)';
  ctx.lineWidth = 2;
  for (let r = 18; r < 120; r += 16) {
    ctx.beginPath();
    ctx.arc(128, 128, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 220; i++) {
    ctx.fillStyle = `rgba(220, 255, 255, ${0.15 + rand() * 0.35})`;
    ctx.fillRect(rand() * size, rand() * size, 3 + rand() * 5, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Concrete rooftop helipad decal texture for Apex Corporate Office Tower
 */
export function createHelipadTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#323842';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#ffcb38';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(128, 128, 96, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 132px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H', 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crisp high-contrast agency emblem/side plate texture (FBI, SWAT, ARMY, etc.)
 */
export function createAgencyDecalTexture(title, subtitle = '', bg = '#0c1018', fg = '#ffd24d', accent = '#ffd24d') {
  const w = 512;
  const h = 192;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, w, 10);
  ctx.fillRect(0, h - 10, w, 10);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 96px "Arial Black", "Segoe UI", sans-serif';
  ctx.fillText(title, w * 0.5, subtitle ? h * 0.44 : h * 0.52);

  if (subtitle) {
    ctx.fillStyle = '#dbe7ff';
    ctx.font = '800 24px "Segoe UI", sans-serif';
    ctx.fillText(subtitle, w * 0.5, h * 0.80);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Hyper-realistic military composite Tank Armor Albedo & Bump PBR maps
 * (welded steel hull plates, bolted ERA reactive armor tiles, rivets & field grime).
 */
export function createTankArmorPBRMaps() {
  const size = 512;
  const rand = mulberry32(61209);
  const aCan = document.createElement('canvas');
  aCan.width = size;
  aCan.height = size;
  const actx = aCan.getContext('2d');

  const bCan = document.createElement('canvas');
  bCan.width = size;
  bCan.height = size;
  const bctx = bCan.getContext('2d');

  // Olive-drab CARC military composite base
  actx.fillStyle = '#47513b';
  actx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle weathered dust & battle-grime variation
  for (let i = 0; i < 45; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 24 + rand() * 80;
    const g = actx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(34, 38, 28, 0.25)' : 'rgba(98, 96, 72, 0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    actx.fillStyle = g;
    actx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine matte sandblasted steel texture grain
  for (let i = 0; i < 9000; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const d = Math.floor((rand() - 0.5) * 26);
    actx.fillStyle = `rgb(${71 + d}, ${81 + d}, ${59 + d})`;
    actx.fillRect(x, y, 2, 2);
    const bv = 128 + d * 2;
    bctx.fillStyle = `rgb(${bv}, ${bv}, ${bv})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Welded armor plate grid seams & recessed bevel lines
  const step = 128;
  actx.strokeStyle = 'rgba(20, 24, 16, 0.72)';
  actx.lineWidth = 3;
  bctx.strokeStyle = '#303030';
  bctx.lineWidth = 4;
  for (let p = 0; p <= size; p += step) {
    actx.beginPath();
    actx.moveTo(p, 0);
    actx.lineTo(p, size);
    actx.moveTo(0, p);
    actx.lineTo(size, p);
    actx.stroke();

    bctx.beginPath();
    bctx.moveTo(p, 0);
    bctx.lineTo(p, size);
    bctx.moveTo(0, p);
    bctx.lineTo(size, p);
    bctx.stroke();
  }

  // Heavy hex armor bolts lining every panel edge
  for (let gy = 0; gy < size; gy += step) {
    for (let gx = 0; gx < size; gx += step) {
      for (let k = 16; k < step; k += 24) {
        for (const [bx, by] of [
          [gx + k, gy + 10],
          [gx + k, gy + step - 10],
          [gx + 10, gy + k],
          [gx + step - 10, gy + k]
        ]) {
          actx.fillStyle = '#2c3324';
          actx.beginPath();
          actx.arc(bx, by, 3, 0, Math.PI * 2);
          actx.fill();
          actx.fillStyle = 'rgba(170, 180, 148, 0.45)';
          actx.beginPath();
          actx.arc(bx - 1, by - 1, 1.5, 0, Math.PI * 2);
          actx.fill();

          bctx.fillStyle = '#e8e8e8';
          bctx.beginPath();
          bctx.arc(bx, by, 3, 0, Math.PI * 2);
          bctx.fill();
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(aCan);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bCan);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Articulated steel & rubber caterpillar tank track link tread texture
 */
export function createTankTrackTexture() {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#181a1e';
  ctx.fillRect(0, 0, w, h);

  // Heavy articulated rubber track blocks + steel grouser bars
  for (let y = 0; y < h; y += 32) {
    ctx.fillStyle = '#2d3138';
    ctx.fillRect(6, y + 4, 48, 22);
    ctx.fillRect(74, y + 4, 48, 22);
    ctx.fillStyle = '#474c56';
    ctx.fillRect(0, y + 26, w, 4);
    // Center guide horn metal tooth
    ctx.fillStyle = '#5c626e';
    ctx.fillRect(58, y + 8, 12, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Matte tactical navy ballistic armor plating texture for the SWAT BearCat truck
 */
export function createSwatArmorTexture() {
  const size = 512;
  const rand = mulberry32(83421);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141e33';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 6500; i++) {
    const v = Math.floor((rand() - 0.5) * 18);
    ctx.fillStyle = `rgb(${20 + v}, ${30 + v}, ${51 + v})`;
    ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 2);
  }

  // Ballistic armor panel seams & rivets
  ctx.strokeStyle = 'rgba(6, 10, 18, 0.8)';
  ctx.lineWidth = 3;
  for (let p = 0; p <= size; p += 128) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }
  for (let gy = 0; gy < size; gy += 128) {
    for (let gx = 0; gx < size; gx += 128) {
      for (let k = 18; k < 128; k += 28) {
        ctx.fillStyle = '#2d3b59';
        ctx.fillRect(gx + k, gy + 8, 4, 4);
        ctx.fillRect(gx + k, gy + 116, 4, 4);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Brushed dark-slate aircraft aluminum fuselage texture with rivets & tactical stripe for Helicopter
 */
export function createHeliFuselageTexture() {
  const size = 512;
  const rand = mulberry32(55109);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#192130';
  ctx.fillRect(0, 0, size, size);

  // Subtle brushed aluminum grain
  for (let y = 0; y < size; y += 2) {
    const d = Math.floor((rand() - 0.5) * 14);
    ctx.fillStyle = `rgb(${25 + d}, ${33 + d}, ${48 + d})`;
    ctx.fillRect(0, y, size, 2);
  }

  // Aircraft aluminum panel lines & flush rivets
  ctx.strokeStyle = 'rgba(8, 12, 20, 0.72)';
  ctx.lineWidth = 2;
  for (let x = 64; x < size; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }
  for (let y = 64; y < size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  // Crisp tactical white + gold police aviation livery cheatline band
  ctx.fillStyle = '#eef3fa';
  ctx.fillRect(0, size * 0.44, size, 26);
  ctx.fillStyle = '#e8b638';
  ctx.fillRect(0, size * 0.44 + 26, size, 9);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hyper-Realistic 512px Alpha-Cutout Norway Spruce / Noble Fir Pine Needle Bough Texture
 * Hundreds of individual radiating pine needles, woody twigs & frosted winter tips for wreaths & Christmas trees!
 */
export function createHyperPineBoughTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(2512);

  ctx.clearRect(0, 0, w, h);

  const drawTwigWithNeedles = (x0, y0, x1, y1, needleLen, density) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const px = -uy;
    const py = ux;

    // Back dark shadow pine needles
    for (let i = 0; i < density; i++) {
      const t = i / density;
      const bx = x0 + dx * t;
      const by = y0 + dy * t;
      const taper = Math.sin(Math.min(1, t * 0.92 + 0.08) * Math.PI * 0.88);
      for (const side of [-1, 1]) {
        const angSpread = (0.42 + rand() * 0.44) * side;
        const nLen = needleLen * (0.68 + rand() * 0.48) * (0.45 + taper * 0.65);
        const nx = bx + (ux * 0.68 + px * angSpread) * nLen;
        const ny = by + (uy * 0.68 + py * angSpread) * nLen;
        const shade = rand();
        ctx.strokeStyle = shade < 0.35 ? '#062612' : shade < 0.72 ? '#0d441f' : '#185e2c';
        ctx.lineWidth = 3.2 + rand() * 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(nx, ny);
        ctx.stroke();
      }
    }

    // Woody natural brown conifer twig core
    ctx.strokeStyle = '#4a321e';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    // Crisp sunlit foreground needles + subtle winter-frosted needle tips
    for (let i = 0; i < Math.floor(density * 0.82); i++) {
      const t = (i + rand() * 0.5) / density;
      const bx = x0 + dx * t;
      const by = y0 + dy * t;
      const taper = Math.sin(Math.min(1, t * 0.92 + 0.08) * Math.PI * 0.88);
      for (const side of [-1, 1]) {
        const angSpread = (0.30 + rand() * 0.50) * side;
        const nLen = needleLen * (0.55 + rand() * 0.42) * (0.45 + taper * 0.62);
        const nx = bx + (ux * 0.74 + px * angSpread) * nLen;
        const ny = by + (uy * 0.74 + py * angSpread) * nLen;
        const gCol = rand();
        ctx.strokeStyle = gCol < 0.42 ? '#1b6932' : gCol < 0.80 ? '#2a8240' : '#4a9e5c';
        ctx.lineWidth = 2.4 + rand() * 1.6;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        // Subtle winter frost glint on ~14% of outer needle tips
        if (rand() < 0.14) {
          ctx.strokeStyle = 'rgba(225, 242, 255, 0.72)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(bx + (nx - bx) * 0.72, by + (ny - by) * 0.72);
          ctx.lineTo(nx, ny);
          ctx.stroke();
        }
      }
    }
  };

  drawTwigWithNeedles(256, 488, 256, 42, 74, 78);
  drawTwigWithNeedles(256, 410, 108, 250, 56, 44);
  drawTwigWithNeedles(256, 410, 404, 250, 56, 44);
  drawTwigWithNeedles(256, 315, 92, 165, 52, 40);
  drawTwigWithNeedles(256, 315, 420, 165, 52, 40);
  drawTwigWithNeedles(256, 215, 134, 88, 44, 34);
  drawTwigWithNeedles(256, 215, 378, 88, 44, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Visible Clear Architectural Window Glass Texture (subtle sky-blue tint, crisp diagonal reflection sheen, & subtle frame bevel!)
 * Makes building windows unmistakably look like real glass panes while staying clearly see-through both IN and OUT!
 */
export function createWindowGlassTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Subtle sky-blue glass tint gradient
  const bg = ctx.createLinearGradient(0, 0, 0, size);
  bg.addColorStop(0, 'rgba(165, 218, 255, 0.42)');
  bg.addColorStop(0.55, 'rgba(130, 195, 245, 0.28)');
  bg.addColorStop(1, 'rgba(195, 232, 255, 0.36)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Diagonal glossy glass sunlight reflection streaks (instantly reads as real glass!)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.beginPath();
  ctx.moveTo(28, 0);
  ctx.lineTo(86, 0);
  ctx.lineTo(0, 128);
  ctx.lineTo(0, 68);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.moveTo(114, 0);
  ctx.lineTo(138, 0);
  ctx.lineTo(0, 206);
  ctx.lineTo(0, 178);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 248, 235, 0.20)';
  ctx.beginPath();
  ctx.moveTo(size, 90);
  ctx.lineTo(size, 138);
  ctx.lineTo(148, size);
  ctx.lineTo(106, size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Subtle inner metallic edge highlight & crisp border so glass panes stand out clearly!
  ctx.strokeStyle = 'rgba(220, 242, 255, 0.62)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, size - 6, size - 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic Pleated Fabric Drape Texture for Interactive Open/Shut Window Curtains!
 */
export function createCurtainFabricTexture(rBase, gBase, bBase) {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < w; x++) {
    // Soft vertical drapery pleats (6 full pleats across panel)
    const wave = Math.sin((x / w) * Math.PI * 12);
    const shade = 0.72 + 0.34 * (0.5 + 0.5 * wave);
    const rr = Math.min(255, Math.round(rBase * shade));
    const gg = Math.min(255, Math.round(gBase * shade));
    const bb = Math.min(255, Math.round(bBase * shade));
    ctx.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
    ctx.fillRect(x, 0, 1, h);
  }
  // Subtle woven linen/velvet horizontal texture + bottom hem stitch
  ctx.fillStyle = 'rgba(0, 0, 0, 0.10)';
  for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.fillRect(0, h - 14, w, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hyper-Realistic 512px Alpha-Cutout Christmas Wreath Texture (hundreds of layered spruce needles,
 * sculpted crimson satin velvet bow, glossy metallic ruby/gold/silver baubles, pine cones & glowing fairy LEDs!)
 * Renders ALL 90 swinging door wreaths in 1 SINGLE InstancedMesh draw call for locked 60 FPS!
 */
export function createHyperChristmasWreathTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(1225);
  const cx = 256, cy = 242;

  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const a = (i / 420) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const r0 = 112 + (rand() - 0.5) * 32;
    const len = 46 + rand() * 36;
    const tilt = a + (rand() - 0.5) * 1.15;
    const x0 = cx + Math.cos(a) * r0;
    const y0 = cy + Math.sin(a) * r0;
    const x1 = x0 + Math.cos(tilt) * len;
    const y1 = y0 + Math.sin(tilt) * len;
    ctx.strokeStyle = rand() < 0.45 ? '#062612' : '#0b3d1c';
    ctx.lineWidth = 4.2 + rand() * 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }

  for (let i = 0; i < 680; i++) {
    const a = (i / 680) * Math.PI * 2 + (rand() - 0.5) * 0.06;
    const r0 = 118 + (rand() - 0.5) * 38;
    const len = 34 + rand() * 34;
    const tilt = a + (rand() - 0.5) * 1.25;
    const x0 = cx + Math.cos(a) * r0;
    const y0 = cy + Math.sin(a) * r0;
    const x1 = x0 + Math.cos(tilt) * len;
    const y1 = y0 + Math.sin(tilt) * len;
    const p = rand();
    ctx.strokeStyle = p < 0.36 ? '#145829' : p < 0.72 ? '#217538' : '#35944c';
    ctx.lineWidth = 2.6 + rand() * 1.8;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    if (rand() < 0.12) {
      ctx.strokeStyle = 'rgba(228, 245, 255, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * 0.68, y0 + (y1 - y0) * 0.68); ctx.lineTo(x1, y1); ctx.stroke();
    }
  }

  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 - 0.45;
    const px = cx + Math.cos(a) * 124;
    const py = cy + Math.sin(a) * 124;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a + 0.6);
    ctx.fillStyle = '#4f3018';
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 21, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 2.2;
    for (let s = -12; s <= 12; s += 6) {
      ctx.beginPath(); ctx.arc(0, s, 10, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    ctx.restore();
  }

  const baubleStyles = [
    ['#ff5868', '#c80c24', '#5c030e'],
    ['#fff2a6', '#e6b22e', '#6e4c06'],
    ['#ffffff', '#c8d4e4', '#556275']
  ];
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * Math.PI * 2 + 0.25;
    if (Math.abs(Math.sin(a) - 1) < 0.16) continue;
    const bx = cx + Math.cos(a) * 130;
    const by = cy + Math.sin(a) * 130;
    const st = baubleStyles[k % 3];
    const g = ctx.createRadialGradient(bx - 6, by - 7, 2, bx, by, 19);
    g.addColorStop(0, st[0]); g.addColorStop(0.45, st[1]); g.addColorStop(1, st[2]);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.ellipse(bx - 6, by - 7, 4.5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
  }

  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2 + 0.12;
    const lx = cx + Math.cos(a) * (108 + (k % 2) * 38);
    const ly = cy + Math.sin(a) * (108 + (k % 2) * 38);
    const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 15);
    lg.addColorStop(0, 'rgba(255, 252, 224, 1)');
    lg.addColorStop(0.35, 'rgba(255, 212, 108, 0.72)');
    lg.addColorStop(1, 'rgba(255, 186, 62, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 15, 0, Math.PI * 2); ctx.fill();
  }

  const bx = cx, by = cy + 132;
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.translate(bx + s * 14, by + 12);
    ctx.rotate(s * -0.22);
    const tg = ctx.createLinearGradient(-18, 0, 18, 0);
    tg.addColorStop(0, '#780816'); tg.addColorStop(0.5, '#d6142c'); tg.addColorStop(1, '#780816');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.lineTo(22, 92); ctx.lineTo(0, 74); ctx.lineTo(-22, 92); ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.translate(bx + s * 46, by - 4);
    ctx.rotate(s * -0.22);
    const lg = ctx.createRadialGradient(s * -10, -10, 6, 0, 0, 56);
    lg.addColorStop(0, '#f2243c'); lg.addColorStop(0.6, '#b80c22'); lg.addColorStop(1, '#5c0410');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.ellipse(0, 0, 52, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(40, 2, 8, 0.45)';
    ctx.beginPath(); ctx.ellipse(s * 6, 3, 24, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  const kg = ctx.createRadialGradient(bx - 4, by - 6, 3, bx, by, 24);
  kg.addColorStop(0, '#ff3b52'); kg.addColorStop(0.55, '#c40e24'); kg.addColorStop(1, '#5c0410');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.ellipse(bx, by, 20, 18, 0, 0, Math.PI * 2); ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Crisp Floating Street Speech Bubble Texture for Angry Civilians Yelling After Dodging Your Car!
 */
export function createSpeechBubbleTexture(text) {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  // Rounded speech bubble pill + downward pointer triangle
  const x = 18, y = 14, bw = w - 36, bh = 104, r = 28;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + bw - r, y);
  ctx.quadraticCurveTo(x + bw, y, x + bw, y + r);
  ctx.lineTo(x + bw, y + bh - r);
  ctx.quadraticCurveTo(x + bw, y + bh, x + bw - r, y + bh);
  ctx.lineTo(w * 0.5 + 20, y + bh);
  ctx.lineTo(w * 0.5, h - 8);
  ctx.lineTo(w * 0.5 - 20, y + bh);
  ctx.lineTo(x + r, y + bh);
  ctx.quadraticCurveTo(x, y + bh, x, y + bh - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();

  ctx.fillStyle = '#fffdf7';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#181c26';
  ctx.stroke();

  ctx.fillStyle = '#d4142c';
  ctx.font = '900 42px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w * 0.5, y + bh * 0.52);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Seasonal 512px Alpha-Cutout Door Wreath Texture for Thanksgiving, Easter, & Halloween!
 */
export function createSeasonalWreathTexture(theme = 'thanksgiving') {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(theme === 'thanksgiving' ? 1126 : theme === 'easter' ? 409 : 1031);
  const cx = 256, cy = 242;
  ctx.clearRect(0, 0, size, size);

  const palettes = {
    newyear: {
      foliage: ['#161c36', '#24305c', '#d8a624', '#ffd858', '#d8e4f5'],
      orbs: ['#ffd24d', '#ffffff', '#7cc4ff'],
      bow: ['#c89618', '#ffd858', '#6b4c08']
    },
    valentines: {
      foliage: ['#9c0e34', '#d81b52', '#ff4d84', '#ff8cb4', '#5c081e'],
      orbs: ['#ff2e68', '#ff9ec4', '#ffffff'],
      bow: ['#b8103c', '#ff3b78', '#5e061c']
    },
    stpatricks: {
      foliage: ['#0a5c28', '#148a3e', '#22b856', '#46d874', '#08401c'],
      orbs: ['#ffd24d', '#22ff78', '#ffffff'],
      bow: ['#0f7a34', '#22c55e', '#063d18']
    },
    blossom: {
      foliage: ['#c84888', '#f078b4', '#ffadd8', '#ffe4f2', '#4c7a48'],
      orbs: ['#ff68aa', '#ffffff', '#ffd4e8'],
      bow: ['#d84c90', '#ff8ec8', '#7a1e4c']
    },
    solstice: {
      foliage: ['#248a38', '#44b448', '#f4b418', '#ffd844', '#ff7818'],
      orbs: ['#ffd228', '#ff7a14', '#fff4a0'],
      bow: ['#d8640c', '#ff9e24', '#6e2c04']
    },
    july4th: {
      foliage: ['#123898', '#2258d8', '#c81c2e', '#e83446', '#eef4ff'],
      orbs: ['#ffffff', '#ff2a42', '#3888ff'],
      bow: ['#143898', '#2c68f0', '#0a1c52']
    },
    beachbash: {
      foliage: ['#0c8c9c', '#18b8c4', '#44e0d8', '#38b864', '#f4d478'],
      orbs: ['#ff6b52', '#ffe066', '#44fff0'],
      bow: ['#0c98a8', '#24d8e0', '#064e58']
    },
    harvestfair: {
      foliage: ['#9e1c24', '#d83838', '#e88824', '#f4c438', '#468a38'],
      orbs: ['#e62434', '#ffd24d', '#58c848'],
      bow: ['#a81824', '#e63946', '#560a10']
    },
    thanksgiving: {
      foliage: ['#8c2310', '#c84b14', '#e6881a', '#d8a624', '#6b3614'],
      orbs: ['#f07814', '#ffaa28', '#fff0c2'],
      bow: ['#9e1424', '#d42c38', '#520810']
    },
    easter: {
      foliage: ['#268a44', '#42ad58', '#68c870', '#8be08a', '#1e6e36'],
      orbs: ['#ff94c8', '#7cd8ff', '#ffe868', '#c89cff'],
      bow: ['#ff88c2', '#ffb8dc', '#b84278']
    },
    halloween: {
      foliage: ['#16121e', '#261b34', '#38224c', '#1e1828', '#4a2818'],
      orbs: ['#ff6b14', '#ffaa18', '#b24cff'],
      bow: ['#ff6210', '#ff9428', '#6e2404']
    }
  };
  const pal = palettes[theme] || palettes.thanksgiving;

  // Lush circular seasonal foliage / leaf / bramble wreath ring
  for (let i = 0; i < 420; i++) {
    const a = (i / 420) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const r0 = 114 + (rand() - 0.5) * 38;
    const x0 = cx + Math.cos(a) * r0;
    const y0 = cy + Math.sin(a) * r0;
    ctx.save();
    ctx.translate(x0, y0);
    ctx.rotate(a + (rand() - 0.5) * 1.4);
    ctx.fillStyle = pal.foliage[Math.floor(rand() * pal.foliage.length)];
    if (theme === 'halloween') {
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 4 + rand() * 3;
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(0, -14, 28, 4); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(0, 0, 26 + rand() * 14, 12 + rand() * 7, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Seasonal ornaments (mini pumpkins / pastel painted eggs / glowing jack-o'-lanterns!)
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + 0.25;
    if (Math.abs(Math.sin(a) - 1) < 0.16) continue;
    const ox = cx + Math.cos(a) * 128;
    const oy = cy + Math.sin(a) * 128;
    const col = pal.orbs[k % pal.orbs.length];
    ctx.fillStyle = col;
    ctx.beginPath();
    if (theme === 'easter') ctx.ellipse(ox, oy, 16, 22, a + 0.4, 0, Math.PI * 2);
    else ctx.ellipse(ox, oy, 20, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    if (theme === 'halloween' && k % 2 === 0) {
      // Glowing jack-o'-lantern eyes & grin
      ctx.fillStyle = '#fff08a';
      ctx.beginPath();
      ctx.moveTo(ox - 8, oy - 4); ctx.lineTo(ox - 3, oy - 8); ctx.lineTo(ox - 2, oy - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ox + 8, oy - 4); ctx.lineTo(ox + 3, oy - 8); ctx.lineTo(ox + 2, oy - 2); ctx.fill();
      ctx.fillRect(ox - 8, oy + 4, 16, 4);
    } else if (theme === 'easter') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox - 12, oy); ctx.lineTo(ox + 12, oy); ctx.stroke();
    } else {
      ctx.fillStyle = '#4c2c12';
      ctx.fillRect(ox - 3, oy - 21, 6, 7);
    }
  }

  // Sculpted seasonal ribbon bow at bottom
  const bx = cx, by = cy + 132;
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.translate(bx + s * 14, by + 12);
    ctx.rotate(s * -0.22);
    ctx.fillStyle = pal.bow[0];
    ctx.beginPath();
    ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.lineTo(22, 86); ctx.lineTo(0, 70); ctx.lineTo(-22, 86); ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(bx + s * 46, by - 4);
    ctx.rotate(s * -0.22);
    ctx.fillStyle = pal.bow[1];
    ctx.beginPath(); ctx.ellipse(0, 0, 50, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.bow[2];
    ctx.beginPath(); ctx.ellipse(s * 6, 3, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = pal.bow[1];
  ctx.beginPath(); ctx.ellipse(bx, by, 19, 17, 0, 0, Math.PI * 2); ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Painted Pastel Patterned Easter Egg Texture for Giant Plaza Easter Eggs & Easter Bunny GT!
 */
export function createEasterEggTexture(baseHex = '#82dcff', stripeHex = '#ff96cc', dotHex = '#fff088') {
  const w = 256, h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);

  // Decorative zigzag & horizontal pastel stripes
  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 56, w, 26);
  ctx.fillRect(0, 174, w, 26);

  ctx.strokeStyle = dotHex;
  ctx.lineWidth = 10;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 32) {
    ctx.lineTo(x, 128 + (x % 64 === 0 ? -18 : 18));
  }
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  for (let x = 16; x < w; x += 32) {
    ctx.beginPath(); ctx.arc(x, 69, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, 187, 6, 0, Math.PI * 2); ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
