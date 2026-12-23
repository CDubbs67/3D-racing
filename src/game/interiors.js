import * as THREE from 'three';
import { CAR_CATALOG } from './cars.js';
import { getWindowBayLayout } from './cityMap.js';
import { createPlayerCar, mergeGroupMeshesByMaterial } from './models.js';
import {
  createCurtainFabricTexture,
  createGlowTexture,
  createHedgeTexture,
  createMarbleStoneTexture,
  createWindowGlassTexture,
  createWoodGrainTexture
} from './textures.js';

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
 * High-resolution procedural PBR interior textures (Herringbone Oak, Veined Marble,
 * Subway Tile, Woven Office Carpet, Persian Hotel Carpet, Bank Safety-Deposit Boxes,
 * $100 Cash Stacks, Latte Art, Server Blades, Evidence Corkboard & UI Screens).
 */
function createInteriorTextures() {
  const mk = (w, h, fn, repeatX = 1, repeatY = 1) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    fn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    if (repeatX !== 1 || repeatY !== 1) {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repeatX, repeatY);
    }
    return t;
  };

  const oakFloor = mk(512, 512, (ctx, w, h) => {
    const rand = mulberry32(101);
    ctx.fillStyle = '#6e492b';
    ctx.fillRect(0, 0, w, h);
    const pw = 64, ph = 16;
    for (let y = 0; y < h; y += ph) {
      const off = ((y / ph) % 2) * (pw * 0.5);
      for (let x = -pw; x < w + pw; x += pw) {
        const shade = Math.floor((rand() - 0.5) * 26);
        ctx.fillStyle = `rgb(${112 + shade}, ${74 + Math.floor(shade * 0.72)}, ${44 + Math.floor(shade * 0.52)})`;
        ctx.fillRect(x + off + 1, y + 1, pw - 2, ph - 2);
        ctx.fillStyle = 'rgba(32, 18, 8, 0.16)';
        ctx.fillRect(x + off + 2, y + 5, pw - 4, 1);
      }
    }
  }, 4, 4);

  const marbleTile = mk(512, 512, (ctx, w, h) => {
    const rand = mulberry32(202);
    ctx.fillStyle = '#e7e1d6';
    ctx.fillRect(0, 0, w, h);
    const tile = 128;
    for (let gy = 0; gy < h; gy += tile) {
      for (let gx = 0; gx < w; gx += tile) {
        const v = 222 + Math.floor(rand() * 18);
        ctx.fillStyle = `rgb(${v + 4}, ${v}, ${v - 8})`;
        ctx.fillRect(gx + 2, gy + 2, tile - 4, tile - 4);
        ctx.strokeStyle = 'rgba(130, 120, 108, 0.20)';
        ctx.lineWidth = 1.6;
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          let vx = gx + rand() * tile, vy = gy + 2;
          ctx.moveTo(vx, vy);
          for (let s = 0; s < 5; s++) { vx += (rand() - 0.5) * 26; vy += tile / 5; ctx.lineTo(vx, vy); }
          ctx.stroke();
        }
      }
    }
  }, 4, 4);

  const officeCarpet = mk(256, 256, (ctx, w, h) => {
    const rand = mulberry32(303);
    ctx.fillStyle = '#29354a';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4500; i++) {
      const v = Math.floor((rand() - 0.5) * 22);
      ctx.fillStyle = `rgb(${41 + v}, ${53 + v}, ${74 + v})`;
      ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 2, 1);
    }
    ctx.strokeStyle = 'rgba(12, 18, 28, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 126, 126);
    ctx.strokeRect(129, 129, 126, 126);
  }, 5, 5);

  const hotelCarpet = mk(512, 512, (ctx, w, h) => {
    const rand = mulberry32(404);
    ctx.fillStyle = '#6e1020';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4500; i++) {
      const v = Math.floor((rand() - 0.5) * 20);
      ctx.fillStyle = `rgb(${110 + v}, ${16 + Math.max(0, v)}, ${32 + Math.max(0, v)})`;
      ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 2, 2);
    }
    ctx.strokeStyle = '#d8a93e';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 38, w - 76, h - 76);
    for (let y = 96; y < h - 64; y += 108) {
      for (let x = 96; x < w - 64; x += 108) {
        ctx.strokeStyle = 'rgba(226, 184, 78, 0.55)';
        ctx.beginPath();
        ctx.moveTo(x, y - 34); ctx.lineTo(x + 34, y); ctx.lineTo(x, y + 34); ctx.lineTo(x - 34, y);
        ctx.closePath();
        ctx.stroke();
      }
    }
  }, 2, 2);

  const clinicalTile = mk(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ccd7e2';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      for (let x = 0; x < w; x += 64) {
        ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? '#ecf3f9' : '#e3edf5';
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
  }, 6, 6);

  const makeWallTex = (upperHex, lowerHex, railHex) => mk(512, 512, (ctx, w, h) => {
    ctx.fillStyle = upperHex;
    ctx.fillRect(0, 0, w, h * 0.68);
    ctx.fillStyle = lowerHex;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 4;
    for (let x = 16; x < w; x += 128) ctx.strokeRect(x, h * 0.73, 96, h * 0.20);
    ctx.fillStyle = railHex;
    ctx.fillRect(0, h * 0.665, w, 12);
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 18, w, 18);
  }, 3, 1);

  const wallBank = makeWallTex('#e5dfd2', '#523622', '#382416');
  const wallOffice = makeWallTex('#dce4ef', '#bcc7d6', '#8d9bae');
  const wallDarkLab = makeWallTex('#1e2636', '#141924', '#2de2ff');
  const wallCafe = mk(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#ddd4c4';
    ctx.fillRect(0, 0, w, h * 0.64);
    ctx.strokeStyle = 'rgba(90, 82, 72, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 0; y < h * 0.64; y += 24) {
      const off = ((y / 24) % 2) * 32;
      for (let x = -64; x < w + 64; x += 64) ctx.strokeRect(x + off, y, 64, 24);
    }
    ctx.fillStyle = '#4e311d';
    ctx.fillRect(0, h * 0.64, w, h * 0.36);
    ctx.fillStyle = '#2e1b0e';
    ctx.fillRect(0, h * 0.63, w, 10);
  }, 3, 1);

  const depositBoxes = mk(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#6f7987';
    ctx.fillRect(0, 0, w, h);
    const cw = 64, ch = 42;
    for (let y = 8; y < h - 8; y += ch) {
      for (let x = 8; x < w - 8; x += cw) {
        ctx.fillStyle = '#9aa4b2';
        ctx.fillRect(x + 2, y + 2, cw - 6, ch - 6);
        ctx.strokeStyle = '#38404d';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, cw - 6, ch - 6);
        ctx.fillStyle = '#d4a63a';
        ctx.fillRect(x + 10, y + 8, 18, 8);
        ctx.fillStyle = '#181c22';
        ctx.beginPath();
        ctx.arc(x + cw - 16, y + ch * 0.5, 3, 0, Math.PI * 2);
        ctx.arc(x + cw - 26, y + ch * 0.5, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, 2, 1);

  const cashTex = mk(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#3b7344';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b9d4b2';
    ctx.fillRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = '#254f2d';
    ctx.lineWidth = 5;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.fillStyle = '#2d5734';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.5, 34, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#254f2d';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('100', 22, 42);
    ctx.fillText('100', w - 76, h - 22);
    ctx.fillStyle = '#e5bd49';
    ctx.fillRect(w * 0.5 - 20, 0, 40, h);
    ctx.fillStyle = '#2c2208';
    ctx.font = '900 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('$10K', w * 0.5, h * 0.56);
  });

  const latteArt = mk(128, 128, (ctx) => {
    ctx.fillStyle = '#6f4222';
    ctx.beginPath();
    ctx.arc(64, 64, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5e7d0';
    ctx.beginPath();
    ctx.moveTo(64, 92);
    ctx.bezierCurveTo(22, 62, 28, 28, 64, 48);
    ctx.bezierCurveTo(100, 28, 106, 62, 64, 92);
    ctx.fill();
  });

  const serverFace = mk(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#12161e';
    ctx.fillRect(0, 0, w, h);
    for (let y = 12; y < h - 12; y += 28) {
      ctx.fillStyle = '#1e2532';
      ctx.fillRect(10, y, w - 20, 22);
      ctx.fillStyle = '#090c11';
      for (let x = 20; x < 168; x += 12) ctx.fillRect(x, y + 6, 7, 10);
      ctx.fillStyle = y % 56 === 12 ? '#2de2ff' : '#24ff88';
      ctx.fillRect(184, y + 8, 14, 6);
      ctx.fillStyle = '#ffbe2e';
      ctx.fillRect(206, y + 8, 8, 6);
      ctx.fillStyle = '#38e8ff';
      ctx.fillRect(222, y + 8, 12, 6);
    }
  });

  const evidenceBoard = mk(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9c734b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3e2918';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    const pts = [[85, 76], [210, 68], [345, 84], [430, 145], [270, 182], [125, 178]];
    ctx.strokeStyle = '#e02438';
    ctx.lineWidth = 3;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    for (const [px, py] of pts) {
      ctx.fillStyle = '#f2efe9';
      ctx.fillRect(px - 28, py - 22, 56, 46);
      ctx.fillStyle = '#253042';
      ctx.fillRect(px - 22, py - 16, 44, 28);
      ctx.fillStyle = '#ff243c';
      ctx.beginPath(); ctx.arc(px, py - 18, 4, 0, Math.PI * 2); ctx.fill();
    }
  });

  const makeScreen = (mode) => mk(512, 256, (ctx, w, h) => {
    if (mode === 'code') {
      ctx.fillStyle = '#0c1320';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#152034';
      ctx.fillRect(0, 0, 92, h);
      ctx.fillRect(0, 0, w, 26);
      const cols = ['#38e8ff', '#5cff9d', '#ffbe44', '#c09bff', '#ff6e8a'];
      for (let y = 42; y < h - 16; y += 16) {
        ctx.fillStyle = cols[((y / 16) | 0) % cols.length];
        ctx.fillRect(112 + ((y * 5) % 44), y, 70 + ((y * 37) % 240), 7);
      }
    } else if (mode === 'stocks') {
      ctx.fillStyle = '#07111a';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#182b3e';
      ctx.lineWidth = 1;
      for (let y = 32; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for (let x = 24; x < w - 20; x += 22) {
        const up = (x * 13) % 3 !== 0;
        const top = 56 + ((x * 29) % 110);
        const bh = 22 + ((x * 17) % 48);
        ctx.fillStyle = up ? '#24ff88' : '#ff3a5c';
        ctx.fillRect(x, top, 12, bh);
        ctx.fillRect(x + 5, top - 12, 2, bh + 24);
      }
      ctx.fillStyle = '#24ff88';
      ctx.font = '900 26px monospace';
      ctx.fillText('METRO IDX  +7.42% ▲', 18, 34);
    } else if (mode === 'ecg') {
      ctx.fillStyle = '#051210';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#22ff88';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 128) {
        ctx.moveTo(x, 120); ctx.lineTo(x + 42, 120); ctx.lineTo(x + 54, 42);
        ctx.lineTo(x + 68, 168); ctx.lineTo(x + 82, 120); ctx.lineTo(x + 128, 120);
      }
      ctx.stroke();
      ctx.fillStyle = '#22ff88';
      ctx.font = '900 32px monospace';
      ctx.fillText('HR 72 BPM   SpO2 99%', 20, 38);
    } else if (mode === 'menu') {
      ctx.fillStyle = '#181c1a';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d4a65e';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#ffd988';
      ctx.font = '900 38px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('24H METRO COFFEE ROASTERS', w * 0.5, 56);
      ctx.fillStyle = '#f2ece1';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('DOUBLE ESPRESSO $3.50  •  OAT LATTE $5.50', w * 0.5, 114);
      ctx.fillText('CARAMEL MACCHIATO $5.75  •  COLD BREW $4.50', w * 0.5, 162);
      ctx.fillText('FRESH CROISSANTS, GLAZED DONUTS & CAKES', w * 0.5, 212);
    } else if (mode === 'dispatch') {
      ctx.fillStyle = '#071426';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#1b5091';
      ctx.lineWidth = 2;
      for (let x = 40; x < w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 16); ctx.lineTo(x, h - 16); ctx.stroke(); }
      for (let y = 36; y < h; y += 44) { ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke(); }
      ctx.fillStyle = '#ff2a4b';
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.54, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38e8ff';
      ctx.font = '900 26px monospace';
      ctx.fillText('METRO PD DISPATCH • ALL UNITS PURSUIT', 22, 34);
    }
  });

  return {
    oakFloor, marbleTile, officeCarpet, hotelCarpet, clinicalTile,
    wallBank, wallOffice, wallDarkLab, wallCafe, depositBoxes,
    cashTex, latteArt, serverFace, evidenceBoard,
    screenCode: makeScreen('code'), screenStocks: makeScreen('stocks'),
    screenEcg: makeScreen('ecg'), screenMenu: makeScreen('menu'),
    screenDispatch: makeScreen('dispatch')
  };
}

/**
 * Builds fast, zero-PointLight, distance-cullable, multi-floor hyper-realistic 3D interiors
 * with grounded curved furniture, completely round lush plants, interior partition walls & hinged doors!
 */
export function buildCityInteriors(scene, extraBuildings = [], exteriorDoors = []) {
  const root = new THREE.Group();
  root.visible = false;

  // Complete interactive & 3D navigation registry for First-Person On-Foot exploration, heists & stair climbing!
  const nav = {
    rooms: [],
    stairs: [],
    doors: [],
    curtains: [],
    loot: [],
    portals: [],
    seats: [],
    garageDecks: [],
    garageProps: []
  };
  root.userData.nav = nav;

  // Helper: Registers a world-space chair/couch seat anchor onto the enclosing room so civilians can sit naturally!
  const registerSeat = (parent, lx, seatFootY, lz, ry = 0, mode = 'sit') => {
    let cur = parent;
    let wx = lx;
    let wz = lz;
    let yaw = ry;
    let roomRec = null;
    while (cur) {
      if (cur.userData && cur.userData.roomRec) {
        roomRec = cur.userData.roomRec;
        wx += cur.position.x;
        wz += cur.position.z;
        break;
      }
      const c = Math.cos(cur.rotation.y || 0);
      const s = Math.sin(cur.rotation.y || 0);
      const nx = wx * c + wz * s + (cur.position ? cur.position.x : 0);
      const nz = -wx * s + wz * c + (cur.position ? cur.position.z : 0);
      wx = nx;
      wz = nz;
      yaw += cur.rotation.y || 0;
      cur = cur.parent;
    }
    if (!roomRec) return;
    const seatRec = {
      roomId: roomRec.id,
      x: wx,
      y: roomRec.y + seatFootY,
      z: wz,
      yaw,
      mode
    };
    roomRec.seats.push(seatRec);
    nav.seats.push(seatRec);
  };

  // Helper: Registers a solid 3D world-space AABB prop collider onto a room (supports jump-over & stand-on-top!)
  const addSolidProp = (room, lx, ly0, lz, w, h, d, ry = 0, jumpable = true) => {
    const rec = room && room.userData ? room.userData.roomRec : null;
    if (!rec) return;
    const c = Math.abs(Math.cos(ry));
    const s = Math.abs(Math.sin(ry));
    const rw = w * c + d * s;
    const rd = w * s + d * c;
    const wx = room.position.x + lx;
    const wy = room.position.y + ly0;
    const wz = room.position.z + lz;
    rec.props.push({
      minX: wx - rw * 0.5,
      maxX: wx + rw * 0.5,
      minY: wy,
      maxY: wy + h,
      minZ: wz - rd * 0.5,
      maxZ: wz + rd * 0.5,
      jumpable
    });
  };

  const tex = createInteriorTextures();
  const woodGrainTex = createWoodGrainTexture();
  const marbleTex = createMarbleStoneTexture('#e6e0d4');
  const hedgeTex = createHedgeTexture();
  const warmGlowTex = createGlowTexture('rgba(255,204,112,1)', 'rgba(255,180,70,0)');

  // Self-lit PBR interior materials -> ZERO interior PointLights needed -> locked 60 FPS!
  const lit = (map, tint, ei = 0.36, extra = {}) =>
    new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: tint, emissiveIntensity: ei, ...extra });

  const mats = {
    wallBank: lit(tex.wallBank, 0xfff0d4, 0.38, { roughness: 0.78, side: THREE.BackSide }),
    wallOffice: lit(tex.wallOffice, 0xe8f2ff, 0.38, { roughness: 0.75, side: THREE.BackSide }),
    wallDarkLab: lit(tex.wallDarkLab, 0x8cc8ff, 0.34, { roughness: 0.62, metalness: 0.25, side: THREE.BackSide }),
    wallCafe: lit(tex.wallCafe, 0xffdfaa, 0.40, { roughness: 0.72, side: THREE.BackSide }),
    partWarm: lit(tex.wallBank, 0xfff0d4, 0.34, { roughness: 0.78 }),
    partOffice: lit(tex.wallOffice, 0xe8f2ff, 0.34, { roughness: 0.75 }),
    partDark: lit(tex.wallDarkLab, 0x8cc8ff, 0.30, { roughness: 0.65 }),
    partCafe: lit(tex.wallCafe, 0xffdfaa, 0.36, { roughness: 0.72 }),
    windowGlass: new THREE.MeshStandardMaterial({
      map: createWindowGlassTexture(),
      color: 0xd8f0ff,
      emissive: 0x3a648c,
      emissiveIntensity: 0.30,
      roughness: 0.06,
      metalness: 0.35,
      transparent: true,
      opacity: 0.54,
      depthWrite: false,
      side: THREE.FrontSide
    }),
    windowFrame: new THREE.MeshStandardMaterial({ color: 0x1e2532, roughness: 0.34, metalness: 0.72 }),
    curtainBurgundy: lit(createCurtainFabricTexture(132, 24, 38), 0x3b0810, 0.24, { roughness: 0.88, side: THREE.DoubleSide }),
    curtainSlate: lit(createCurtainFabricTexture(54, 72, 98), 0x142032, 0.24, { roughness: 0.86, side: THREE.DoubleSide }),
    curtainCream: lit(createCurtainFabricTexture(216, 198, 170), 0x423624, 0.26, { roughness: 0.88, side: THREE.DoubleSide }),
    curtainTeal: lit(createCurtainFabricTexture(32, 92, 108), 0x0a2630, 0.24, { roughness: 0.86, side: THREE.DoubleSide }),
    floorMarble: lit(tex.marbleTile, 0xfff2dc, 0.30, { roughness: 0.24, metalness: 0.14, side: THREE.DoubleSide }),
    floorOak: lit(tex.oakFloor, 0xffe4be, 0.30, { roughness: 0.62, side: THREE.DoubleSide }),
    floorCarpet: lit(tex.officeCarpet, 0xd8e8ff, 0.30, { roughness: 0.94, side: THREE.DoubleSide }),
    floorHotel: lit(tex.hotelCarpet, 0xffd2b8, 0.34, { roughness: 0.92, side: THREE.DoubleSide }),
    floorTile: lit(tex.clinicalTile, 0xe8f8ff, 0.34, { roughness: 0.30, side: THREE.DoubleSide }),
    floorSteel: new THREE.MeshStandardMaterial({ color: 0x3b4454, emissive: 0x12161e, roughness: 0.36, metalness: 0.68, side: THREE.DoubleSide }),
    woodDesk: lit(woodGrainTex, 0xffdfb8, 0.22, { roughness: 0.56 }),
    darkWood: lit(woodGrainTex, 0x8a6042, 0.18, { color: 0x72503a, roughness: 0.48 }),
    bentwood: lit(woodGrainTex, 0xa87650, 0.20, { color: 0x855a3a, roughness: 0.50, side: THREE.DoubleSide }),
    marbleTrim: lit(marbleTex, 0xfff0dc, 0.24, { roughness: 0.26, metalness: 0.10 }),
    whiteDesk: new THREE.MeshStandardMaterial({ color: 0xf1f5fa, emissive: 0x262c34, roughness: 0.32, side: THREE.DoubleSide }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x1a202b, roughness: 0.34, metalness: 0.80 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb2bcc9, emissive: 0x181c22, roughness: 0.22, metalness: 0.88 }),
    vaultSteel: new THREE.MeshStandardMaterial({ color: 0x525d6e, emissive: 0x141820, roughness: 0.28, metalness: 0.84 }),
    depositWall: lit(tex.depositBoxes, 0xdce6f5, 0.28, { roughness: 0.34, metalness: 0.72 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xffcd38, emissive: 0x7a5200, emissiveIntensity: 0.45, roughness: 0.14, metalness: 0.94 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd9a83c, emissive: 0x453008, roughness: 0.24, metalness: 0.88 }),
    cash: lit(tex.cashTex, 0xd8f5d0, 0.28, { roughness: 0.72 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xc4e4ff, transparent: true, opacity: 0.30, roughness: 0.08 }),
    chairBlue: new THREE.MeshStandardMaterial({ color: 0x234c88, emissive: 0x0b1a30, roughness: 0.74, side: THREE.DoubleSide }),
    chairLeather: new THREE.MeshStandardMaterial({ color: 0x452b1d, emissive: 0x140b06, roughness: 0.42, side: THREE.DoubleSide }),
    velvetRed: new THREE.MeshStandardMaterial({ color: 0x8e182c, emissive: 0x26060b, roughness: 0.84 }),
    velvetTeal: new THREE.MeshStandardMaterial({ color: 0x1e6875, emissive: 0x081e22, roughness: 0.84 }),
    sheetWhite: new THREE.MeshStandardMaterial({ color: 0xf5f8fc, emissive: 0x2a3038, roughness: 0.84 }),
    blanketBlue: new THREE.MeshStandardMaterial({ color: 0x4288c7, emissive: 0x102438, roughness: 0.86 }),
    duvetCream: new THREE.MeshStandardMaterial({ color: 0xe8dfd0, emissive: 0x2a241c, roughness: 0.88 }),
    porcelain: new THREE.MeshStandardMaterial({ color: 0xfaf7f2, emissive: 0x262420, roughness: 0.16 }),
    latteArt: lit(tex.latteArt, 0xffe4be, 0.26, { roughness: 0.35 }),
    roundFoliage: lit(hedgeTex, 0x6ba868, 0.22, { roughness: 0.82 }),
    leafBlade: new THREE.MeshStandardMaterial({ color: 0x2c6e3b, emissive: 0x0a2210, roughness: 0.72, side: THREE.DoubleSide }),
    serverFace: new THREE.MeshStandardMaterial({ map: tex.serverFace, emissiveMap: tex.serverFace, emissive: 0xffffff, emissiveIntensity: 0.80, roughness: 0.35 }),
    evidenceMat: lit(tex.evidenceBoard, 0xffead0, 0.32, { roughness: 0.82 }),
    ceilingLight: new THREE.MeshBasicMaterial({ color: 0xfff5e0 }),
    cyanGlow: new THREE.MeshBasicMaterial({ color: 0x2de2ff }),
    screenCode: new THREE.MeshBasicMaterial({ map: tex.screenCode }),
    screenStocks: new THREE.MeshBasicMaterial({ map: tex.screenStocks }),
    screenEcg: new THREE.MeshBasicMaterial({ map: tex.screenEcg }),
    screenMenu: new THREE.MeshBasicMaterial({ map: tex.screenMenu }),
    screenDispatch: new THREE.MeshBasicMaterial({ map: tex.screenDispatch })
  };

  // --- Shared Cached Geometries (huge RAM & draw-setup savings!) ---
  const roundedRectShape = (w, d, r) => {
    const sh = new THREE.Shape();
    const hw = w * 0.5, hd = d * 0.5;
    sh.moveTo(-hw + r, -hd);
    sh.lineTo(hw - r, -hd); sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
    sh.lineTo(hw, hd - r); sh.quadraticCurveTo(hw, hd, hw - r, hd);
    sh.lineTo(-hw + r, hd); sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
    sh.lineTo(-hw, -hd + r); sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
    return sh;
  };

  const archedHeadboardGeo = (w, hBase, hPeak) => {
    const hw = w * 0.5;
    const sh = new THREE.Shape();
    sh.moveTo(-hw, 0);
    sh.lineTo(-hw, hBase);
    sh.quadraticCurveTo(0, hPeak, hw, hBase);
    sh.lineTo(hw, 0);
    sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    geo.translate(0, 0, -0.06);
    return geo;
  };

  // Gold ingot trapezoid geometry
  const ingotShape = new THREE.Shape();
  ingotShape.moveTo(-0.24, 0); ingotShape.lineTo(0.24, 0); ingotShape.lineTo(0.16, 0.19); ingotShape.lineTo(-0.16, 0.19); ingotShape.closePath();
  const goldIngotGeo = new THREE.ExtrudeGeometry(ingotShape, { depth: 0.78, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2 });
  goldIngotGeo.translate(0, 0, -0.39);

  // Curved S-contour office backrest
  const lumbarShape = new THREE.Shape();
  lumbarShape.moveTo(0, 0);
  lumbarShape.bezierCurveTo(-0.07, 0.22, 0.08, 0.46, 0.02, 0.72);
  lumbarShape.lineTo(0.09, 0.72);
  lumbarShape.bezierCurveTo(0.15, 0.46, 0.0, 0.22, 0.07, 0);
  lumbarShape.closePath();
  const lumbarGeo = new THREE.ExtrudeGeometry(lumbarShape, { depth: 0.52, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.018, bevelSegments: 2 });
  lumbarGeo.translate(0, 0, -0.26);
  lumbarGeo.rotateY(-Math.PI / 2);

  // Smooth curved Lathe ceramic planter pot
  const potPts = [
    new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.24, 0.0), new THREE.Vector2(0.32, 0.22),
    new THREE.Vector2(0.37, 0.48), new THREE.Vector2(0.34, 0.62), new THREE.Vector2(0.31, 0.62)
  ];
  const roundPotGeo = new THREE.LatheGeometry(potPts, 18);

  // Curved arching broad botanical leaf for completely round potted plants
  const botLeafGeo = new THREE.PlaneGeometry(0.26, 0.62, 2, 4);
  botLeafGeo.translate(0, 0.31, 0);
  const blPos = botLeafGeo.attributes.position;
  for (let i = 0; i < blPos.count; i++) {
    const x = blPos.getX(i), y = blPos.getY(i), t = y / 0.62;
    blPos.setX(i, x * Math.sin(t * Math.PI));
    blPos.setZ(i, Math.sin(t * Math.PI) * 0.16 - t * t * 0.22);
  }
  botLeafGeo.computeVertexNormals();

  // Shared curved bed geometries (100% solid, zero floating!)
  const G = {
    hospMatt: (() => { const g = new THREE.ExtrudeGeometry(roundedRectShape(1.54, 2.90, 0.22), { depth: 0.20, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 }); g.rotateX(Math.PI / 2); return g; })(),
    hospBlanket: (() => { const g = new THREE.ExtrudeGeometry(roundedRectShape(1.62, 1.82, 0.22), { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 }); g.rotateX(Math.PI / 2); return g; })(),
    hospHB: archedHeadboardGeo(1.64, 0.56, 0.92),
    hospFB: archedHeadboardGeo(1.64, 0.34, 0.56),
    aptMatt: (() => { const g = new THREE.ExtrudeGeometry(roundedRectShape(2.14, 2.74, 0.24), { depth: 0.24, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2 }); g.rotateX(Math.PI / 2); return g; })(),
    aptBlanket: (() => { const g = new THREE.ExtrudeGeometry(roundedRectShape(2.24, 1.76, 0.24), { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 }); g.rotateX(Math.PI / 2); return g; })(),
    aptHB: archedHeadboardGeo(2.28, 0.72, 1.12),
    bedRail: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.56, -0.82), new THREE.Vector3(0, 1.04, -0.76),
      new THREE.Vector3(0, 1.04, 0.58), new THREE.Vector3(0, 0.56, 0.64)
    ]), 12, 0.024, 6, false),
    officeArmL: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, 0.49, 0.04), new THREE.Vector3(-0.02, 0.52, 0.04),
      new THREE.Vector3(-0.02, 0.73, 0.04), new THREE.Vector3(-0.02, 0.74, -0.22)
    ]), 10, 0.024, 6, false),
    officeArmR: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.49, 0.04), new THREE.Vector3(0.02, 0.52, 0.04),
      new THREE.Vector3(0.02, 0.73, 0.04), new THREE.Vector3(0.02, 0.74, -0.22)
    ]), 10, 0.024, 6, false),
    officeSpine: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.48, 0.0), new THREE.Vector3(0, 0.48, 0.26), new THREE.Vector3(0, 0.74, 0.30)
    ]), 8, 0.028, 6, false),
    pillow: new THREE.SphereGeometry(0.34, 12, 10),
    roundPlantSphere: new THREE.SphereGeometry(0.46, 14, 12),
    cafeLeg: new THREE.CylinderGeometry(0.022, 0.030, 0.46, 8),
    cafeStretcher: new THREE.TorusGeometry(0.22, 0.014, 6, 14),
    cafeSeat: new THREE.CylinderGeometry(0.30, 0.29, 0.075, 16),
    cafeSeatRim: new THREE.TorusGeometry(0.285, 0.036, 6, 16),
    cafeBack: new THREE.CylinderGeometry(0.30, 0.30, 0.34, 16, 1, true, -Math.PI * 0.42, Math.PI * 0.84),
    cafeBackLip: new THREE.TorusGeometry(0.30, 0.025, 6, 16, Math.PI * 0.84),
    cafeSpindle: new THREE.CylinderGeometry(0.016, 0.018, 0.28, 6),
    casterWheel: new THREE.CylinderGeometry(0.036, 0.036, 0.035, 8),
    casterSpoke: new THREE.CylinderGeometry(0.020, 0.026, 0.35, 6),
    officeSeat: new THREE.CylinderGeometry(0.32, 0.31, 0.085, 16),
    officeWaterfall: new THREE.CapsuleGeometry(0.044, 0.42, 6, 8),
    officeHeadrest: new THREE.CapsuleGeometry(0.062, 0.26, 6, 10),
    sofaFoot: new THREE.SphereGeometry(0.095, 8, 8),
    sofaSeatCush: new THREE.CapsuleGeometry(0.22, 0.88, 6, 12),
    sofaBackRail: new THREE.CylinderGeometry(0.15, 0.15, 4.06, 12),
    sofaArmRoll: new THREE.CylinderGeometry(0.20, 0.20, 1.54, 14),
    mugSaucer: new THREE.CylinderGeometry(0.17, 0.12, 0.025, 12),
    mugCup: new THREE.CylinderGeometry(0.10, 0.08, 0.19, 12),
    mugHandle: new THREE.TorusGeometry(0.058, 0.015, 6, 10, Math.PI),
    mugFoam: new THREE.CircleGeometry(0.09, 10),
    cashBill: new THREE.BoxGeometry(0.42, 0.13, 0.22),
    doorKnob: new THREE.SphereGeometry(0.06, 8, 8)
  };

  // --- Helper: Building Cluster Wrapper (tracks world (cx, cz) + separate curtainGroup for 48m curtain culling!) ---
  const createCluster = (cx, cz) => {
    const grp = new THREE.Group();
    grp.userData.cx = cx;
    grp.userData.cz = cz;
    const curtainGroup = new THREE.Group();
    grp.add(curtainGroup);
    grp.userData.curtainGroup = curtainGroup;
    root.add(grp);
    return grp;
  };

  // Helper: Builds a horizontal floor or ceiling plane with a real geometric stairwell cutout hole!
  const makeCutSlabGeo = (w, d, hole, isCeiling) => {
    const hw = w * 0.5;
    const hd = d * 0.5;
    const sh = new THREE.Shape();
    sh.moveTo(-hw, -hd);
    sh.lineTo(hw, -hd);
    sh.lineTo(hw, hd);
    sh.lineTo(-hw, hd);
    sh.closePath();

    if (hole) {
      const hx = hole.x;
      const hy = isCeiling ? hole.z : -hole.z;
      const minX = Math.max(-hw + 0.35, hx - hole.w * 0.5);
      const maxX = Math.min(hw - 0.35, hx + hole.w * 0.5);
      const minY = Math.max(-hd + 0.35, hy - hole.d * 0.5);
      const maxY = Math.min(hd - 0.35, hy + hole.d * 0.5);
      if (maxX > minX + 0.5 && maxY > minY + 0.5) {
        const path = new THREE.Path();
        path.moveTo(minX, minY);
        path.lineTo(minX, maxY);
        path.lineTo(maxX, maxY);
        path.lineTo(maxX, minY);
        path.closePath();
        sh.holes.push(path);
      }
    }

    const geo = new THREE.ShapeGeometry(sh);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + hw) / w, (pos.getY(i) + hd) / d);
    }
    uv.needsUpdate = true;
    return geo;
  };

  // Helper: Computes exact stairwell cutout bounding box matching addStaircase(room, sx, sz, ..., flightW)
  const stairHole = (sx, sz, flightW = 1.45) => ({
    x: sx,
    z: sz - 0.78,
    w: flightW * 2.28,
    d: 6.75
  });

  // Helper: Complete architectural guardrail wrapping an upper-floor stairwell opening.
  // When `hasUpperStair` is true (middle floors), leave the entire +Z edge open so the next staircase's entry at (-X, +Z) is NEVER blocked!
  const addStairwellGuardrail = (room, hole, railMat = mats.steel, hasUpperStair = false) => {
    const hw = hole.w * 0.5;
    const hd = hole.d * 0.5;
    const railY = 0.96;
    const midY = 0.50;
    const postGeo = new THREE.CylinderGeometry(0.028, 0.028, railY + 0.02, 6);

    const addSeg = (x1, z1, x2, z2, nPosts) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const ang = Math.atan2(dx, dz);
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;

      const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len + 0.06, 8), railMat);
      topBar.rotation.x = Math.PI / 2;
      topBar.rotation.z = -ang;
      topBar.position.set(cx, railY, cz);
      room.add(topBar);

      const midBar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, len + 0.04, 6), railMat);
      midBar.rotation.x = Math.PI / 2;
      midBar.rotation.z = -ang;
      midBar.position.set(cx, midY, cz);
      room.add(midBar);

      for (let i = 0; i <= nPosts; i++) {
        const t = i / nPosts;
        const post = new THREE.Mesh(postGeo, railMat);
        post.position.set(x1 + dx * t, railY * 0.5, z1 + dz * t);
        room.add(post);
      }
    };

    // Back (-Z), Left (-X), Right (+X) guardrails; Front-Left (+Z over Flight 1 drop) ONLY on top floor with no upper stair!
    addSeg(hole.x - hw, hole.z - hd, hole.x + hw, hole.z - hd, 3);
    addSeg(hole.x - hw, hole.z - hd, hole.x - hw, hole.z + hd, 4);
    addSeg(hole.x + hw, hole.z - hd, hole.x + hw, hole.z + hd, 4);
    if (!hasUpperStair) {
      addSeg(hole.x - hw, hole.z + hd, hole.x, hole.z + hd, 2);
    }
  };

  // Helper: Builds an inward-facing exterior room wall with 1:1 matching building-styled glass windows
  // AND interactive 3D pleated curtains on a metallic rod you can OPEN & SHUT with [E]!
  const makeWindowWall = (wallW, wallH, sideMat, frameMat, curtainMat, roomX, roomY, roomZ, wallOffX, wallOffZ, wallRy, curtainParent) => {
    const wg = new THREE.Group();
    const hw = wallW * 0.5;
    const sh = new THREE.Shape();
    sh.moveTo(-hw, 0);
    sh.lineTo(hw, 0);
    sh.lineTo(hw, wallH);
    sh.lineTo(-hw, wallH);
    sh.closePath();

    // Exact same vertical window band as cityMap.js exterior walls (y = 1.15 .. 3.75 local above floorY!)
    const winBot = 1.15;
    const winTop = Math.min(wallH - 0.65, 3.75);
    const winH = winTop - winBot;
    const windows = [];

    // Use outer building span (wallW + 1.6) so bay centers & widths match cityMap.js exterior openings 1:1!
    const bays = getWindowBayLayout(wallW + 1.6);
    if (winH >= 1.4) {
      for (const bay of bays) {
        const x0 = bay.cx - bay.w * 0.5;
        const x1 = bay.cx + bay.w * 0.5;
        if (x0 < -hw + 0.45 || x1 > hw - 0.45) continue;
        const hole = new THREE.Path();
        hole.moveTo(x0, winBot);
        hole.lineTo(x0, winTop);
        hole.lineTo(x1, winTop);
        hole.lineTo(x1, winBot);
        hole.closePath();
        sh.holes.push(hole);
        windows.push({ cx: bay.cx, w: bay.w });
      }
    }

    const geo = new THREE.ShapeGeometry(sh);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + hw) / wallW, pos.getY(i) / wallH);
    }
    uv.needsUpdate = true;

    const wallMesh = new THREE.Mesh(geo, sideMat);
    wg.add(wallMesh);

    const frameT = 0.065;
    const cosW = Math.cos(wallRy);
    const sinW = Math.sin(wallRy);
    const rodMat = frameMat === mats.brass ? mats.brass : mats.steel;
    for (const win of windows) {
      // Single inward-facing glossy glass pane (FrontSide -> visible from inside, zero double-pane thickness from outside!)
      const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(win.w, winH), mats.windowGlass);
      glassPane.position.set(win.cx, winBot + winH * 0.5, 0.01);
      glassPane.renderOrder = 4;
      wg.add(glassPane);

      // Building-matched sleek ~2-inch interior window frame + slim 2x2 cross muntins!
      const sill = new THREE.Mesh(new THREE.BoxGeometry(win.w + 0.14, 0.08, 0.05), frameMat);
      sill.position.set(win.cx, winBot, 0.02);
      wg.add(sill);
      const head = new THREE.Mesh(new THREE.BoxGeometry(win.w + 0.14, 0.07, 0.05), frameMat);
      head.position.set(win.cx, winTop, 0.02);
      wg.add(head);
      for (const side of [-1, 1]) {
        const jamb = new THREE.Mesh(new THREE.BoxGeometry(frameT, winH + 0.08, 0.05), frameMat);
        jamb.position.set(win.cx + side * (win.w * 0.5), winBot + winH * 0.5, 0.02);
        wg.add(jamb);
      }
      const mullV = new THREE.Mesh(new THREE.BoxGeometry(0.045, winH, 0.03), frameMat);
      mullV.position.set(win.cx, winBot + winH * 0.5, 0.015);
      wg.add(mullV);
      const mullH = new THREE.Mesh(new THREE.BoxGeometry(win.w, 0.045, 0.03), frameMat);
      mullH.position.set(win.cx, winBot + winH * 0.5, 0.015);
      wg.add(mullH);

      // Interactive Pleated 3D Window Curtains + Metallic Curtain Rod & Decorative Finials!
      const rodY = winTop + 0.14;
      const rodLen = win.w + 0.56;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, rodLen, 8), rodMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(win.cx, rodY, 0.11);
      wg.add(rod);
      for (const side of [-1, 1]) {
        const finial = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 7), rodMat);
        finial.position.set(win.cx + side * (rodLen * 0.5), rodY, 0.11);
        wg.add(finial);
      }

      const curtH = winH + 0.30;
      const curtY = rodY - curtH * 0.5 - 0.02;
      const halfSpan = win.w * 0.52;

      const cWrap = new THREE.Group();
      cWrap.position.set(roomX + wallOffX, roomY, roomZ + wallOffZ);
      cWrap.rotation.y = wallRy;

      const leftPivot = new THREE.Group();
      leftPivot.position.set(win.cx - halfSpan, curtY, 0.10);
      const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(halfSpan, curtH, 0.045), curtainMat);
      leftPanel.position.set(halfSpan * 0.5, 0, 0);
      leftPivot.add(leftPanel);
      leftPivot.scale.x = 0.22; // Starts gathered open cleanly at left side of window!
      cWrap.add(leftPivot);

      const rightPivot = new THREE.Group();
      rightPivot.position.set(win.cx + halfSpan, curtY, 0.10);
      const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(halfSpan, curtH, 0.045), curtainMat);
      rightPanel.position.set(-halfSpan * 0.5, 0, 0);
      rightPivot.add(rightPanel);
      rightPivot.scale.x = 0.22; // Starts gathered open cleanly at right side of window!
      cWrap.add(rightPivot);

      if (curtainParent) curtainParent.add(cWrap);
      else wg.add(cWrap);

      // Register world coordinates for [E] OPEN / SHUT CURTAINS interaction!
      const wx = roomX + wallOffX + win.cx * cosW + 0.20 * sinW;
      const wz = roomZ + wallOffZ - win.cx * sinW + 0.20 * cosW;
      nav.curtains.push({
        leftPivot,
        rightPivot,
        worldX: wx,
        worldY: roomY + winBot + winH * 0.45,
        worldZ: wz,
        isClosed: false,
        curScale: 0.22,
        targetScale: 0.22
      });
    }
    return wg;
  };

  // --- Helper: Self-Lit Architectural Room with Building-Matched Windows, Interactive Curtains & Stairwell Cutouts! ---
  const createRoom = (parent, x, y, z, w, h, d, wallMat, floorMat, cuts = null) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);

    const cutFloor = cuts ? cuts.floor || null : null;
    const cutCeiling = cuts ? cuts.ceiling || null : null;

    // 4 inward-facing windowed perimeter walls matched to this building's architectural style!
    const sideMat =
      wallMat === mats.wallOffice ? mats.partOffice
        : wallMat === mats.wallDarkLab ? mats.partDark
          : wallMat === mats.wallCafe ? mats.partCafe
            : mats.partWarm;
    const winFrameMat =
      wallMat === mats.wallBank ? mats.brass
        : wallMat === mats.wallCafe ? mats.darkWood
          : wallMat === mats.wallDarkLab ? mats.windowFrame
            : floorMat === mats.floorTile ? mats.steel
              : mats.windowFrame;
    const winCurtainMat =
      wallMat === mats.wallBank ? mats.curtainBurgundy
        : wallMat === mats.wallCafe ? mats.curtainCream
          : wallMat === mats.wallDarkLab ? mats.curtainTeal
            : mats.curtainSlate;

    const curtParent = parent && parent.userData ? parent.userData.curtainGroup : null;
    const northW = makeWindowWall(w, h, sideMat, winFrameMat, winCurtainMat, x, y, z, 0, -d * 0.5, 0, curtParent);
    northW.position.set(0, 0, -d * 0.5);
    g.add(northW);
    const southW = makeWindowWall(w, h, sideMat, winFrameMat, winCurtainMat, x, y, z, 0, d * 0.5, Math.PI, curtParent);
    southW.rotation.y = Math.PI;
    southW.position.set(0, 0, d * 0.5);
    g.add(southW);
    const westW = makeWindowWall(d, h, sideMat, winFrameMat, winCurtainMat, x, y, z, -w * 0.5, 0, Math.PI / 2, curtParent);
    westW.rotation.y = Math.PI / 2;
    westW.position.set(-w * 0.5, 0, 0);
    g.add(westW);
    const eastW = makeWindowWall(d, h, sideMat, winFrameMat, winCurtainMat, x, y, z, w * 0.5, 0, -Math.PI / 2, curtParent);
    eastW.rotation.y = -Math.PI / 2;
    eastW.position.set(w * 0.5, 0, 0);
    g.add(eastW);

    const floorMesh = new THREE.Mesh(
      cutFloor ? makeCutSlabGeo(w - 0.08, d - 0.08, cutFloor, false) : new THREE.PlaneGeometry(w - 0.08, d - 0.08),
      floorMat
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0.05;
    g.add(floorMesh);

    const ceilMesh = new THREE.Mesh(
      cutCeiling ? makeCutSlabGeo(w - 0.08, d - 0.08, cutCeiling, true) : new THREE.PlaneGeometry(w - 0.08, d - 0.08),
      mats.whiteDesk
    );
    ceilMesh.rotation.x = Math.PI / 2;
    ceilMesh.position.y = h;
    g.add(ceilMesh);

    if (cutFloor) {
      addStairwellGuardrail(g, cutFloor, cuts.railMat || mats.steel, !!cutCeiling);
    }

    const cols = Math.max(1, Math.floor(w / 10.5));
    const rows = Math.max(1, Math.floor(d / 10.5));
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const px = ((ix + 0.5) / cols - 0.5) * (w - 4.5);
        const pz = ((iz + 0.5) / rows - 0.5) * (d - 4.5);
        // Skip LED panel if it overlaps the ceiling stairwell cutout!
        if (cutCeiling && Math.abs(px - cutCeiling.x) < cutCeiling.w * 0.65 && Math.abs(pz - cutCeiling.z) < cutCeiling.d * 0.65) {
          continue;
        }
        const panel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.35), mats.ceilingLight);
        panel.position.set(px, h - 0.14, pz);
        g.add(panel);
      }
    }

    parent.add(g);

    // Register exact 3D room volume & stairwell cutout for First-Person walking, wall collisions & floor transitions!
    const holeSrc = cutFloor || cutCeiling || null;
    const roomRec = {
      id: nav.rooms.length,
      cluster: parent,
      x,
      y,
      z,
      w,
      h,
      d,
      minX: x - w * 0.5,
      maxX: x + w * 0.5,
      minZ: z - d * 0.5,
      maxZ: z + d * 0.5,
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
    // Register solid 3D colliders for upper-floor stairwell guardrail edges (NON-jumpable so you can't phase through railings; Front-Left omitted when an upper stair starts there!)
    if (cutFloor) {
      const hw = cutFloor.w * 0.5;
      const hd = cutFloor.d * 0.5;
      addSolidProp(g, cutFloor.x, 0.05, cutFloor.z - hd, cutFloor.w + 0.16, 1.15, 0.22, 0, false);
      addSolidProp(g, cutFloor.x - hw, 0.05, cutFloor.z, 0.22, 1.15, cutFloor.d + 0.16, 0, false);
      addSolidProp(g, cutFloor.x + hw, 0.05, cutFloor.z, 0.22, 1.15, cutFloor.d + 0.16, 0, false);
      if (!cutCeiling) {
        addSolidProp(g, cutFloor.x - hw * 0.5, 0.05, cutFloor.z + hd, hw + 0.12, 1.15, 0.22, 0, false);
      }
    }
    nav.rooms.push(roomRec);
    return g;
  };

  /**
   * Interior Partition Wall with an Open Framed Doorway & Half-Open Hinged Wood Door + Brass Knobs!
   */
  const addPartitionWithDoor = (room, x, z, span, roomH, ry = 0, wallMat = mats.partOffice, doorOffset = 0) => {
    const p = new THREE.Group();
    p.position.set(x, 0, z);
    p.rotation.y = ry;

    const doorW = 2.2;
    const doorH = 2.85;
    const wallT = 0.24;
    const leftLen = Math.max(0.4, span * 0.5 + doorOffset - doorW * 0.5);
    const rightLen = Math.max(0.4, span - leftLen - doorW);

    // Left & right solid wall panels flanking the open doorway
    const leftW = new THREE.Mesh(new THREE.BoxGeometry(leftLen, roomH, wallT), wallMat);
    leftW.position.set(-span * 0.5 + leftLen * 0.5, roomH * 0.5, 0);
    p.add(leftW);

    const rightW = new THREE.Mesh(new THREE.BoxGeometry(rightLen, roomH, wallT), wallMat);
    rightW.position.set(span * 0.5 - rightLen * 0.5, roomH * 0.5, 0);
    p.add(rightW);

    // Header wall above the doorway
    const headH = Math.max(0.3, roomH - doorH);
    const header = new THREE.Mesh(new THREE.BoxGeometry(doorW, headH, wallT), wallMat);
    header.position.set(doorOffset, doorH + headH * 0.5, 0);
    p.add(header);

    // Wooden doorway frame jambs & lintel
    for (const jx of [doorOffset - doorW * 0.5, doorOffset + doorW * 0.5]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.12, doorH, wallT + 0.08), mats.darkWood);
      jamb.position.set(jx, doorH * 0.5, 0);
      p.add(jamb);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.18, 0.14, wallT + 0.08), mats.darkWood);
    lintel.position.set(doorOffset, doorH, 0);
    p.add(lintel);

    // Interactive hinged wood interior door with gleaming brass doorknobs on both sides (starts closed -> press E to swing open!)
    const hinge = new THREE.Group();
    hinge.position.set(doorOffset - doorW * 0.5 + 0.06, 0.05, 0);
    hinge.rotation.y = 0;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.14, doorH - 0.10, 0.08), mats.woodDesk);
    leaf.position.set((doorW - 0.14) * 0.5, (doorH - 0.10) * 0.5, 0);
    hinge.add(leaf);
    for (const kz of [-0.08, 0.08]) {
      const knob = new THREE.Mesh(G.doorKnob, mats.brass);
      knob.position.set(doorW - 0.34, 1.22, kz);
      hinge.add(knob);
    }
    p.add(hinge);

    room.add(p);

    // Register interactive door & partition collider in world space!
    const cosR = Math.cos(ry);
    const sinR = Math.sin(ry);
    const doorWorldX = room.position.x + x + doorOffset * cosR;
    const doorWorldZ = room.position.z + z - doorOffset * sinR;
    const doorRec = {
      hinge,
      worldX: doorWorldX,
      worldY: room.position.y + 1.4,
      worldZ: doorWorldZ,
      isOpen: false,
      closedAngle: 0,
      openAngle: -1.48,
      currentAngle: 0,
      targetAngle: 0,
      labelOpen: 'OPEN DOOR',
      labelClose: 'CLOSE DOOR',
      isVault: false
    };
    nav.doors.push(doorRec);
    if (room.userData.roomRec) {
      room.userData.roomRec.partitions.push({
        worldX: room.position.x + x,
        worldZ: room.position.z + z,
        span,
        ry,
        doorOffset,
        doorW,
        doorRec
      });
    }
    return p;
  };

  /**
   * Architectural Multi-Flight Switchback (or Single-Flight) Staircase:
   * Solid overlapping treads, diagonal stringer beams, mid-landing, vertical balusters & sloped handrails (ZERO floating!).
   */
  const addStaircase = (parent, x, z, rise, ry = 0, stepMat = mats.woodDesk, railMat = mats.steel, flightW = 1.48) => {
    const st = new THREE.Group();
    st.position.set(x, 0, z);
    st.rotation.y = ry;

    const buildFlight = (fx, yStart, yEnd, zStart, zEnd, nSteps) => {
      const fRise = yEnd - yStart;
      const fRun = zEnd - zStart; // signed
      const absRun = Math.abs(fRun);
      const stepH = fRise / nSteps;
      const stepD = absRun / nSteps;
      const diagLen = Math.hypot(fRise, absRun);
      const slopeAng = Math.atan2(fRise, absRun);
      const dirZ = Math.sign(fRun) || -1;

      const stepGeo = new THREE.BoxGeometry(flightW, stepH + 0.08, stepD + 0.06);
      for (let i = 0; i < nSteps; i++) {
        const t = (i + 0.5) / nSteps;
        const sy = yStart + (i + 0.5) * stepH;
        const sz = zStart + t * fRun;
        const step = new THREE.Mesh(stepGeo, stepMat);
        step.position.set(fx, sy, sz);
        st.add(step);
      }

      // Twin diagonal side stringers + continuous sloped top & mid handrails + 6 vertical balusters per side!
      const railH = 0.94;
      const stringerGeo = new THREE.BoxGeometry(0.10, 0.22, Math.max(0.5, diagLen - 0.14));
      const handrailGeo = new THREE.CylinderGeometry(0.032, 0.032, diagLen + 0.06, 8);
      handrailGeo.rotateX(Math.PI / 2);
      const midRailGeo = new THREE.CylinderGeometry(0.020, 0.020, diagLen + 0.02, 6);
      midRailGeo.rotateX(Math.PI / 2);
      const balusterGeo = new THREE.CylinderGeometry(0.022, 0.022, railH + 0.04, 6);

      const midY = (yStart + yEnd) * 0.5;
      const midZ = (zStart + zEnd) * 0.5;
      const pitchX = dirZ < 0 ? slopeAng : -slopeAng;

      for (const side of [-1, 1]) {
        const sx = fx + side * (flightW * 0.5 + 0.02);
        const stringer = new THREE.Mesh(stringerGeo, mats.darkMetal);
        stringer.position.set(sx, midY - 0.03, midZ);
        stringer.rotation.x = pitchX;
        st.add(stringer);

        const handrail = new THREE.Mesh(handrailGeo, railMat);
        handrail.position.set(sx, midY + railH, midZ);
        handrail.rotation.x = pitchX;
        st.add(handrail);

        const midRail = new THREE.Mesh(midRailGeo, railMat);
        midRail.position.set(sx, midY + railH * 0.52, midZ);
        midRail.rotation.x = pitchX;
        st.add(midRail);

        for (let b = 0; b <= 5; b++) {
          const bt = b / 5;
          const by = yStart + bt * fRise + railH * 0.5;
          const bz = zStart + bt * fRun;
          const post = new THREE.Mesh(balusterGeo, railMat);
          post.position.set(sx, by, bz);
          st.add(post);
        }
      }
    };

    if (rise <= 5.0) {
      // Single crisp flight (e.g. Parking Garage 3.6m decks)
      buildFlight(0, 0.05, rise, 2.4, -2.4, 9);
    } else {
      // Two-flight architectural switchback staircase with complete wrap-around mid-landing railings!
      const midY = 0.05 + (rise - 0.05) * 0.5;
      const halfRun = 2.45;
      const offsetX = flightW * 0.54;
      const outerX = offsetX + flightW * 0.5 + 0.02;
      const innerX = Math.max(0.02, offsetX - flightW * 0.5 - 0.02);

      // Flight 1: Lower floor (+halfRun) up to Mid-Landing (-halfRun)
      buildFlight(-offsetX, 0.05, midY, halfRun, -halfRun, 9);

      // Solid Mid-Landing Platform flush with outer stringers + continuous Left, Back & Right handrails + inner return bar!
      const landW = outerX * 2 + 0.08;
      const landD = 1.55;
      const backZ = -halfRun - landD + 0.06;
      const landing = new THREE.Mesh(new THREE.BoxGeometry(landW, 0.22, landD), stepMat);
      landing.position.set(0, midY - 0.08, -halfRun - landD * 0.5);
      st.add(landing);

      const railH = 0.94;
      const landPostGeo = new THREE.CylinderGeometry(0.026, 0.026, railH + 0.04, 6);
      const addLandRail = (x1, z1, x2, z2, nPosts) => {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const len = Math.hypot(dx, dz);
        const ang = Math.atan2(dx, dz);
        const cx = (x1 + x2) * 0.5;
        const cz = (z1 + z2) * 0.5;

        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len + 0.06, 8), railMat);
        top.rotation.x = Math.PI / 2;
        top.rotation.z = -ang;
        top.position.set(cx, midY + railH, cz);
        st.add(top);

        const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, len + 0.04, 6), railMat);
        mid.rotation.x = Math.PI / 2;
        mid.rotation.z = -ang;
        mid.position.set(cx, midY + railH * 0.52, cz);
        st.add(mid);

        for (let i = 0; i <= nPosts; i++) {
          const t = i / nPosts;
          const post = new THREE.Mesh(landPostGeo, railMat);
          post.position.set(x1 + dx * t, midY + railH * 0.5, z1 + dz * t);
          st.add(post);
        }
      };

      // Left (-X) side landing rail, Back (-Z) landing rail, Right (+X) side landing rail & Inner center return bar!
      addLandRail(-outerX, -halfRun, -outerX, backZ, 2);
      addLandRail(-outerX, backZ, outerX, backZ, 3);
      addLandRail(outerX, backZ, outerX, -halfRun, 2);
      if (innerX > 0.025) {
        addLandRail(-innerX, -halfRun, innerX, -halfRun, 1);
      }

      // Flight 2: Mid-Landing (-halfRun) turning 180° up to Upper Floor (+halfRun)
      buildFlight(offsetX, midY, rise, -halfRun, halfRun, 9);
    }

    parent.add(st);

    // Register solid 3D railing colliders along the staircase sides, mid-landing back & center divider so you NEVER phase through stair railings!
    const cosR = Math.cos(ry);
    const sinR = Math.sin(ry);
    const addLocalRailBox = (lx, lz, w, d, minYOff, maxYOff) => {
      const rx = lx * cosR + lz * sinR;
      const rz = -lx * sinR + lz * cosR;
      const bw = Math.abs(w * cosR) + Math.abs(d * sinR);
      const bd = Math.abs(w * sinR) + Math.abs(d * cosR);
      if (parent.userData && parent.userData.roomRec) {
        addSolidProp(parent, x + rx, minYOff, z + rz, bw, maxYOff - minYOff, bd, 0, false);
      } else {
        const wx = parent.position.x + x + rx;
        const wz = parent.position.z + z + rz;
        nav.garageProps.push({
          minX: wx - bw * 0.5,
          maxX: wx + bw * 0.5,
          minY: parent.position.y + minYOff,
          maxY: parent.position.y + maxYOff,
          minZ: wz - bd * 0.5,
          maxZ: wz + bd * 0.5,
          jumpable: false
        });
      }
    };

    if (rise <= 5.0) {
      const sx = flightW * 0.5 + 0.06;
      addLocalRailBox(-sx, 0, 0.14, 4.7, 0.05, rise + 1.05);
      addLocalRailBox(sx, 0, 0.14, 4.7, 0.05, rise + 1.05);
    } else {
      const halfRun = 2.45;
      const offsetX = flightW * 0.54;
      const outerX = offsetX + flightW * 0.5 + 0.06;
      const landD = 1.55;
      const midY = 0.05 + (rise - 0.05) * 0.5;
      // Left & Right full-height outer stair rails
      addLocalRailBox(-outerX, -landD * 0.5, 0.16, halfRun * 2 + landD, 0.05, rise + 1.05);
      addLocalRailBox(outerX, -landD * 0.5, 0.16, halfRun * 2 + landD, 0.05, rise + 1.05);
      // Back mid-landing safety rail
      addLocalRailBox(0, -halfRun - landD + 0.06, outerX * 2 + 0.12, 0.18, midY - 0.05, midY + 1.10);
      // Center divider handrail strictly between Flight 1 and Flight 2 (leaves mid-landing turnaround completely open!)
      addLocalRailBox(0, 0.12, 0.14, halfRun * 1.85, 0.05, rise + 0.95);
    }

    // Register exact 3D stair geometry so both the First-Person player & pursuing cops smoothly climb EVERY flight!
    nav.stairs.push({
      cx: parent.position.x + x,
      cz: parent.position.z + z,
      baseY: parent.position.y + 0.05,
      rise,
      flightW,
      ry,
      type: rise <= 5.0 ? 'single' : 'switchback',
      offsetX: flightW * 0.54,
      halfRun: rise <= 5.0 ? 2.4 : 2.45,
      landD: 1.55
    });
    return st;
  };

  /**
   * Completely Round Lush Potted Botanical Plant (smooth Lathe ceramic vase + round leafy sphere + 360° curving leaves!)
   */
  const addPottedPlant = (parent, x, z, sc = 1.0) => {
    const g = new THREE.Group();
    g.position.set(x, 0.05, z);

    const pot = new THREE.Mesh(roundPotGeo, mats.porcelain);
    g.add(pot);
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.32, 14), mats.chairLeather);
    soil.rotation.x = -Math.PI / 2;
    soil.position.y = 0.58;
    g.add(soil);

    // Solid woody trunk rising cleanly into the completely round lush foliage ball
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.065, 0.65, 8), mats.darkWood);
    stem.position.y = 0.85;
    g.add(stem);

    const crownMain = new THREE.Mesh(G.roundPlantSphere, mats.roundFoliage);
    crownMain.position.y = 1.32;
    g.add(crownMain);

    const crownTop = new THREE.Mesh(G.roundPlantSphere, mats.roundFoliage);
    crownTop.scale.setScalar(0.68);
    crownTop.position.set(0, 1.66, 0);
    g.add(crownTop);

    // 8 symmetrical curving botanical leaves radiating 360° around the base of the round canopy
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const leaf = new THREE.Mesh(botLeafGeo, mats.leafBlade);
      leaf.position.set(Math.sin(a) * 0.24, 1.08, Math.cos(a) * 0.24);
      leaf.rotation.y = a;
      leaf.rotation.x = 0.72;
      g.add(leaf);
    }

    g.scale.setScalar(sc);
    parent.add(g);
    addSolidProp(parent, x, 0.05, z, 0.85 * sc, 1.75 * sc, 0.85 * sc, 0, false);
  };

  const addCoffeeMug = (parent, x, y, z, ry = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    const saucer = new THREE.Mesh(G.mugSaucer, mats.porcelain);
    saucer.position.y = 0.012;
    g.add(saucer);
    const cup = new THREE.Mesh(G.mugCup, mats.porcelain);
    cup.position.y = 0.115;
    g.add(cup);
    const handle = new THREE.Mesh(G.mugHandle, mats.porcelain);
    handle.rotation.z = -Math.PI / 2;
    handle.position.set(0.09, 0.12, 0);
    g.add(handle);
    const foam = new THREE.Mesh(G.mugFoam, mats.latteArt);
    foam.rotation.x = -Math.PI / 2;
    foam.position.y = 0.212;
    g.add(foam);
    parent.add(g);
  };

  const addEdisonPendant = (parent, x, ceilingY, z, drop = 2.6) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, drop, 6), mats.darkMetal);
    cord.position.set(x, ceilingY - drop * 0.5, z);
    parent.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.24, 14, 1, true), mats.brass);
    shade.position.set(x, ceilingY - drop, z);
    parent.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), mats.ceilingLight);
    bulb.position.set(x, ceilingY - drop - 0.11, z);
    parent.add(bulb);
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: warmGlowTex, transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    halo.scale.set(1.5, 1.5, 1);
    halo.position.set(x, ceilingY - drop - 0.11, z);
    parent.add(halo);
  };

  /**
   * 100% Grounded Curved Bentwood Bistro Chair (4 legs planted on floor y=0.05, zero floating!)
   */
  const addCurvedCafeChair = (parent, x, z, ry = 0) => {
    const ch = new THREE.Group();
    ch.position.set(x, 0, z);
    ch.rotation.y = ry;

    for (const [lx, lz] of [[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]]) {
      const leg = new THREE.Mesh(G.cafeLeg, mats.darkWood);
      leg.position.set(lx, 0.28, lz);
      leg.rotation.z = lx > 0 ? 0.07 : -0.07;
      leg.rotation.x = lz > 0 ? -0.07 : 0.07;
      ch.add(leg);
    }
    const stretcher = new THREE.Mesh(G.cafeStretcher, mats.brass);
    stretcher.rotation.x = Math.PI / 2;
    stretcher.position.y = 0.20;
    ch.add(stretcher);

    const seat = new THREE.Mesh(G.cafeSeat, mats.chairLeather);
    seat.position.y = 0.50;
    ch.add(seat);
    const seatRim = new THREE.Mesh(G.cafeSeatRim, mats.chairLeather);
    seatRim.rotation.x = Math.PI / 2;
    seatRim.position.y = 0.50;
    ch.add(seatRim);

    const backShell = new THREE.Mesh(G.cafeBack, mats.bentwood);
    backShell.position.y = 0.78;
    ch.add(backShell);
    const backLip = new THREE.Mesh(G.cafeBackLip, mats.darkWood);
    backLip.rotation.x = Math.PI / 2;
    backLip.rotation.z = Math.PI * 0.08;
    backLip.position.y = 0.95;
    ch.add(backLip);
    for (const a of [-0.95, 0, 0.95]) {
      const sp = new THREE.Mesh(G.cafeSpindle, mats.darkWood);
      sp.position.set(Math.sin(a) * 0.29, 0.62, Math.cos(a) * 0.29);
      ch.add(sp);
    }

    parent.add(ch);
    addSolidProp(parent, x, 0.05, z, 0.68, 0.96, 0.68, ry, true);
    registerSeat(parent, x, 0.07, z, ry, 'sit');
    return ch;
  };

  /**
   * 100% Connected Curved Ergonomic 5-Spoke Rolling Office Chair (ZERO floating armrests, backrest, or headrest!)
   */
  const addCurvedOfficeChair = (parent, x, z, ry = 0, fabricMat = mats.chairBlue) => {
    const ch = new THREE.Group();
    ch.position.set(x, 0, z);
    ch.rotation.y = ry;

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.42, 8), mats.steel);
    stem.position.y = 0.30;
    ch.add(stem);
    for (let s = 0; s < 5; s++) {
      const a = (s / 5) * Math.PI * 2;
      const spoke = new THREE.Mesh(G.casterSpoke, mats.darkMetal);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = a;
      spoke.position.set(Math.cos(a) * 0.17, 0.11, Math.sin(a) * 0.17);
      ch.add(spoke);
      const wheel = new THREE.Mesh(G.casterWheel, mats.darkMetal);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(Math.cos(a) * 0.33, 0.086, Math.sin(a) * 0.33);
      ch.add(wheel);
    }

    // Solid steel spine connecting seat underside solidly into the S-curve backrest
    ch.add(new THREE.Mesh(G.officeSpine, mats.darkMetal));

    const seat = new THREE.Mesh(G.officeSeat, fabricMat);
    seat.scale.set(1.06, 1, 0.96);
    seat.position.y = 0.53;
    ch.add(seat);
    const waterfall = new THREE.Mesh(G.officeWaterfall, fabricMat);
    waterfall.rotation.z = Math.PI / 2;
    waterfall.position.set(0, 0.52, -0.27);
    ch.add(waterfall);

    const back = new THREE.Mesh(lumbarGeo, fabricMat);
    back.position.set(0, 0.52, 0.27);
    ch.add(back);

    // Solid steel headrest post joining backrest top directly into the curved headrest!
    const neckPost = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.16, 6), mats.darkMetal);
    neckPost.position.set(0, 1.25, 0.27);
    ch.add(neckPost);
    const headrest = new THREE.Mesh(G.officeHeadrest, fabricMat);
    headrest.rotation.z = Math.PI / 2;
    headrest.position.set(0, 1.33, 0.27);
    ch.add(headrest);

    // Curved armrests anchored directly into the seat underside (ZERO floating gap!)
    const armL = new THREE.Mesh(G.officeArmL, mats.darkMetal);
    armL.position.x = -0.32;
    ch.add(armL);
    const armR = new THREE.Mesh(G.officeArmR, mats.darkMetal);
    armR.position.x = 0.32;
    ch.add(armR);

    parent.add(ch);
    addSolidProp(parent, x, 0.05, z, 0.68, 0.96, 0.68, ry, true);
    registerSeat(parent, x, 0.09, z, ry, 'sit');
    return ch;
  };

  /**
   * 100% Solid Curved Plush Velvet Sofa (grounded brass feet, continuous curved back, rolled arms & tucked pillows!)
   */
  const addCurvedSofa = (parent, x, z, ry = 0, fabricMat = mats.velvetRed) => {
    const sf = new THREE.Group();
    sf.position.set(x, 0, z);
    sf.rotation.y = ry;

    for (const [fx, fz] of [[-1.78, -0.60], [1.78, -0.60], [-1.78, 0.60], [1.78, 0.60]]) {
      const foot = new THREE.Mesh(G.sofaFoot, mats.brass);
      foot.position.set(fx, 0.14, fz);
      sf.add(foot);
    }

    // Solid sofa base deck & continuous full-width backrest shell + curved top rail (ZERO gaps!)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.26, 1.48), fabricMat);
    deck.position.set(0, 0.28, 0);
    sf.add(deck);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.06, 0.84, 0.30), fabricMat);
    backWall.position.set(0, 0.62, 0.60);
    sf.add(backWall);

    const backTopRail = new THREE.Mesh(G.sofaBackRail, fabricMat);
    backTopRail.rotation.z = Math.PI / 2;
    backTopRail.position.set(0, 1.04, 0.60);
    sf.add(backTopRail);

    // 3 plump curved rounded seat cushions snugly spanning between the tucked-in armrests
    for (const cx of [-1.18, 0, 1.18]) {
      const cushion = new THREE.Mesh(G.sofaSeatCush, fabricMat);
      cushion.rotation.z = Math.PI / 2;
      cushion.scale.set(0.74, 0.94, 2.20);
      cushion.position.set(cx, 0.46, -0.06);
      sf.add(cushion);
    }

    // Snug rolled armrests shifted slightly forward so they align flush with both backrest and cushion fronts
    for (const ax of [-1.88, 1.88]) {
      const armBase = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.60, 1.54), fabricMat);
      armBase.position.set(ax, 0.46, -0.10);
      sf.add(armBase);
      const roll = new THREE.Mesh(G.sofaArmRoll, fabricMat);
      roll.rotation.x = Math.PI / 2;
      roll.position.set(ax, 0.76, -0.10);
      sf.add(roll);

      const pillow = new THREE.Mesh(G.pillow, mats.duvetCream);
      pillow.scale.set(0.55, 0.86, 0.82);
      pillow.position.set(ax * 0.78, 0.72, 0.30);
      pillow.rotation.z = ax > 0 ? 0.32 : -0.32;
      sf.add(pillow);
    }

    parent.add(sf);
    addSolidProp(parent, x, 0.05, z, 4.10, 1.12, 1.62, ry, true);
    const cosR = Math.cos(ry);
    const sinR = Math.sin(ry);
    for (const cx of [-1.12, 0.0, 1.12]) {
      const szLocal = 0.04;
      const sx = x + cx * cosR + szLocal * sinR;
      const sz = z - cx * sinR + szLocal * cosR;
      registerSeat(parent, sx, 0.12, sz, ry, 'couch');
    }
    return sf;
  };

  /**
   * 100% Solid Curved Hospital ER Bed OR Luxury Apartment Queen Bed (ZERO floating headboards, blankets, or rails!)
   */
  const addCurvedBed = (parent, x, z, ry = 0, isHospital = true) => {
    const b = new THREE.Group();
    b.position.set(x, 0, z);
    b.rotation.y = ry;

    const w = isHospital ? 1.62 : 2.24;
    const d = isHospital ? 3.04 : 2.86;
    const frameMat = isHospital ? mats.steel : mats.darkWood;
    const headMat = isHospital ? mats.whiteDesk : mats.velvetTeal;
    const blanketMat = isHospital ? mats.blanketBlue : mats.duvetCream;

    // 4 grounded legs from floor y=0.05 solidly up into bed frame y=0.58
    for (const [lx, lz] of [[-w * 0.44, -d * 0.44], [w * 0.44, -d * 0.44], [-w * 0.44, d * 0.44], [w * 0.44, d * 0.44]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.54, 8), frameMat);
      leg.position.set(lx, 0.32, lz);
      b.add(leg);
    }

    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), frameMat);
    base.position.y = 0.56;
    b.add(base);

    // True XY-plane curved arched headboard firmly anchored into bed base (ZERO sideways fins!)
    const hb = new THREE.Mesh(isHospital ? G.hospHB : G.aptHB, headMat);
    hb.position.set(0, 0.50, -d * 0.5);
    b.add(hb);

    if (isHospital) {
      const fb = new THREE.Mesh(G.hospFB, headMat);
      fb.position.set(0, 0.50, d * 0.5);
      b.add(fb);
      for (const rx of [-w * 0.49, w * 0.49]) {
        const rail = new THREE.Mesh(G.bedRail, mats.steel);
        rail.position.x = rx;
        b.add(rail);
      }
    }

    // Rounded beveled mattress firmly seated on base (y = 0.64..0.92)
    const matt = new THREE.Mesh(isHospital ? G.hospMatt : G.aptMatt, mats.sheetWhite);
    matt.position.set(0, isHospital ? 0.89 : 0.94, 0);
    b.add(matt);

    // Matching rounded beveled blanket hugging cleanly over the lower 62% of the mattress!
    const blanket = new THREE.Mesh(isHospital ? G.hospBlanket : G.aptBlanket, blanketMat);
    blanket.position.set(0, isHospital ? 0.92 : 0.97, d * 0.19);
    b.add(blanket);

    // Plush curved puffed pillows resting firmly on the mattress top (zero gap!)
    const pillowXs = isHospital ? [0] : [-0.52, 0.52];
    for (const px of pillowXs) {
      const pillow = new THREE.Mesh(G.pillow, mats.sheetWhite);
      pillow.scale.set(isHospital ? 1.48 : 1.18, 0.36, 0.84);
      pillow.position.set(px, isHospital ? 0.97 : 1.03, -d * 0.32);
      pillow.rotation.x = 0.14;
      b.add(pillow);
    }

    parent.add(b);
    addSolidProp(parent, x, 0.05, z, w + 0.12, 1.04, d + 0.12, ry, true);
    return b;
  };

  const addWorkDesk = (parent, x, z, ry = 0, screenMat = mats.screenCode, deskMat = mats.woodDesk) => {
    const d = new THREE.Group();
    d.position.set(x, 0, z);
    d.rotation.y = ry;

    const top = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.09, 1.22), deskMat);
    top.position.y = 0.86;
    d.add(top);
    const drawers = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.80, 1.06), deskMat);
    drawers.position.set(-0.92, 0.45, 0);
    d.add(drawers);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.82, 1.04), mats.darkMetal);
    legR.position.set(1.16, 0.46, 0);
    d.add(legR);

    for (const mx of [-0.48, 0.48]) {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.07), mats.steel);
      stand.position.set(mx, 1.03, -0.28);
      d.add(stand);
      const mon = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.50, 0.04), mats.darkMetal);
      mon.position.set(mx, 1.30, -0.26);
      mon.rotation.y = mx < 0 ? 0.14 : -0.14;
      d.add(mon);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.44), screenMat);
      scr.position.set(0, 0, 0.024);
      mon.add(scr);
    }
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.028, 0.18), mats.whiteDesk);
    kb.position.set(-0.04, 0.92, 0.18);
    d.add(kb);
    addCoffeeMug(d, 0.95, 0.905, 0.18, 0.6);
    parent.add(d);
    addCurvedOfficeChair(d, 0, 0.94, 0, mats.chairBlue);
    addSolidProp(parent, x, 0.05, z, 2.58, 1.05, 1.56, ry, true);
    return d;
  };

  const addGoldBarStack = (parent, x, y, z, tiers = 4) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    for (let t = 0; t < tiers; t++) {
      const count = tiers - t;
      for (let i = 0; i < count; i++) {
        const bar = new THREE.Mesh(goldIngotGeo, mats.gold);
        bar.position.set((i - (count - 1) * 0.5) * 0.52, t * 0.205, 0);
        g.add(bar);
      }
    }
    parent.add(g);
    nav.loot.push({
      mesh: g,
      worldX: parent.position.x + x,
      worldY: parent.position.y + y + 0.4,
      worldZ: parent.position.z + z,
      kind: 'gold',
      label: 'STEAL GOLD BARS (+50 🪙)',
      coins: 50,
      score: 1000,
      wantedBoost: 1,
      stolen: false
    });
    return g;
  };

  const addCashStack = (parent, x, y, z, rows = 4, cols = 3, layers = 4) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    for (let l = 0; l < layers; l++) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bill = new THREE.Mesh(G.cashBill, mats.cash);
          bill.position.set((c - (cols - 1) * 0.5) * 0.45, l * 0.138 + 0.065, (r - (rows - 1) * 0.5) * 0.25);
          g.add(bill);
        }
      }
    }
    parent.add(g);
    nav.loot.push({
      mesh: g,
      worldX: parent.position.x + x,
      worldY: parent.position.y + y + 0.35,
      worldZ: parent.position.z + z,
      kind: 'cash',
      label: 'STEAL $100 CASH (+30 🪙)',
      coins: 30,
      score: 600,
      wantedBoost: 1,
      stolen: false
    });
    return g;
  };

  // =========================================================================
  // 1. FIRST NATIONAL BANK (-96, -100): MARBLE HALL + VAULT + UPPER OFFICE FLOOR!
  // =========================================================================
  {
    const grp = createCluster(-96, -100);
    const bankHole = stairHole(-14.6, -5.8, 1.45);
    // Ground Banking Hall + Vault (open ceiling stairwell cutout directly over the marble staircase!)
    const room = createRoom(grp, -96, 1.85, -100, 34.4, 8.2, 24.4, mats.wallBank, mats.floorMarble, { ceiling: bankHole });

    for (const px of [-14.5, -5.0, 4.5, 14.5]) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.58, 8.0, 12), mats.marbleTrim);
      pil.position.set(px, 4.0, 11.4);
      room.add(pil);
    }

    const counter = new THREE.Mesh(new THREE.BoxGeometry(19.5, 1.35, 1.45), mats.darkWood);
    counter.position.set(-5.5, 0.68, 4.5);
    room.add(counter);
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(19.9, 0.15, 1.75), mats.marbleTrim);
    counterTop.position.set(-5.5, 1.40, 4.5);
    room.add(counterTop);
    const tellerGlass = new THREE.Mesh(new THREE.BoxGeometry(19.2, 1.65, 0.07), mats.glass);
    tellerGlass.position.set(-5.5, 2.26, 4.82);
    room.add(tellerGlass);
    for (let i = 0; i < 4; i++) {
      addWorkDesk(room, -12.5 + i * 4.6, 2.1, 0, mats.screenStocks, mats.darkWood);
    }

    for (const sx of [-11, -7, -3, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.15, 1.08, 8), mats.brass);
      post.position.set(sx, 0.54, 8.2);
      room.add(post);
    }
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 12.2, 8), mats.velvetRed);
    rope.rotation.z = Math.PI / 2;
    rope.position.set(-5, 0.92, 8.2);
    room.add(rope);
    addPottedPlant(room, -15.0, 9.5, 1.2);
    addPottedPlant(room, 2.8, 9.5, 1.2);

    // Grand Marble & Brass Switchback Staircase rising cleanly through the ceiling cutout into Floor 2!
    addStaircase(room, -14.6, -5.8, 8.55, 0, mats.marbleTrim, mats.brass, 1.45);

    // Armored Vault with Safety-Deposit Boxes, 8-Bolt Vault Door, Gold Ingots & $100 Cash!
    const vBack = new THREE.Mesh(new THREE.BoxGeometry(11.6, 6.4, 0.8), mats.depositWall);
    vBack.position.set(10.2, 3.2, -11.4);
    vBack.userData.noAutoProp = true;
    room.add(vBack);
    const vLeft = new THREE.Mesh(new THREE.BoxGeometry(0.8, 6.4, 11.2), mats.depositWall);
    vLeft.position.set(4.6, 3.2, -6.0);
    vLeft.userData.noAutoProp = true;
    room.add(vLeft);
    const vRight = new THREE.Mesh(new THREE.BoxGeometry(0.8, 6.4, 11.2), mats.depositWall);
    vRight.position.set(15.8, 3.2, -6.0);
    vRight.userData.noAutoProp = true;
    room.add(vRight);
    const vCeil = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.65, 11.6), mats.vaultSteel);
    vCeil.position.set(10.2, 6.5, -6.0);
    vCeil.userData.noAutoProp = true;
    room.add(vCeil);
    const vFloor = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 11.0), mats.floorSteel);
    vFloor.rotation.x = -Math.PI / 2;
    vFloor.position.set(10.2, 0.10, -6.0);
    vFloor.userData.noAutoProp = true;
    room.add(vFloor);

    // Armored Vault Front Steel Wall with Circular Vault Doorway Cutout, Machined Frame Bezel & Heavy Hinge!
    const vfShape = new THREE.Shape();
    vfShape.moveTo(-6.0, 0.05);
    vfShape.lineTo(6.0, 0.05);
    vfShape.lineTo(6.0, 6.50);
    vfShape.lineTo(-6.0, 6.50);
    vfShape.closePath();
    const vfHole = new THREE.Path();
    vfHole.absarc(0, 3.05, 2.66, 0, Math.PI * 2, true);
    vfShape.holes.push(vfHole);
    const vFrontGeo = new THREE.ExtrudeGeometry(vfShape, {
      depth: 0.80,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 28
    });
    vFrontGeo.translate(0, 0, -0.40);
    const vFront = new THREE.Mesh(vFrontGeo, mats.vaultSteel);
    vFront.position.set(10.2, 0, -0.45);
    vFront.userData.noAutoProp = true;
    room.add(vFront);

    // Gleaming machined steel circular vault doorframe bezel & heavy left-side hinge pillar
    const frameBezel = new THREE.Mesh(new THREE.TorusGeometry(2.70, 0.20, 10, 28), mats.steel);
    frameBezel.position.set(10.2, 3.05, -0.02);
    frameBezel.userData.noAutoProp = true;
    room.add(frameBezel);
    const hingePost = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.2, 10), mats.steel);
    hingePost.position.set(7.48, 3.05, 0.06);
    hingePost.userData.noAutoProp = true;
    room.add(hingePost);
    for (const hy of [1.85, 4.25]) {
      const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.34, 0.36), mats.vaultSteel);
      knuckle.position.set(7.42, hy, -0.02);
      knuckle.userData.noAutoProp = true;
      room.add(knuckle);
    }

    const doorPivot = new THREE.Group();
    doorPivot.position.set(7.48, 3.05, 0.06);
    doorPivot.rotation.y = -0.22; // Cracked slightly open -> walk up & press E to swing the giant vault door WIDE OPEN!
    const vaultDoorRec = {
      hinge: doorPivot,
      worldX: room.position.x + 10.2,
      worldY: room.position.y + 2.2,
      worldZ: room.position.z - 0.1,
      isOpen: false,
      closedAngle: -0.22,
      openAngle: -1.42,
      currentAngle: -0.22,
      targetAngle: -0.22,
      labelOpen: 'OPEN BANK VAULT DOOR',
      labelClose: 'CLOSE BANK VAULT DOOR',
      isVault: true
    };
    nav.doors.push(vaultDoorRec);
    // Register armored vault front wall & left wall as solid interior colliders with the circular doorway linked to vaultDoorRec!
    room.userData.roomRec.partitions.push({
      worldX: room.position.x + 10.2,
      worldZ: room.position.z - 0.45,
      span: 12.0,
      ry: 0,
      doorOffset: 0,
      doorW: 4.4,
      doorRec: vaultDoorRec
    });
    room.userData.roomRec.partitions.push({
      worldX: room.position.x + 4.6,
      worldZ: room.position.z - 6.0,
      span: 11.2,
      ry: Math.PI / 2,
      doorOffset: 99,
      doorW: 0,
      doorRec: { isOpen: false }
    });
    const doorDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.62, 2.62, 0.72, 24), mats.steel);
    doorDisc.rotation.x = Math.PI / 2;
    doorDisc.position.set(2.62, 0, 0);
    doorPivot.add(doorDisc);
    const doorRim = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.20, 10, 24), mats.vaultSteel);
    doorRim.position.set(2.62, 0, 0.36);
    doorPivot.add(doorRim);
    for (let b = 0; b < 8; b++) {
      const ba = (b / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 8), mats.steel);
      bolt.rotation.z = ba - Math.PI / 2;
      bolt.position.set(2.62 + Math.cos(ba) * 2.72, Math.sin(ba) * 2.72, 0);
      doorPivot.add(bolt);
    }
    const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.08, 8, 18), mats.brass);
    wheelRing.position.set(2.62, 0, 0.46);
    doorPivot.add(wheelRing);
    for (let s = 0; s < 4; s++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.56, 6), mats.brass);
      spoke.rotation.z = (s / 4) * Math.PI;
      spoke.position.set(2.62, 0, 0.46);
      doorPivot.add(spoke);
    }
    room.add(doorPivot);

    const table1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.0, 2.2), mats.vaultSteel);
    table1.position.set(8.2, 0.55, -7.8);
    room.add(table1);
    addGoldBarStack(room, 7.2, 1.06, -7.8, 5);
    addGoldBarStack(room, 9.2, 1.06, -7.8, 4);
    const palletG = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 2.2), mats.woodDesk);
    palletG.position.set(9.8, 0.19, -4.4);
    room.add(palletG);
    addGoldBarStack(room, 9.8, 0.28, -4.4, 5);

    const table2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.0, 2.2), mats.vaultSteel);
    table2.position.set(13.2, 0.55, -7.8);
    room.add(table2);
    addCashStack(room, 12.3, 1.06, -7.8, 4, 3, 5);
    addCashStack(room, 14.1, 1.06, -7.8, 4, 3, 4);
    const palletC = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 2.0), mats.woodDesk);
    palletC.position.set(13.4, 0.19, -4.2);
    room.add(palletC);
    addCashStack(room, 13.4, 0.28, -4.2, 4, 4, 5);

    // Floor 2 inside First National Bank (open floor stairwell cutout + brass safety guardrail!)
    const bankF2 = createRoom(grp, -96, 10.4, -100, 34.4, 7.2, 24.4, mats.wallBank, mats.floorOak, { floor: bankHole, railMat: mats.brass });
    addPartitionWithDoor(bankF2, 0, 0, 24.4, 7.2, Math.PI / 2, mats.partWarm, 2.0);
    addWorkDesk(bankF2, -8.5, -4.0, 0, mats.screenStocks, mats.darkWood);
    addWorkDesk(bankF2, -8.5, 4.0, Math.PI, mats.screenStocks, mats.darkWood);
    addCurvedSofa(bankF2, 9.0, 4.5, 0, mats.velvetRed);
    addWorkDesk(bankF2, 9.0, -5.5, 0, mats.screenStocks, mats.darkWood);
    addPottedPlant(bankF2, 14.5, -9.2, 1.2);
  }

  // =========================================================================
  // 2. 24H COFFEE / METRO BISTRO (84, 24): GROUNDED CURVED CHAIRS & LOFT!
  // =========================================================================
  {
    const grp = createCluster(84, 24);
    const room = createRoom(grp, 84, 0.12, 24, 18.8, 8.6, 18.8, mats.wallCafe, mats.floorOak);

    const bar = new THREE.Mesh(new THREE.BoxGeometry(13.2, 1.25, 1.68), mats.darkWood);
    bar.position.set(0, 0.64, -5.8);
    room.add(bar);
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.14, 1.92), mats.marbleTrim);
    barTop.position.set(0, 1.32, -5.8);
    room.add(barTop);
    const footRail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 13.0, 8), mats.brass);
    footRail.rotation.z = Math.PI / 2;
    footRail.position.set(0, 0.22, -4.85);
    room.add(footRail);

    const espresso = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.94, 0.88), mats.steel);
    espresso.position.set(-2.8, 1.86, -5.92);
    room.add(espresso);
    const grinder = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.72, 10), mats.darkMetal);
    grinder.position.set(-4.5, 1.74, -5.9);
    room.add(grinder);
    for (const gx of [-3.4, -2.8, -2.2]) {
      addCoffeeMug(room, gx, 1.40, -5.42, 0.3);
      const pf = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.34, 6), mats.darkMetal);
      pf.rotation.x = Math.PI / 2;
      pf.position.set(gx, 1.78, -5.36);
      room.add(pf);
    }

    const caseGlass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.15, 1.32), mats.glass);
    caseGlass.position.set(2.5, 1.96, -5.75);
    room.add(caseGlass);
    const donutCols = [0xff88b8, 0xd48a42, 0x5c3018, 0xffe266, 0x8be28b];
    const donutGeo = new THREE.TorusGeometry(0.145, 0.062, 8, 14);
    for (let i = 0; i < 10; i++) {
      const donut = new THREE.Mesh(donutGeo, new THREE.MeshStandardMaterial({ color: donutCols[i % donutCols.length], roughness: 0.3 }));
      donut.rotation.x = Math.PI / 2;
      donut.position.set(1.0 + (i % 5) * 0.72, 1.54 + Math.floor(i / 5) * 0.46, -5.75);
      room.add(donut);
    }

    const menu = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 3.6), mats.screenMenu);
    menu.position.set(0, 4.7, -9.18);
    room.add(menu);
    for (const px of [-4.0, 0, 4.0]) addEdisonPendant(room, px, 8.6, -5.6, 3.2);

    // 6 Café Tables with 100% Grounded Curved Bentwood Chairs & Latte-Art Mugs!
    for (const [tx, tz] of [[-5.2, 0.5], [0.0, 0.5], [5.2, 0.5], [-5.2, 5.2], [0.0, 5.2], [5.2, 5.2]]) {
      const tTop = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.08, 18), mats.woodDesk);
      tTop.position.set(tx, 0.88, tz);
      room.add(tTop);
      const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 0.84, 8), mats.darkMetal);
      tLeg.position.set(tx, 0.46, tz);
      room.add(tLeg);

      addCoffeeMug(room, tx - 0.36, 0.92, tz - 0.12, 0.4);
      addCoffeeMug(room, tx + 0.36, 0.92, tz + 0.14, 2.5);
      addCurvedCafeChair(room, tx - 1.46, tz, -Math.PI / 2);
      addCurvedCafeChair(room, tx + 1.46, tz, Math.PI / 2);
    }
    addPottedPlant(room, -7.8, -7.6, 1.1);
    addPottedPlant(room, 7.8, -7.6, 1.1);
    addPottedPlant(room, -7.8, 7.6, 1.0);
  }

  // =========================================================================
  // 3. APEX CORPORATE TOWERS (0, -104): 4 CONTINUOUS FLOORS EACH WITH STAIRWELL CUTOUTS!
  // =========================================================================
  {
    const grp = createCluster(0, -104);
    const towerHole = stairHole(9.4, -4.5, 1.40);

    // West Tower: 7 Continuous Aligned Floors (0.12 -> 8.12 -> 16.12 -> 24.12 -> 32.12 -> 40.12 -> 46.52 -> Helipad Roof 53.12!)
    const lobL = createRoom(grp, -20, 0.12, -104, 24.4, 7.8, 26.4, mats.wallOffice, mats.floorMarble, { ceiling: towerHole });
    const recDesk = new THREE.Mesh(new THREE.BoxGeometry(9.0, 1.25, 1.6), mats.darkWood);
    recDesk.position.set(-2.0, 0.68, -6.5);
    lobL.add(recDesk);
    addCurvedSofa(lobL, -5.5, 6.2, 0, mats.velvetTeal);
    addCurvedSofa(lobL, 5.5, 6.2, 0, mats.velvetTeal);
    addPottedPlant(lobL, -10.2, -10.2, 1.2);
    addStaircase(lobL, 9.4, -4.5, 8.0, 0, mats.marbleTrim, mats.steel, 1.40);

    // Bright Lobby Sign guiding players straight up the stairs to the Rooftop Helicopter!
    const heliSignCv = document.createElement('canvas');
    heliSignCv.width = 512;
    heliSignCv.height = 128;
    const hctx = heliSignCv.getContext('2d');
    hctx.fillStyle = '#081e36';
    hctx.fillRect(0, 0, 512, 128);
    hctx.strokeStyle = '#00e5ff';
    hctx.lineWidth = 8;
    hctx.strokeRect(6, 6, 500, 116);
    hctx.fillStyle = '#00e5ff';
    hctx.font = '900 38px sans-serif';
    hctx.textAlign = 'center';
    hctx.textBaseline = 'middle';
    hctx.fillText('🚁 HELIPAD STAIRS ↑', 256, 46);
    hctx.fillStyle = '#ffd24d';
    hctx.font = '800 24px sans-serif';
    hctx.fillText('CLIMB TO ROOF TO FLY HELICOPTER', 256, 92);
    const heliSignTex = new THREE.CanvasTexture(heliSignCv);
    heliSignTex.colorSpace = THREE.SRGBColorSpace;
    const heliSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 1.1),
      new THREE.MeshBasicMaterial({ map: heliSignTex, side: THREE.DoubleSide })
    );
    heliSignMesh.position.set(8.6, 3.6, 1.2);
    lobL.add(heliSignMesh);

    // Floors 1..5 (standard office tower shaft up to y = 46.52)
    for (let fl = 1; fl <= 5; fl++) {
      const fy = 0.12 + fl * 8.0;
      const isFifth = fl === 5;
      const roomH = isFifth ? 6.2 : 7.8;
      const stairRise = isFifth ? 6.4 : 8.0;
      const rm = createRoom(grp, -20, fy, -104, 24.4, roomH, 26.4, mats.wallOffice, mats.floorCarpet, {
        floor: towerHole,
        ceiling: isFifth ? stairHole(6.4, -4.5, 1.35) : towerHole,
        railMat: mats.steel
      });
      addPartitionWithDoor(rm, 0, 2.2, 24.4, roomH, 0, mats.partOffice, -3.5);
      addWorkDesk(rm, -6.8, -6.2, 0, mats.screenCode, mats.whiteDesk);
      addWorkDesk(rm, 1.2, -6.2, 0, mats.screenStocks, mats.whiteDesk);
      addWorkDesk(rm, -6.8, 7.5, Math.PI, mats.screenCode, mats.woodDesk);
      addCurvedSofa(rm, 4.8, 8.2, 0, fl % 2 === 0 ? mats.velvetRed : mats.velvetTeal);
      addPottedPlant(rm, -10.4, 10.6, 1.15);
      addStaircase(rm, isFifth ? 6.4 : 9.4, -4.5, stairRise, 0, mats.woodDesk, mats.steel, isFifth ? 1.35 : 1.40);
    }

    // Floor 6: Penthouse Roof-Access Level (y = 46.52 inside the setback tier, climbing directly onto the y = 53.12 Helipad Rooftop!)
    const roofHole = stairHole(6.4, -4.5, 1.35);
    const roofLobby = createRoom(grp, -20, 46.52, -104, 18.0, 6.4, 19.4, mats.wallDarkLab, mats.floorSteel, {
      floor: roofHole,
      ceiling: roofHole,
      railMat: mats.steel
    });
    addStaircase(roofLobby, 6.4, -4.5, 6.60, 0, mats.vaultSteel, mats.steel, 1.35);
    const roofSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.0, 1.0),
      new THREE.MeshBasicMaterial({ map: heliSignTex, side: THREE.DoubleSide })
    );
    roofSignMesh.position.set(5.4, 3.2, 1.0);
    roofLobby.add(roofSignMesh);

    // Register the Open-Air Walkable Apex Helipad Rooftop Deck (y = 53.12) so the player can walk right out to the Helicopter!
    nav.garageDecks.push({
      minX: -29.3,
      maxX: -10.7,
      minZ: -114.0,
      maxZ: -94.0,
      y: 53.12,
      isLanding: true,
      isHelipadRoof: true
    });

    // East Tower: 4 Continuous Aligned Floors (0.12 -> 8.12 -> 16.12 -> 24.12 Boardroom!)
    for (let fl = 0; fl <= 3; fl++) {
      const fy = 0.12 + fl * 8.0;
      const isTop = fl === 3;
      const rm = createRoom(grp, 22, fy, -104, 24.4, 7.8, 26.4, fl === 3 ? mats.wallBank : mats.wallOffice, mats.floorOak, {
        floor: fl > 0 ? towerHole : null,
        ceiling: !isTop ? towerHole : null,
        railMat: fl === 3 ? mats.brass : mats.steel
      });
      if (!isTop) {
        addStaircase(rm, 9.4, -4.5, 8.0, 0, mats.woodDesk, mats.steel, 1.40);
      }
      if (fl < 3) {
        addPartitionWithDoor(rm, 0, 2.2, 24.4, 7.8, 0, mats.partOffice, -3.0);
        addWorkDesk(rm, -6.2, -6.0, 0, mats.screenStocks, mats.whiteDesk);
        addWorkDesk(rm, 1.5, -6.0, 0, mats.screenCode, mats.whiteDesk);
        addCurvedSofa(rm, -2.5, 7.5, 0, mats.velvetTeal);
      } else {
        // Top-Floor Executive Boardroom!
        const confTable = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.16, 4.2), mats.darkWood);
        confTable.position.set(-2.4, 0.92, 3.2);
        rm.add(confTable);
        const confBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.88, 1.6), mats.darkMetal);
        confBase.position.set(-2.4, 0.48, 3.2);
        rm.add(confBase);
        for (let i = 0; i < 5; i++) {
          addCurvedOfficeChair(rm, -6.4 + i * 2.0, 0.4, Math.PI, mats.chairLeather);
          addCurvedOfficeChair(rm, -6.4 + i * 2.0, 6.0, 0, mats.chairLeather);
          addCoffeeMug(rm, -6.4 + i * 2.0, 1.0, i % 2 === 0 ? 1.8 : 4.6, i);
        }
        const bigScreen = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 4.4), mats.screenStocks);
        bigScreen.position.set(-2.4, 4.1, -12.9);
        rm.add(bigScreen);
        addPottedPlant(rm, -10.2, -10.4, 1.2);
      }
    }
  }

  // =========================================================================
  // 4. METRO INVESTMENT BANK (-94, -8): 4 CONTINUOUS FLOORS WITH STAIRWELL CUTOUTS!
  // =========================================================================
  {
    const grp = createCluster(-94, -8);
    const mbHole = stairHole(-11.4, 6.5, 1.40);

    for (let fl = 0; fl < 4; fl++) {
      const fy = 0.15 + fl * 8.0;
      const isTop = fl === 3;
      const rm = createRoom(
        grp, -94, fy, -8, 28.4, 7.8, 28.4,
        fl === 0 ? mats.wallDarkLab : mats.wallBank,
        fl === 0 ? mats.floorCarpet : mats.floorOak,
        { floor: fl > 0 ? mbHole : null, ceiling: !isTop ? mbHole : null, railMat: mats.brass }
      );
      if (!isTop) {
        addStaircase(rm, -11.4, 6.5, 8.0, 0, mats.darkWood, mats.brass, 1.40);
      }
      if (fl === 0) {
        for (let c = 0; c < 3; c++) {
          addWorkDesk(rm, -7.8 + c * 8.2, -7.2, 0, mats.screenStocks, mats.darkMetal);
        }
        addWorkDesk(rm, 1.2, 3.0, 0, mats.screenStocks, mats.darkMetal);
        addWorkDesk(rm, 9.2, 3.0, 0, mats.screenStocks, mats.darkMetal);
        const wallChart = new THREE.Mesh(new THREE.PlaneGeometry(18, 5.0), mats.screenStocks);
        wallChart.position.set(0, 4.6, -13.9);
        rm.add(wallChart);
        const ped = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 2.8), mats.marbleTrim);
        ped.position.set(4.5, 0.55, 10.6);
        rm.add(ped);
        addGoldBarStack(rm, 4.5, 1.12, 10.6, 4);
      } else {
        addPartitionWithDoor(rm, 0, 0, 28.4, 7.8, Math.PI / 2, mats.partWarm, -4.5);
        addWorkDesk(rm, -6.2, -6.0, 0, mats.screenStocks, mats.darkWood);
        addWorkDesk(rm, 7.5, -5.5, 0, mats.screenStocks, mats.darkWood);
        addCurvedSofa(rm, 7.5, 6.5, 0, mats.velvetRed);
        addPottedPlant(rm, 12.0, -11.5, 1.15);
      }
    }
  }

  // =========================================================================
  // 5. METRO POLICE HQ (92, -94): 3 CONTINUOUS FLOORS WITH STAIRWELL CUTOUTS!
  // =========================================================================
  {
    const grp = createCluster(92, -94);
    const pdHole = stairHole(-13.4, 6.4, 1.40);

    const hq = createRoom(grp, 92, 0.15, -94, 32.4, 7.8, 26.4, mats.wallOffice, mats.floorTile, { ceiling: pdHole });
    for (let i = 0; i < 3; i++) {
      addWorkDesk(hq, -5.5 + i * 5.2, 4.8, Math.PI, mats.screenDispatch, mats.woodDesk);
    }
    const dispWall = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 4.8), mats.screenDispatch);
    dispWall.position.set(-4, 4.3, -12.9);
    hq.add(dispWall);
    const cork = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.6), mats.evidenceMat);
    cork.rotation.y = Math.PI / 2;
    cork.position.set(-15.9, 4.2, -4.2);
    hq.add(cork);

    const cellWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 5.2, 11.2), mats.vaultSteel);
    cellWall.position.set(9.5, 2.6, -4.5);
    hq.add(cellWall);
    for (let b = 0; b < 18; b++) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 5.2, 6), mats.steel);
      bar.position.set(9.5 + (b % 9) * 0.72, 2.6, b < 9 ? 1.1 : -4.5);
      hq.add(bar);
    }
    for (const cz of [-1.8, -7.2]) {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 0.92), mats.steel);
      bench.position.set(14.2, 0.30, cz);
      hq.add(bench);
    }
    addStaircase(hq, -13.4, 6.4, 8.0, 0, mats.vaultSteel, mats.steel, 1.40);

    for (let fl = 1; fl <= 2; fl++) {
      const isTop = fl === 2;
      const rm = createRoom(grp, 92, 0.15 + fl * 8.0, -94, 32.4, 7.8, 26.4, mats.wallOffice, mats.floorCarpet, {
        floor: pdHole,
        ceiling: isTop ? null : pdHole,
        railMat: mats.steel
      });
      if (!isTop) addStaircase(rm, -13.4, 6.4, 8.0, 0, mats.vaultSteel, mats.steel, 1.40);
      addPartitionWithDoor(rm, 0, 0, 26.4, 7.8, Math.PI / 2, mats.partOffice, -3.5);
      addWorkDesk(rm, -6.5, -5.5, 0, mats.screenDispatch, mats.darkWood);
      addWorkDesk(rm, 8.5, -5.0, 0, mats.screenDispatch, mats.whiteDesk);
      addCurvedSofa(rm, 8.5, 6.2, 0, mats.velvetTeal);
      addPottedPlant(rm, 13.8, -10.5, 1.15);
    }
  }

  // =========================================================================
  // 6. TECH HUB CAMPUS (116, -10): 4 CONTINUOUS FLOORS WITH STAIRWELL CUTOUTS!
  // =========================================================================
  {
    const grp = createCluster(116, -10);
    const thHole = stairHole(13.2, 7.5, 1.40);

    const lab = createRoom(grp, 116, 0.15, -10, 32.4, 7.8, 30.4, mats.wallDarkLab, mats.floorSteel, { ceiling: thHole });
    for (let i = 0; i < 8; i++) {
      const rx = -12.2 + i * 3.5;
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.65, 4.6, 1.85), mats.darkMetal);
      rack.position.set(rx, 2.35, -11.2);
      lab.add(rack);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 4.35), mats.serverFace);
      face.position.set(rx, 2.35, -10.25);
      lab.add(face);
    }
    for (let c = 0; c < 3; c++) addWorkDesk(lab, -9.0 + c * 8.2, -2.0, 0, mats.screenCode, mats.whiteDesk);
    addWorkDesk(lab, -8.5, 6.5, 0, mats.screenCode, mats.whiteDesk);
    const holoBase = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.6, 1.0, 18), mats.darkMetal);
    holoBase.position.set(0, 0.55, 11.2);
    lab.add(holoBase);
    const holoRing = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.06, 8, 22), mats.cyanGlow);
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.set(0, 1.06, 11.2);
    lab.add(holoRing);
    const holoOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), new THREE.MeshBasicMaterial({ color: 0x2de2ff, wireframe: true }));
    holoOrb.position.set(0, 2.55, 11.2);
    lab.add(holoOrb);
    addStaircase(lab, 13.2, 7.5, 8.0, 0, mats.vaultSteel, mats.steel, 1.40);

    for (let fl = 1; fl <= 3; fl++) {
      const isTop = fl === 3;
      const rm = createRoom(grp, 116, 0.15 + fl * 8.0, -10, 32.4, 7.8, 30.4, mats.wallDarkLab, mats.floorCarpet, {
        floor: thHole,
        ceiling: isTop ? null : thHole,
        railMat: mats.steel
      });
      if (!isTop) addStaircase(rm, 13.2, 7.5, 8.0, 0, mats.vaultSteel, mats.steel, 1.40);
      addPartitionWithDoor(rm, 0, -1.5, 32.4, 7.8, 0, mats.partDark, -4.0);
      addWorkDesk(rm, -8.5, -8.2, 0, mats.screenCode, mats.whiteDesk);
      addWorkDesk(rm, 6.5, -8.2, 0, mats.screenCode, mats.whiteDesk);
      addCurvedSofa(rm, -7.0, 8.2, 0, mats.velvetTeal);
      addWorkDesk(rm, 3.0, 7.2, Math.PI, mats.screenStocks, mats.whiteDesk);
      addPottedPlant(rm, -13.5, 11.8, 1.2);
    }
  }

  // =========================================================================
  // 7. GRAND HOTEL & GALLERIA (-94, 94 / -128, 124): 4 CONTINUOUS HOTEL FLOORS!
  // =========================================================================
  {
    const grp = createCluster(-94, 94);
    const hotelHole = stairHole(-11.2, -7.2, 1.45);

    // Floor 1: Grand Persian Lobby with open ceiling stairwell cutout over Grand Brass Staircase!
    const lobby = createRoom(grp, -94, 0.15, 94, 28.4, 7.8, 26.4, mats.wallBank, mats.floorHotel, { ceiling: hotelHole });
    const rec = new THREE.Mesh(new THREE.BoxGeometry(11.8, 1.35, 1.85), mats.darkWood);
    rec.position.set(0, 0.68, 8.8);
    lobby.add(rec);
    const recMarble = new THREE.Mesh(new THREE.BoxGeometry(12.1, 0.16, 2.0), mats.marbleTrim);
    recMarble.position.set(0, 1.40, 8.8);
    lobby.add(recMarble);

    for (const sx of [-6.5, 6.5]) {
      addCurvedSofa(lobby, sx, -1.2, 0, mats.velvetRed);
      const cTableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.09, 18), mats.marbleTrim);
      cTableTop.scale.set(1.2, 1, 0.68);
      cTableTop.position.set(sx, 0.52, -3.8);
      lobby.add(cTableTop);
      const cTableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 0.46, 10), mats.brass);
      cTableLeg.position.set(sx, 0.28, -3.8);
      lobby.add(cTableLeg);
      addCoffeeMug(lobby, sx, 0.57, -3.8, 0.5);
    }

    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 8), mats.brass);
    chain.position.set(0, 6.6, 1.0);
    lobby.add(chain);
    for (const [rad, cy, nLights] of [[2.6, 5.2, 8], [1.6, 4.5, 6]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.11, 8, 20), mats.brass);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, cy, 1.0);
      lobby.add(ring);
      for (let k = 0; k < nLights; k++) {
        const a = (k / nLights) * Math.PI * 2;
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: warmGlowTex, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false }));
        glow.scale.set(1.15, 1.15, 1);
        glow.position.set(Math.cos(a) * rad, cy + 0.22, 1.0 + Math.sin(a) * rad);
        lobby.add(glow);
      }
    }
    addPottedPlant(lobby, -11.5, 9.5, 1.25);
    addPottedPlant(lobby, 11.5, 9.5, 1.25);
    addStaircase(lobby, -11.2, -7.2, 8.0, 0, mats.velvetRed, mats.brass, 1.45);

    // Floors 2, 3 & 4: Luxury Hotel Suites with Continuous Aligned Stairwell Cutouts & Brass Railings!
    for (let fl = 1; fl <= 3; fl++) {
      const isTop = fl === 3;
      const suiteFloor = createRoom(grp, -94, 0.15 + fl * 8.0, 94, 28.4, 7.8, 26.4, mats.wallBank, mats.floorOak, {
        floor: hotelHole,
        ceiling: isTop ? null : hotelHole,
        railMat: mats.brass
      });
      if (!isTop) {
        addStaircase(suiteFloor, -11.2, -7.2, 8.0, 0, mats.velvetRed, mats.brass, 1.45);
      }
      addPartitionWithDoor(suiteFloor, 1.2, 0, 26.4, 7.8, Math.PI / 2, mats.partWarm, 5.5);
      addPartitionWithDoor(suiteFloor, 7.6, 0, 12.8, 7.8, 0, mats.partWarm, 0);
      addCurvedBed(suiteFloor, -4.5, -7.2, 0, false);
      addCurvedSofa(suiteFloor, -5.2, 7.5, 0, mats.velvetRed);
      addCurvedBed(suiteFloor, 7.8, -7.2, 0, false);
      addCurvedSofa(suiteFloor, 7.8, 7.5, 0, mats.velvetTeal);
      addPottedPlant(suiteFloor, 11.8, -10.5, 1.1);
    }

    // City Galleria Mall Atrium
    const mallGrp = createCluster(-128, 124);
    const mall = createRoom(mallGrp, -128, 0.15, 124, 34.4, 11.8, 28.4, mats.wallOffice, mats.floorMarble);
    for (const [kx, kz] of [[-9, -6], [9, -6], [-9, 6], [9, 6]]) {
      const kiosk = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.4, 3.4), mats.marbleTrim);
      kiosk.position.set(kx, 0.75, kz);
      mall.add(kiosk);
      const disp = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.95, 2.8), mats.glass);
      disp.position.set(kx, 1.92, kz);
      mall.add(disp);
    }
    addPottedPlant(mall, 0, 0, 1.45);
    addPottedPlant(mall, -4.8, 0, 1.25);
    addPottedPlant(mall, 4.8, 0, 1.25);
  }

  // =========================================================================
  // 8. METRO HOSPITAL (20, 116) & CITY HALL (-20, 96): 3 HOSPITAL FLOORS!
  // =========================================================================
  {
    const grp = createCluster(20, 116);
    const hospHole = stairHole(-12.4, -6.5, 1.40);

    const ward = createRoom(grp, 20, 0.15, 116, 30.4, 7.8, 24.4, mats.wallOffice, mats.floorTile, { ceiling: hospHole });
    // Front Hospital Reception Counter cleanly separated from the two Nurse Workstations behind it (ZERO chairs inside desk!)
    const nDesk = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.25, 1.45), mats.whiteDesk);
    nDesk.position.set(2.0, 0.65, -8.5);
    ward.add(nDesk);
    addSolidProp(ward, 2.0, 0.05, -8.5, 8.6, 1.25, 1.45, 0, false);
    addWorkDesk(ward, 0.1, -5.6, 0, mats.screenEcg, mats.whiteDesk);
    addWorkDesk(ward, 3.9, -5.6, 0, mats.screenEcg, mats.whiteDesk);

    for (const [bx, bz] of [[-9.5, 3.5], [-2.5, 3.5], [4.5, 3.5], [10.8, 3.5], [-4.5, 8.8], [6.5, 8.8]]) {
      addCurvedBed(ward, bx, bz, 0, true);
      const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 2.20, 6), mats.steel);
      ivPole.position.set(bx - 1.15, 1.15, bz - 1.0);
      ward.add(ivPole);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.60, 6), mats.steel);
      pole.position.set(bx + 1.22, 0.85, bz - 0.9);
      ward.add(pole);
      const ecgBox = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.52, 0.26), mats.whiteDesk);
      ecgBox.position.set(bx + 1.22, 1.72, bz - 0.9);
      ward.add(ecgBox);
      const ecgScr = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.42), mats.screenEcg);
      ecgScr.position.set(bx + 1.22, 1.72, bz - 0.76);
      ward.add(ecgScr);
    }
    addStaircase(ward, -12.4, -6.5, 8.0, 0, mats.whiteDesk, mats.steel, 1.40);

    // Hospital Floors 2 & 3: Patient Recovery & ICU Rooms with Open Stairwell Cutouts!
    for (let fl = 1; fl <= 2; fl++) {
      const isTop = fl === 2;
      const rm = createRoom(grp, 20, 0.15 + fl * 8.0, 116, 30.4, 7.8, 24.4, mats.wallOffice, mats.floorTile, {
        floor: hospHole,
        ceiling: isTop ? null : hospHole,
        railMat: mats.steel
      });
      if (!isTop) addStaircase(rm, -12.4, -6.5, 8.0, 0, mats.whiteDesk, mats.steel, 1.40);
      addPartitionWithDoor(rm, 0, 1.8, 30.4, 7.8, 0, mats.partOffice, 4.5);
      addCurvedBed(rm, -2.5, -6.8, 0, true);
      addCurvedBed(rm, 8.5, -6.8, 0, true);
      addCurvedBed(rm, -7.5, 7.5, Math.PI, true);
      addCurvedBed(rm, 7.5, 7.5, Math.PI, true);
    }

    // City Hall Council Chamber
    const chGrp = createCluster(-20, 96);
    const council = createRoom(chGrp, -20, 0.15, 96, 32.4, 10.5, 24.4, mats.wallBank, mats.floorMarble);
    const dais = new THREE.Mesh(new THREE.BoxGeometry(15.5, 1.15, 3.4), mats.darkWood);
    dais.position.set(0, 0.60, 8.2);
    council.add(dais);
    const podium = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.38, 1.0), mats.darkWood);
    podium.position.set(0, 0.72, 3.2);
    council.add(podium);
    for (let p = 0; p < 5; p++) {
      const pew = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.88, 0.92), mats.woodDesk);
      pew.position.set(0, 0.48, -1.2 - p * 2.1);
      council.add(pew);
    }
    addPottedPlant(council, -12.5, 8.5, 1.3);
    addPottedPlant(council, 12.5, 8.5, 1.3);
  }

  // =========================================================================
  // 9. MULTI-LEVEL PARKING GARAGE (92, 94): REAL PARKED CARS + CLEAN 2-LANE OPEN-EDGE STAIR TOWER!
  // =========================================================================
  {
    const grp = createCluster(92, 94);
    const civilianPlates = [
      '7KTR-492', '4XLP-219', '9BZV-604',
      '2NQR-775', '8WJM-130', '6HDS-948',
      '3PKV-517', '5GCT-821', '1VFR-362',
      '4YBN-905', '7MZX-284', '9CWD-613'
    ];
    const gx = 92, gz = 94;
    // Two non-overlapping side-by-side stair lanes along the open East alley (x = 109..113.2, clear of Brick Loft at x = 117!):
    // - Even flights (0->1, 2->3): Inner lane x = gx + 18.0 (110.0) ascending North (z: +2.4 -> -2.4)
    // - Odd flights  (1->2, 3->4): Outer lane x = gx + 19.9 (111.9) ascending South (z: -2.4 -> +2.4)
    // Zero overlapping stair flights, full-width bridged landings on ALL 5 levels (including Roof Deck)!
    const innerX = gx + 18.0;
    const outerX = gx + 19.9;
    const landMinX = gx + 16.95; // Connects flush to concrete deck edge at x = 109.0!
    const landMaxX = gx + 20.95;
    const landW = landMaxX - landMinX; // 4.0m wide spanning BOTH stair lanes!
    const landCenterX = (landMinX + landMaxX) * 0.5;
    const landD = 2.1;

    const addGarageLanding = (parent, y, zCenter, isNorthEnd, openEnd = false) => {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(landW, 0.20, landD), mats.vaultSteel);
      deck.position.set(landCenterX, y - 0.07, gz + zCenter);
      parent.add(deck);

      // Guardrails strictly on the exposed East outer edge (+X) and closed end (±Z) — West edge is open to the parking deck!
      const lz = gz + zCenter;
      const postGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.96, 6);
      const addRail = (x1, z1, x2, z2, nPosts) => {
        const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
        for (const [ry, rad] of [[0.94, 0.032], [0.48, 0.020]]) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len + 0.05, 8), mats.steel);
          bar.rotation.x = Math.PI / 2;
          bar.rotation.z = -ang;
          bar.position.set((x1 + x2) * 0.5, y + ry, (z1 + z2) * 0.5);
          parent.add(bar);
        }
        for (let i = 0; i <= nPosts; i++) {
          const t = i / nPosts;
          const post = new THREE.Mesh(postGeo, mats.steel);
          post.position.set(x1 + dx * t, y + 0.48, z1 + dz * t);
          parent.add(post);
        }
      };
      addRail(landMaxX - 0.06, lz - landD * 0.46, landMaxX - 0.06, lz + landD * 0.46, 2);
      nav.garageProps.push({
        minX: landMaxX - 0.15,
        maxX: landMaxX + 0.06,
        minY: y,
        maxY: y + 1.08,
        minZ: lz - landD * 0.48,
        maxZ: lz + landD * 0.48,
        jumpable: false
      });
      if (!openEnd) {
        const endZ = isNorthEnd ? lz - landD * 0.46 : lz + landD * 0.46;
        addRail(landMinX + 0.06, endZ, landMaxX - 0.06, endZ, 3);
        nav.garageProps.push({
          minX: landMinX,
          maxX: landMaxX,
          minY: y,
          maxY: y + 1.08,
          minZ: endZ - 0.10,
          maxZ: endZ + 0.10,
          jumpable: false
        });
      }

      nav.garageDecks.push({
        minX: landMinX - 0.15,
        maxX: landMaxX,
        minZ: lz - landD * 0.52,
        maxZ: lz + landD * 0.52,
        y,
        isLanding: true
      });
    };

    // Street-level concrete entry steps climbing cleanly from street y = 0.04 up to Floor 0 South landing y = 0.72!
    for (let s = 0; s < 3; s++) {
      const sy = 0.04 + ((s + 1) / 3) * 0.68;
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, sy, 0.52), mats.vaultSteel);
      step.position.set(innerX, sy * 0.5, gz + 5.75 - s * 0.46);
      grp.add(step);
      nav.garageDecks.push({
        minX: innerX - 1.15,
        maxX: innerX + 1.15,
        minZ: gz + 5.75 - s * 0.46 - 0.28,
        maxZ: gz + 5.75 - s * 0.46 + 0.28,
        y: sy,
        isLanding: true
      });
    }

    let carIdx = 0;
    for (let floor = 0; floor < 5; floor++) {
      const fy = floor * 3.6 + 0.72;
      if (floor < 4) {
        for (let i = 0; i < 3; i++) {
          const spec = CAR_CATALOG[(carIdx * 9 + 3) % CAR_CATALOG.length];
          const parked = createPlayerCar(spec, civilianPlates[carIdx % civilianPlates.length], { lite: true, staticParked: true });
          const cx = gx - 7.8 + i * 7.8;
          const cz = gz + (floor % 2 === 0 ? -7.0 : 7.0);
          parked.position.set(cx, fy, cz);
          parked.rotation.y = floor % 2 === 0 ? 0 : Math.PI;
          grp.add(parked);
          nav.garageProps.push({
            minX: cx - 1.1,
            maxX: cx + 1.1,
            minY: fy,
            maxY: fy + 1.48,
            minZ: cz - 2.35,
            maxZ: cz + 2.35,
            jumpable: true
          });
          carIdx++;
        }
      }

      // Solid concrete deck slab (floor 0..4, including Roof Deck!) — ceiling collision prevents jumping through from below!
      nav.garageDecks.push({
        minX: gx - 17.0,
        maxX: gx + 17.1,
        minZ: gz - 14.0,
        maxZ: gz + 14.0,
        y: fy,
        isLanding: false
      });

      if (floor === 0) {
        addGarageLanding(grp, fy, 3.45, false, true);
      }

      if (floor < 4) {
        const isEven = floor % 2 === 0;
        const stairWrap = new THREE.Group();
        stairWrap.position.set(isEven ? innerX : outerX, fy, gz);
        addStaircase(stairWrap, 0, 0, 3.6, isEven ? 0 : Math.PI, mats.vaultSteel, mats.steel, 1.55);
        grp.add(stairWrap);

        // Upper landing at the top of this flight (spans both lanes so you step straight onto the next deck OR turn onto the next flight!)
        addGarageLanding(grp, fy + 3.6, isEven ? -3.45 : 3.45, isEven);
      }
    }
  }

  // =========================================================================
  // 10. SECONDARY DOWNTOWN BUILDINGS + FIRST-RING OUTER PERIMETER BUILDINGS!
  //     (Up to 3 Stacked Floors with Real Open Stairwell Cutouts on EVERY Level!)
  // =========================================================================
  {
    const heroCenters = [
      [-96, -100], [-20, -104], [22, -104], [-94, -8], [92, -94],
      [116, -10], [84, 24], [-94, 94], [-128, 124], [20, 116], [-20, 96]
    ];
    let bIdx = 0;
    for (const b of extraBuildings) {
      if (heroCenters.some(([hx, hz]) => Math.hypot(b.x - hx, b.z - hz) < 5)) continue;

      const grp = createCluster(b.x, b.z);
      const rw = Math.max(13, b.w - 1.4);
      const rd = Math.max(13, b.d - 1.4);
      const rh = 7.8;
      const baseFloorY = 0.15;
      const availH = Math.max(8, b.h - baseFloorY);
      const numFloors = Math.max(1, Math.min(3, Math.floor(availH / 8.0)));
      const sx = rw * 0.5 - 2.3;
      const sz = -rd * 0.5 + 4.8;
      const extHole = numFloors > 1 ? stairHole(sx, sz, 1.12) : null;

      for (let fl = 0; fl < numFloors; fl++) {
        const isTop = fl === numFloors - 1;
        const style = (bIdx + fl) % 3;
        const wallM = style === 0 ? mats.wallOffice : mats.wallBank;
        const floorM = style === 0 ? mats.floorCarpet : mats.floorOak;
        const room = createRoom(grp, b.x, baseFloorY + fl * 8.0, b.z, rw, rh, rd, wallM, floorM, extHole ? {
          floor: fl > 0 ? extHole : null,
          ceiling: !isTop ? extHole : null,
          railMat: mats.steel
        } : null);

        // Full wall-to-wall interior partition & hinged door well clear (+4.3m) of the north-east stairwell shaft!
        addPartitionWithDoor(room, 0, 2.4, rw, rh, 0, style === 0 ? mats.partOffice : mats.partWarm, -1.5);

        if (!isTop && numFloors > 1) {
          addStaircase(room, sx, sz, 8.0, 0, mats.woodDesk, mats.steel, 1.12);
        }

        if (style === 0) {
          addWorkDesk(room, -4.0, -3.5, 0, mats.screenCode, mats.whiteDesk);
          addWorkDesk(room, -4.2, 5.6, Math.PI, mats.screenStocks, mats.woodDesk);
          addPottedPlant(room, -rw * 0.38, -rd * 0.36, 1.05);
        } else if (style === 1) {
          addCurvedBed(room, -3.2, -rd * 0.28, 0, false);
          addCurvedSofa(room, -2.0, 5.6, 0, mats.velvetTeal);
          addPottedPlant(room, -rw * 0.38, rd * 0.34, 1.05);
        } else {
          addCurvedSofa(room, -2.0, 5.6, 0, mats.velvetRed);
          const cTop = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.08, 16), mats.woodDesk);
          cTop.position.set(-3.2, 0.86, -3.4);
          room.add(cTop);
          const cLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.82, 8), mats.darkMetal);
          cLeg.position.set(-3.2, 0.45, -3.4);
          room.add(cLeg);
          addCoffeeMug(room, -3.2, 0.90, -3.4, 0.5);
          addCurvedCafeChair(room, -4.6, -3.4, -Math.PI / 2);
          addCurvedCafeChair(room, -1.8, -3.4, Math.PI / 2);
        }
      }
      bIdx++;
    }
  }

  // =========================================================================
  // 11. AUTOMATIC EXTERIOR-TO-INTERIOR BUILDING PORTALS + GLOWING EXIT SIGNS!
  //     Matches every street-facing exterior entrance door to its Ground-Floor lobby!
  // =========================================================================
  {
    const namedLandmarks = [
      { x: -96, z: -100, name: 'FIRST NATIONAL BANK' },
      { x: 84, z: 24, name: '24H COFFEE BISTRO' },
      { x: -20, z: -104, name: 'APEX WEST TOWER' },
      { x: 22, z: -104, name: 'APEX EAST TOWER' },
      { x: -94, z: -8, name: 'METRO INVESTMENT BANK' },
      { x: 92, z: -94, name: 'METRO POLICE HQ' },
      { x: 116, z: -10, name: 'TECH HUB CAMPUS' },
      { x: -94, z: 94, name: 'GRAND HOTEL' },
      { x: -128, z: 124, name: 'CITY GALLERIA MALL' },
      { x: 20, z: 116, name: 'METRO HOSPITAL' },
      { x: -20, z: 96, name: 'CITY HALL' }
    ];

    // Group rooms by building footprint (x, z) and pick the lowest-floor room for each building!
    const groundRooms = new Map();
    for (const r of nav.rooms) {
      const key = `${Math.round(r.x)},${Math.round(r.z)}`;
      const cur = groundRooms.get(key);
      if (!cur || r.floorY < cur.floorY) groundRooms.set(key, r);
    }
    const groundRoomList = Array.from(groundRooms.values());

    // Build shared glowing green EXIT sign texture for interior doorway exits!
    const exitCanvas = document.createElement('canvas');
    exitCanvas.width = 256;
    exitCanvas.height = 96;
    const ectx = exitCanvas.getContext('2d');
    ectx.fillStyle = '#072414';
    ectx.fillRect(0, 0, 256, 96);
    ectx.strokeStyle = '#24ff88';
    ectx.lineWidth = 8;
    ectx.strokeRect(6, 6, 244, 84);
    ectx.fillStyle = '#24ff88';
    ectx.font = '900 54px sans-serif';
    ectx.textAlign = 'center';
    ectx.textBaseline = 'middle';
    ectx.fillText('EXIT', 128, 50);
    const exitTex = new THREE.CanvasTexture(exitCanvas);
    exitTex.colorSpace = THREE.SRGBColorSpace;
    const exitSignMat = new THREE.MeshBasicMaterial({ map: exitTex });

    for (const ed of exteriorDoors) {
      // Find the closest ground-floor interior room to this exterior street door!
      let bestRoom = null;
      let bestDist = 26;
      for (const r of groundRoomList) {
        const d = Math.hypot(r.x - ed.x, r.z - ed.z);
        if (d < bestDist) {
          bestDist = d;
          bestRoom = r;
        }
      }
      if (!bestRoom) continue;

      const lm = namedLandmarks.find((l) => Math.hypot(l.x - bestRoom.x, l.z - bestRoom.z) < 6);
      const bName = lm ? lm.name : 'CITY BUILDING';

      // Compute clean interior entry spot 2.0m inside the matching room wall facing inward!
      const margin = 2.0;
      let intX = THREE.MathUtils.clamp(ed.x - ed.nx * 2.2, bestRoom.minX + margin, bestRoom.maxX - margin);
      let intZ = THREE.MathUtils.clamp(ed.z - ed.nz * 2.2, bestRoom.minZ + margin, bestRoom.maxZ - margin);

      // Avoid landing inside a ceiling stairwell cutout or behind First National Bank's vault wall!
      if (bestRoom.holeWorld) {
        const hw = bestRoom.holeWorld;
        if (intX > hw.minX - 1.2 && intX < hw.maxX + 1.2 && intZ > hw.minZ - 1.2 && intZ < hw.maxZ + 1.2) {
          intX = bestRoom.x;
          intZ = bestRoom.maxZ - 2.4;
        }
      }
      const intYaw = Math.atan2(ed.nx, ed.nz); // Faces straight INWARD away from the exterior door!

      // Snap the visible Interior Street-Exit Double Door cleanly flush against the matching inside room wall!
      const isEWWall = Math.abs(ed.nx) >= Math.abs(ed.nz);
      const wallLocalX = isEWWall
        ? (ed.nx > 0 ? bestRoom.w * 0.5 - 0.10 : -bestRoom.w * 0.5 + 0.10)
        : THREE.MathUtils.clamp(intX - bestRoom.x, -bestRoom.w * 0.5 + 2.2, bestRoom.w * 0.5 - 2.2);
      const wallLocalZ = isEWWall
        ? THREE.MathUtils.clamp(intZ - bestRoom.z, -bestRoom.d * 0.5 + 2.2, bestRoom.d * 0.5 - 2.2)
        : (ed.nz > 0 ? bestRoom.d * 0.5 - 0.10 : -bestRoom.d * 0.5 + 0.10);
      const exitYaw = isEWWall
        ? (ed.nx > 0 ? -Math.PI / 2 : Math.PI / 2)
        : (ed.nz > 0 ? Math.PI : 0);

      // Keep entry spawn cleanly 1.8m directly in front of the visible exit door facing inward!
      const inwardX = Math.sin(exitYaw);
      const inwardZ = Math.cos(exitYaw);
      const exitDoorX = bestRoom.x + wallLocalX;
      const exitDoorZ = bestRoom.z + wallLocalZ;
      intX = THREE.MathUtils.clamp(exitDoorX + inwardX * 1.85, bestRoom.minX + 1.2, bestRoom.maxX - 1.2);
      intZ = THREE.MathUtils.clamp(exitDoorZ + inwardZ * 1.85, bestRoom.minZ + 1.2, bestRoom.maxZ - 1.2);

      // Build a real, unmistakable 3D Commercial Double Exit Door (frame, double leaves, glass panes, chrome crash-bars & glowing EXIT sign!)
      const exitDoor = new THREE.Group();
      exitDoor.position.set(wallLocalX, 0.05, wallLocalZ);
      exitDoor.rotation.y = exitYaw;

      // Brushed steel outer door frame (left jamb, right jamb, top lintel & floor threshold)
      const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 0.24), mats.steel);
      jambL.position.set(-1.38, 1.375, 0.10);
      exitDoor.add(jambL);
      const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 0.24), mats.steel);
      jambR.position.set(1.38, 1.375, 0.10);
      exitDoor.add(jambR);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.18, 0.26), mats.steel);
      lintel.position.set(0, 2.76, 0.10);
      exitDoor.add(lintel);
      const thresh = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.05, 0.30), mats.darkMetal);
      thresh.position.set(0, 0.025, 0.12);
      exitDoor.add(thresh);

      // Twin animated hinged walnut & glass exit door leaves with brushed steel kick-plates & brass panic push-bars!
      let exitLeftHinge = null;
      let exitRightHinge = null;
      for (const side of [-1, 1]) {
        const hinge = new THREE.Group();
        hinge.position.set(side * 1.28, 0, 0.09);
        const lx = -side * 0.62;
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.22, 2.62, 0.10), mats.darkWood);
        leaf.position.set(lx, 1.33, 0);
        hinge.add(leaf);

        // Tall dusk-tinted storefront glass window inset in upper half of each door leaf
        const paneBack = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.22, 0.12), mats.darkMetal);
        paneBack.position.set(lx, 1.82, 0.005);
        hinge.add(paneBack);
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.26, 0.14), mats.glass);
        pane.position.set(lx, 1.82, 0.015);
        hinge.add(pane);

        // Bottom brushed metal kick-plate
        const kick = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.32, 0.12), mats.steel);
        kick.position.set(lx, 0.22, 0.01);
        hinge.add(kick);

        // Horizontal brass/steel panic push-bar across each exit door!
        const pushBar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.08), mats.brass);
        pushBar.position.set(lx, 1.06, 0.10);
        hinge.add(pushBar);

        exitDoor.add(hinge);
        if (side < 0) exitLeftHinge = hinge;
        else exitRightHinge = hinge;
      }

      // Illuminated green EXIT sign box mounted right above the door lintel (always cleanly below ceiling!)
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.44, 0.14), mats.darkMetal);
      signBox.position.set(0, 3.12, 0.12);
      exitDoor.add(signBox);
      const eSign = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.38), exitSignMat);
      eSign.position.set(0, 3.12, 0.20);
      exitDoor.add(eSign);

      bestRoom.group.add(exitDoor);

      nav.portals.push({
        name: bName,
        cluster: bestRoom.cluster,
        exitDoorLeaves: {
          leftHinge: exitLeftHinge,
          rightHinge: exitRightHinge,
          curAngle: 0,
          targetAngle: 0,
          closeTimer: 0
        },
        extX: ed.x + ed.nx * 1.6,
        extY: Math.max(0.04, ed.y),
        extZ: ed.z + ed.nz * 1.6,
        extDoorX: ed.x,
        extDoorY: ed.y + 1.4,
        extDoorZ: ed.z,
        extYaw: Math.atan2(-ed.nx, -ed.nz),
        exitDoorX,
        exitDoorZ,
        intX,
        intY: bestRoom.floorY,
        intZ,
        intYaw,
        room: bestRoom
      });
    }

    // Add bonus high-value heist loot in 24H Coffee, Apex East Boardroom, Tech Hub, Grand Hotel & Police HQ!
    for (const r of nav.rooms) {
      if (Math.hypot(r.x - 84, r.z - 24) < 3) {
        // 24H Coffee Espresso Bar boost!
        nav.loot.push({
          mesh: null,
          worldX: 84 - 2.8,
          worldY: r.floorY + 1.5,
          worldZ: 24 - 5.2,
          kind: 'coffee',
          label: 'DRINK ESPRESSO (SPEED BOOST +15 🪙)',
          coins: 15,
          score: 300,
          wantedBoost: 0,
          stolen: false
        });
      } else if (Math.hypot(r.x - 22, r.z - (-104)) < 3 && r.floorY > 20) {
        // Apex East Tower Top-Floor Boardroom Gold Briefcase Stack!
        addGoldBarStack(r.group, -2.4, 1.02, 3.2, 4);
      } else if (Math.hypot(r.x - (-94), r.z - 94) < 3 && r.floorY > 20) {
        // Grand Hotel Penthouse Suite Cash Stack!
        addCashStack(r.group, 7.8, 0.10, 2.2, 3, 3, 4);
      } else if (Math.hypot(r.x - 92, r.z - (-94)) < 3 && r.floorY < 6) {
        // Metro Police HQ Seized Evidence Cash Stack!
        addCashStack(r.group, -10.5, 0.10, -8.5, 3, 3, 4);
      } else if (Math.hypot(r.x - 116, r.z - (-10)) < 3 && r.floorY < 6) {
        // Tech Hub Crypto Gold Vault Stack!
        addGoldBarStack(r.group, 0, 1.08, 11.2, 3);
      }
    }

    // Auto-register EVERY direct fixture mesh in EVERY room (counters, tables, pillars, server racks, jail cells, kiosks, pews, dais, bars!)
    const tmpBox = new THREE.Box3();
    const tmpSz = new THREE.Vector3();
    for (const r of nav.rooms) {
      r.group.updateMatrixWorld(true);
      for (const ch of r.group.children) {
        if (!ch.isMesh || ch.userData.noAutoProp) continue;
        const gType = ch.geometry ? ch.geometry.type : '';
        if (gType === 'PlaneGeometry' || gType === 'ShapeGeometry' || gType === 'TorusGeometry') continue;
        // Skip thin handrail cylinders/posts (already registered via stairwell guardrails) & ceiling chandeliers/lights
        if (ch.position.y > r.h - 0.65) continue;
        if (gType === 'CylinderGeometry' && ch.geometry.parameters && ch.geometry.parameters.radiusTop < 0.08) continue;
        tmpBox.setFromObject(ch);
        tmpBox.getSize(tmpSz);
        // Skip the full outer room shell BoxGeometry
        if (tmpSz.x > r.w - 0.6 && tmpSz.z > r.d - 0.6 && tmpSz.y > r.h - 0.6) continue;
        // Skip tiny decorative items (donuts, small cords) or overhead-only items above head height
        if (tmpBox.min.y > r.floorY + 2.2) continue;
        if (tmpSz.x < 0.16 && tmpSz.z < 0.16) continue;
        r.props.push({
          minX: tmpBox.min.x,
          maxX: tmpBox.max.x,
          minY: tmpBox.min.y,
          maxY: tmpBox.max.y,
          minZ: tmpBox.min.z,
          maxZ: tmpBox.max.z,
          jumpable: (tmpBox.max.y - r.floorY) <= 1.55
        });
      }
    }
  }

  // Merge ALL static interior geometry per building cluster by material (keeps doors, loot & curtains live!)
  // Cuts ~12,000 interior draw calls down to ~10 per visible building -> LOCKED 60 FPS even on foot!
  const dynSkip = new Set();
  for (const d of nav.doors) {
    if (d.hinge) dynSkip.add(d.hinge);
  }
  for (const p of nav.portals) {
    if (p.exitDoorLeaves) {
      if (p.exitDoorLeaves.leftHinge) dynSkip.add(p.exitDoorLeaves.leftHinge);
      if (p.exitDoorLeaves.rightHinge) dynSkip.add(p.exitDoorLeaves.rightHinge);
    }
  }
  for (const item of nav.loot) {
    if (item.mesh) dynSkip.add(item.mesh);
  }
  for (const grp of root.children) {
    if (grp.userData && grp.userData.curtainGroup) {
      dynSkip.add(grp.userData.curtainGroup);
    }
    mergeGroupMeshesByMaterial(grp, dynSkip, false, false);
  }

  scene.add(root);
  return root;
}
