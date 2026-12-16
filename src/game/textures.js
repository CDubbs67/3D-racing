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
  // Vertical expansion joints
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
  ctx.font = 'bold 52px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(line1, canvas.width / 2, 70);

  ctx.font = 'bold 38px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#ffe58f';
  ctx.fillText(line2, canvas.width / 2, 134);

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
  ctx.font = '900 32px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LOW SIGNAL', 128, 52);
  ctx.font = '900 38px Arial, sans-serif';
  ctx.fillText('5\' 2"', 128, 96);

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
