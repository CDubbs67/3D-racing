import { AVENUE_COORDS, MAP_LANDMARKS } from './game/cityMap.js';
import {
  ADMIN_PASSWORD,
  HOLIDAY_DEFS,
  MONTHLY_EVENT_DEFS,
  SEASONAL_EVENT_DEFS,
  getEventAdminMeta,
  publishGlobalEvents,
  resetEventsToAutoCalendar,
  setAllEvents,
  setEventActive
} from './game/events.js';
import { HighwayGame } from './game/HighwayGame.js';

const canvas = document.getElementById('game-canvas');
const devicePromptScreen = document.getElementById('device-prompt-screen');
const btnSwitchDevice = document.getElementById('btn-switch-device');
const startScreen = document.getElementById('start-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const garageScreen = document.getElementById('garage-screen');
const hud = document.getElementById('hud');
const livesHud = document.getElementById('lives-hud');
const sirenVignette = document.getElementById('siren-vignette');
const fpsMeter = document.getElementById('fps-meter');
const touchJoystick = document.getElementById('touch-joystick');
const touchJoystickKnob = document.getElementById('touch-joystick-knob');
const touchCarActions = document.getElementById('touch-car-actions');
const touchFootActions = document.getElementById('touch-foot-actions');
const touchHeliActions = document.getElementById('touch-heli-actions');
const touchUseBtn = document.getElementById('touch-use-btn');

let isPhoneMode = false;

// HUD elements
const hudScore = document.getElementById('hud-score');
const hudDistance = document.getElementById('hud-distance');
const hudCoins = document.getElementById('hud-coins');
const hudSpeed = document.getElementById('hud-speed');
const hudNitroPct = document.getElementById('hud-nitro-pct');
const hudNitroFill = document.getElementById('hud-nitro-fill');
const hudChaseStatus = document.getElementById('hud-chase-status');
const hudWantedStars = document.getElementById('hud-wanted-stars');
const hudBest = document.getElementById('hud-best');
const btnSound = document.getElementById('btn-sound');
const btnToggleFoot = document.getElementById('btn-toggle-foot');
const fpCrosshair = document.getElementById('fp-crosshair');
const fpInteractPrompt = document.getElementById('fp-interact-prompt');
const fpLocationPill = document.getElementById('fp-location-pill');
const activeEffectsEl = document.getElementById('active-effects');
const controlsHint = document.getElementById('controls-hint');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

function drawMinimap(ms, targetCanvas = minimapCanvas, targetCtx = minimapCtx) {
  if (!targetCtx || !ms) return;
  const ctx = targetCtx;
  const sz = targetCanvas.width;
  const pad = 14;
  const span = 360; // -180..+180
  const toMap = (v) => pad + ((v + 180) / span) * (sz - pad * 2);

  // Dark radar background
  ctx.fillStyle = '#0c111d';
  ctx.fillRect(0, 0, sz, sz);

  // Draw 9 handcrafted landmark blocks
  const blkPx = (90 / span) * (sz - pad * 2);
  for (const lm of MAP_LANDMARKS) {
    const cx = toMap(lm.bx);
    const cy = toMap(lm.bz);
    ctx.fillStyle = lm.isFountain ? 'rgba(20, 68, 72, 0.92)' : 'rgba(28, 36, 54, 0.92)';
    ctx.fillRect(cx - blkPx * 0.5, cy - blkPx * 0.5, blkPx, blkPx);

    if (lm.isFountain) {
      // Glowing cyan water fountain circle right in the middle of the map!
      ctx.fillStyle = '#2de2ff';
      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d8f8ff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else {
      ctx.fillStyle = lm.color;
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lm.label, cx, cy);
    }
  }

  // Draw 4x4 city street grid
  ctx.strokeStyle = '#525f7a';
  ctx.lineWidth = 4.5;
  const minP = toMap(-162);
  const maxP = toMap(162);
  for (const c of AVENUE_COORDS) {
    const p = toMap(c);
    ctx.beginPath();
    ctx.moveTo(p, minP);
    ctx.lineTo(p, maxP);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(minP, p);
    ctx.lineTo(maxP, p);
    ctx.stroke();
  }

  // Draw the 8 downtown Surface Parking Lots as crisp sky-blue P squares
  if (ms.parkingLots) {
    for (const lot of ms.parkingLots) {
      const lx = toMap(lot.cx);
      const lz = toMap(lot.cz);
      ctx.fillStyle = 'rgba(30, 144, 255, 0.78)';
      ctx.fillRect(lx - 3.5, lz - 3.5, 7, 7);
    }
  }

  // Draw live road Power-Ups (bright cyan/green dots) & Depower-Ups (purple/red dots)
  if (ms.pickups) {
    for (const pk of ms.pickups) {
      ctx.fillStyle = pk.kind === 'powerup' ? '#00f0ff' : '#ff2a6d';
      ctx.beginPath();
      ctx.arc(toMap(pk.x), toMap(pk.z), 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Draw pursuing police cruisers & escalating units (Tank, FBI, SWAT, Helicopter)
  for (const [cx, cz, col] of [
    [ms.cop1X, ms.cop1Z, '#ff2a4b'],
    [ms.cop2X, ms.cop2Z, '#2288ff']
  ]) {
    if (cx == null || cz == null) continue;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(toMap(cx), toMap(cz), 3.6, 0, Math.PI * 2);
    ctx.fill();
  }
  if (ms.tank) {
    ctx.fillStyle = '#89b050';
    ctx.fillRect(toMap(ms.tank.x) - 4, toMap(ms.tank.z) - 4, 8, 8);
  }
  if (ms.fbi) {
    ctx.fillStyle = '#111622';
    ctx.strokeStyle = '#ffd24d';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(toMap(ms.fbi.x), toMap(ms.fbi.z), 4.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  if (ms.swat) {
    ctx.fillStyle = '#3b82f6';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.fillRect(toMap(ms.swat.x) - 4, toMap(ms.swat.z) - 4, 8, 8);
    ctx.strokeRect(toMap(ms.swat.x) - 4, toMap(ms.swat.z) - 4, 8, 8);
  }
  if (ms.heli) {
    const hx = toMap(ms.heli.x);
    const hz = toMap(ms.heli.z);
    ctx.strokeStyle = '#2de2ff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx - 5, hz);
    ctx.lineTo(hx + 5, hz);
    ctx.moveTo(hx, hz - 5);
    ctx.lineTo(hx, hz + 5);
    ctx.stroke();
  }

  // Draw player car directional arrow
  const px = toMap(ms.x);
  const pz = toMap(ms.z);
  ctx.save();
  ctx.translate(px, pz);
  ctx.rotate(-ms.yaw);
  ctx.fillStyle = '#ffbe2e';
  ctx.beginPath();
  ctx.moveTo(0, -6.5);
  ctx.lineTo(4.5, 5);
  ctx.lineTo(0, 2.5);
  ctx.lineTo(-4.5, 5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Title & Game Over coin labels
const titleCoins = document.getElementById('title-coins');
const goReason = document.getElementById('gameover-reason');
const goScore = document.getElementById('go-score');
const goDistance = document.getElementById('go-distance');
const goCoins = document.getElementById('go-coins');
const goTotalCoins = document.getElementById('go-total-coins');
const goTopSpeed = document.getElementById('go-topspeed');
const goNewBest = document.getElementById('go-new-best');

// Garage elements
const garageCoins = document.getElementById('garage-coins');
const garageOwnedCount = document.getElementById('garage-owned-count');
const garageFilters = document.getElementById('garage-filters');
const garageCards = document.getElementById('garage-cards');
const garageCarMeta = document.getElementById('garage-car-meta');
const garageCarName = document.getElementById('garage-car-name');
const garageCarTagline = document.getElementById('garage-car-tagline');
const gStatSpeed = document.getElementById('g-stat-speed');
const gStatHandling = document.getElementById('g-stat-handling');
const gStatNitro = document.getElementById('g-stat-nitro');
const btnGarageAction = document.getElementById('btn-garage-action');
const btnGaragePrev = document.getElementById('btn-garage-prev');
const btnGarageNext = document.getElementById('btn-garage-next');

let lastSirenState = null;
let garageReturnScreen = 'title'; // 'title' | 'gameover'
let spectateReturnScreen = 'title'; // 'title' | 'playing' | 'gameover'
let previewedCarId = null;
let activeGarageFilter = 'All';

const game = new HighwayGame(canvas, {
  onFpsUpdate(fps) {
    if (!fpsMeter) return;
    fpsMeter.textContent = `${fps} FPS`;
    fpsMeter.classList.toggle('low', fps < 30);
    fpsMeter.classList.toggle('mid', fps >= 30 && fps < 50);
  },
  onStateChange(state) {
    if (state === 'playing') {
      startScreen.classList.add('hidden');
      gameoverScreen.classList.add('hidden');
      garageScreen.classList.add('hidden');
      hud.classList.remove('hidden');
      document.body.classList.add('in-gameplay');
      if (touchHeliActions) touchHeliActions.classList.add('hidden');
      if (touchCarActions) touchCarActions.classList.remove('hidden');
      if (touchFootActions) touchFootActions.classList.add('hidden');
    }
  },
  onModeChange(info) {
    const onFoot = !!info.onFoot;
    const flyingHeli = !!info.flyingHeli;
    document.body.classList.toggle('on-foot', onFoot);
    fpCrosshair.classList.toggle('hidden', !onFoot);
    fpLocationPill.classList.toggle('hidden', !onFoot && !flyingHeli);
    if (flyingHeli) {
      if (touchCarActions) touchCarActions.classList.add('hidden');
      if (touchFootActions) touchFootActions.classList.add('hidden');
      if (touchHeliActions) touchHeliActions.classList.remove('hidden');
      if (touchUseBtn) touchUseBtn.classList.remove('ready');
      fpInteractPrompt.classList.add('hidden');
      if (document.pointerLockElement === canvas && document.exitPointerLock) {
        document.exitPointerLock();
      }
      fpLocationPill.textContent = isPhoneMode
        ? '🚁 FLYING HELICOPTER • JOYSTICK + UP/DOWN • LAND ANYWHERE'
        : '🚁 FLYING HELICOPTER • LAND ON ANY ROOFTOP OR STREET';
      controlsHint.innerHTML =
        '<span><kbd>W</kbd>/<kbd>S</kbd> Fly Forward/Back</span>' +
        '<span><kbd>A</kbd>/<kbd>D</kbd> Turn</span>' +
        '<span><kbd>SPACE</kbd>/<kbd>E</kbd> Climb</span>' +
        '<span><kbd>SHIFT</kbd>/<kbd>Q</kbd> Descend</span>' +
        '<span><kbd>G</kbd> Exit Helicopter</span>' +
        '<span><kbd>M</kbd> Sound</span>';
      return;
    }
    if (touchHeliActions) touchHeliActions.classList.add('hidden');
    if (!onFoot) {
      if (touchCarActions) touchCarActions.classList.remove('hidden');
      if (touchFootActions) touchFootActions.classList.add('hidden');
      if (touchUseBtn) touchUseBtn.classList.remove('ready');
      fpInteractPrompt.classList.add('hidden');
      if (document.pointerLockElement === canvas && document.exitPointerLock) {
        document.exitPointerLock();
      }
      if (btnToggleFoot) btnToggleFoot.textContent = '🚶 EXIT CAR (G)';
      controlsHint.innerHTML = info.freeDriving
        ? '<span><kbd>W</kbd> Gas</span>' +
          '<span><kbd>S</kbd> Brake / Reverse</span>' +
          '<span><kbd>A</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>→</kbd> Steer</span>' +
          '<span>🚗 Drive Out to Street</span>' +
          '<span><kbd>G</kbd> Exit Car</span>'
        : '<span><kbd>A</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>→</kbd> Steer</span>' +
          '<span><kbd>Q</kbd>/<kbd>E</kbd> Turn Left/Right</span>' +
          '<span><kbd>W</kbd>/<kbd>S</kbd> Gas/Brake</span>' +
          '<span><kbd>SPACE</kbd> Nitro</span>' +
          '<span><kbd>G</kbd> Exit Car</span>' +
          '<span><kbd>M</kbd> Sound</span>';
    } else {
      if (touchCarActions) touchCarActions.classList.add('hidden');
      if (touchFootActions) touchFootActions.classList.remove('hidden');
      if (btnToggleFoot) btnToggleFoot.textContent = '🚗 GET IN CAR (G)';
      fpLocationPill.textContent = info.insideBuilding
        ? `🏛️ INSIDE ${info.insideBuilding} • CLIMB STAIRS & LOOT!`
        : isPhoneMode
          ? '🏃 ON FOOT • SWIPE SCREEN TO LOOK AROUND'
          : '🏃 ON FOOT (3RD PERSON) • CLICK SCREEN FOR MOUSE LOOK';
      controlsHint.innerHTML =
        '<span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move</span>' +
        '<span><kbd>SHIFT</kbd> Sprint</span>' +
        '<span><kbd>SPACE</kbd> Jump</span>' +
        '<span><kbd>E</kbd> Doors / Loot / Enter</span>' +
        '<span><kbd>C</kbd> 1st/3rd Cam</span>' +
        '<span><kbd>G</kbd> Car</span>';
    }
  },
  onInteractPrompt(text) {
    if (text && game.onFoot) {
      fpInteractPrompt.textContent = isPhoneMode ? text.replace(/\[E(?: \/ G)?\]\s*/i, '✋ ') : text;
      fpInteractPrompt.classList.remove('hidden');
      if (touchUseBtn) touchUseBtn.classList.add('ready');
    } else {
      fpInteractPrompt.classList.add('hidden');
      if (touchUseBtn) touchUseBtn.classList.remove('ready');
    }
  },
  onHudUpdate(data) {
    if (hudScore) hudScore.textContent = data.score.toLocaleString();
    if (hudDistance) hudDistance.textContent = `${data.distanceKm} km`;
    if (hudCoins) hudCoins.textContent = `🪙 ${data.coins.toLocaleString()}`;
    hudSpeed.textContent = String(data.speedMph);
    hudNitroPct.textContent = `${data.nitro}%`;
    hudNitroFill.style.width = `${data.nitro}%`;
    if (hudBest) hudBest.textContent = `BEST: ${data.bestScore.toLocaleString()}`;

    if (livesHud && typeof data.lives === 'number') {
      const hearts = data.lives > 0 ? '❤️'.repeat(data.lives) : '💔';
      const empty = data.lives < 3 ? '🖤'.repeat(Math.max(0, 3 - data.lives)) : '';
      livesHud.textContent = data.lives > 0 ? hearts + empty : '💔🖤🖤';
    }

    const wl = data.wantedLevel || 1;
    if (hudWantedStars) {
      hudWantedStars.textContent = '★'.repeat(wl) + '☆'.repeat(5 - wl);
    }
    const heatTitles = [
      'POLICE IN PURSUIT',
      'TANK DEPLOYED!',
      'CHOPPER OVERHEAD!',
      'FBI JOINED CHASE!',
      'MAX HEAT • SWAT CONVOY!'
    ];
    if (hudChaseStatus) {
      hudChaseStatus.textContent = data.copCloseness > 0.78
        ? 'WARNING: CLOSING IN!'
        : heatTitles[wl - 1] || 'POLICE IN PURSUIT';
    }

    if (activeEffectsEl) {
      const list = data.effects || [];
      if (list.length === 0) {
        if (activeEffectsEl.childElementCount > 0) activeEffectsEl.innerHTML = '';
      } else {
        activeEffectsEl.innerHTML = list
          .map(
            (e) =>
              `<div class="effect-pill${e.kind === 'depower' ? ' depower' : ''}" style="border-color:${e.hex};color:${e.hex}">${e.label} ${e.timeLeft.toFixed(1)}s</div>`
          )
          .join('');
      }
    }

    drawMinimap(data.mapState);
  },
  onSirenFlash(isRed, closeness) {
    const bucket = closeness < 0.15 ? 0 : isRed ? 1 : 2;
    if (bucket === lastSirenState) return;
    lastSirenState = bucket;

    if (bucket === 0) {
      sirenVignette.style.opacity = '0';
      return;
    }
    sirenVignette.classList.toggle('red', isRed);
    sirenVignette.classList.toggle('blue', !isRed);
    sirenVignette.style.opacity = String(Math.min(1, closeness * 0.95).toFixed(2));
  },
  onGameOver(summary) {
    goReason.textContent = summary.reason;
    goScore.textContent = summary.score.toLocaleString();
    goDistance.textContent = `${summary.distanceKm} km`;
    goCoins.textContent = `+🪙 ${summary.runCoins}`;
    goTotalCoins.textContent = `🪙 ${summary.totalCoins.toLocaleString()}`;
    titleCoins.textContent = `🪙 ${summary.totalCoins.toLocaleString()}`;
    goTopSpeed.textContent = `${summary.topSpeedMph} MPH`;
    if (summary.isNewBest) {
      goNewBest.classList.remove('hidden');
    } else {
      goNewBest.classList.add('hidden');
    }
    gameoverScreen.classList.remove('hidden');
    document.body.classList.remove('in-gameplay', 'in-cutscene');
    resetJoystick();
  },
  onCoinsChange() {
    syncCoinBadges();
    renderAdminDashboard();
    if (!garageScreen.classList.contains('hidden')) {
      renderGarage(false);
    }
  },
  onEventsChange() {
    renderAdminDashboard();
    if (!garageScreen.classList.contains('hidden')) {
      renderGarage(false);
    }
  }
});

// --- Garage Shop Rendering & Interaction ---
function syncCoinBadges() {
  const st = game.getGarageState();
  titleCoins.textContent = `🪙 ${st.coins.toLocaleString()}`;
  goTotalCoins.textContent = `🪙 ${st.coins.toLocaleString()}`;
  garageCoins.textContent = st.coins.toLocaleString();
  if (hudCoins) hudCoins.textContent = `🪙 ${st.coins.toLocaleString()}`;
}

function getFilteredCars(st) {
  if (activeGarageFilter === 'All') return st.catalog;
  if (activeGarageFilter === 'Owned') {
    return st.catalog.filter((c) => st.ownedCars.includes(c.id));
  }
  return st.catalog.filter((c) => c.tier === activeGarageFilter);
}

function renderGarage(scrollActiveIntoView = false) {
  const st = game.getGarageState();
  syncCoinBadges();

  garageOwnedCount.textContent = `${st.ownedCars.length} / ${st.catalog.length} OWNED`;

  // Filter tabs (include any active seasonal holiday tiers dynamically!)
  const holidayTiers = HOLIDAY_DEFS.filter((h) => st.catalog.some((c) => c.tier === h.tier));
  const tiers = [
    'All',
    ...holidayTiers.map((h) => h.tier),
    'Owned',
    'Street',
    'Sport',
    'Muscle',
    'Super',
    'Hyper',
    'Legend'
  ];
  if (!tiers.includes(activeGarageFilter)) activeGarageFilter = 'All';
  garageFilters.innerHTML = '';
  for (const t of tiers) {
    const btn = document.createElement('button');
    btn.className = `filter-pill${t === activeGarageFilter ? ' active' : ''}`;
    const count = t === 'All'
      ? st.catalog.length
      : t === 'Owned'
        ? st.ownedCars.length
        : st.catalog.filter((c) => c.tier === t).length;
    const hDef = HOLIDAY_DEFS.find((h) => h.tier === t);
    btn.textContent = hDef ? `${hDef.icon} ${t} (${count})` : `${t} (${count})`;
    btn.addEventListener('click', () => {
      activeGarageFilter = t;
      const list = getFilteredCars(game.getGarageState());
      if (list.length > 0 && !list.some((c) => c.id === previewedCarId)) {
        previewedCarId = list[0].id;
        game.previewCar(previewedCarId);
      }
      renderGarage(true);
    });
    garageFilters.appendChild(btn);
  }

  const list = getFilteredCars(st);
  if (!previewedCarId || !st.catalog.some((c) => c.id === previewedCarId)) {
    previewedCarId = st.selectedCarId;
  }

  const activeCar = st.catalog.find((c) => c.id === previewedCarId) || st.catalog[0];
  const isOwned = st.ownedCars.includes(activeCar.id);
  const isEquipped = st.selectedCarId === activeCar.id;

  garageCarMeta.textContent = `#${activeCar.index} / ${st.catalog.length} • ${activeCar.tier.toUpperCase()} • ${activeCar.finish.toUpperCase()}`;
  garageCarName.textContent = activeCar.name;
  garageCarTagline.textContent = activeCar.tagline;
  gStatSpeed.style.width = `${activeCar.stats.speed}%`;
  gStatHandling.style.width = `${activeCar.stats.handling}%`;
  gStatNitro.style.width = `${activeCar.stats.nitro}%`;

  if (isEquipped) {
    btnGarageAction.textContent = '✓ EQUIPPED';
    btnGarageAction.disabled = true;
  } else if (isOwned) {
    btnGarageAction.textContent = 'EQUIP CAR';
    btnGarageAction.disabled = false;
  } else if (st.coins >= activeCar.price) {
    btnGarageAction.textContent = `BUY FOR 🪙 ${activeCar.price.toLocaleString()}`;
    btnGarageAction.disabled = false;
  } else {
    btnGarageAction.textContent = `NEED 🪙 ${activeCar.price.toLocaleString()}`;
    btnGarageAction.disabled = true;
  }

  garageCards.innerHTML = '';
  let activeCardEl = null;
  for (const car of list) {
    const owned = st.ownedCars.includes(car.id);
    const equipped = st.selectedCarId === car.id;
    const card = document.createElement('button');
    card.className = `car-card${car.id === previewedCarId ? ' active' : ''}`;
    card.innerHTML = `
      <div class="car-card-top">
        <span>#${car.index}</span>
        <span>${car.tier.toUpperCase()}</span>
      </div>
      <div class="car-swatch" style="background: ${car.swatch}"></div>
      <div class="car-card-name">${car.name}</div>
      <div class="car-card-status${owned ? ' owned' : ''}">
        ${equipped ? '✓ EQUIPPED' : owned ? '✓ OWNED' : `🪙 ${car.price.toLocaleString()}`}
      </div>
    `;
    card.addEventListener('click', () => {
      previewedCarId = car.id;
      game.previewCar(car.id);
      renderGarage(false);
    });
    if (car.id === previewedCarId) activeCardEl = card;
    garageCards.appendChild(card);
  }

  if (scrollActiveIntoView && activeCardEl) {
    activeCardEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function stepGarageCar(delta) {
  const st = game.getGarageState();
  const list = getFilteredCars(st);
  if (list.length === 0) return;
  const curIdx = list.findIndex((c) => c.id === previewedCarId);
  const nextIdx = ((curIdx < 0 ? 0 : curIdx) + delta + list.length) % list.length;
  previewedCarId = list[nextIdx].id;
  game.previewCar(previewedCarId);
  renderGarage(true);
}

function openGarage(fromScreen) {
  garageReturnScreen = fromScreen;
  const st = game.getGarageState();
  activeGarageFilter = 'All';
  previewedCarId = st.selectedCarId;
  game.setGarageOpen(true);
  game.previewCar(previewedCarId);

  startScreen.classList.add('hidden');
  gameoverScreen.classList.add('hidden');
  hud.classList.add('hidden');
  garageScreen.classList.remove('hidden');
  document.body.classList.remove('in-gameplay', 'spectating');
  resetJoystick();
  renderGarage(true);
}

function closeGarage() {
  game.setGarageOpen(false);
  garageScreen.classList.add('hidden');
  syncCoinBadges();
  if (garageReturnScreen === 'gameover') {
    gameoverScreen.classList.remove('hidden');
  } else {
    startScreen.classList.remove('hidden');
  }
}

// --- Admin Controls (Password: admin-control-access) ---
const adminPassModal = document.getElementById('admin-pass-modal');
const adminPassInput = document.getElementById('admin-pass-input');
const adminPassError = document.getElementById('admin-pass-error');
const adminModal = document.getElementById('admin-modal');
const adminCoinsDisplay = document.getElementById('admin-coins-display');
const adminCoinAmount = document.getElementById('admin-coin-amount');
const adminCalendarBanner = document.getElementById('admin-calendar-banner');
const adminSeasonsList = document.getElementById('admin-seasons-list');
const adminEventsList = document.getElementById('admin-events-list');
const adminSyncStatus = document.getElementById('admin-sync-status');
const resetProgressModal = document.getElementById('reset-progress-modal');

let adminUnlocked = false;

function isAdminModalOpen() {
  return (
    (adminPassModal && !adminPassModal.classList.contains('hidden')) ||
    (adminModal && !adminModal.classList.contains('hidden')) ||
    (resetProgressModal && !resetProgressModal.classList.contains('hidden'))
  );
}

function setAdminStatus(msg) {
  if (adminSyncStatus) adminSyncStatus.textContent = msg;
}

function renderAdminEventGrid(container, defs, meta) {
  if (!container) return;
  container.innerHTML = '';
  for (const h of defs) {
    const active = !!meta.activeEvents[h.id];
    const isAuto = !!meta.autoEvents[h.id];
    const isOverridden = h.id in meta.effectiveOverrides;

    let badgeHtml = '';
    if (isOverridden) {
      badgeHtml = active
        ? '<span class="admin-tag ov-on">OVERRIDE ON</span>'
        : '<span class="admin-tag ov-off">OVERRIDE OFF</span>';
    } else if (isAuto) {
      badgeHtml = '<span class="admin-tag auto">AUTO</span>';
    }

    const period = h.monthLabel || h.monthsLabel || '';
    const tile = document.createElement('div');
    tile.className = `admin-event-tile${active ? ' active' : ''}${isOverridden ? ' overridden' : ''}`;
    tile.title = h.desc;
    tile.innerHTML = `
      <div class="admin-tile-left">
        <span class="admin-tile-icon">${h.icon}</span>
        <div style="min-width:0">
          <div class="admin-tile-title">${h.name}</div>
          <div class="admin-tile-meta">
            <span>${period}</span>
            ${badgeHtml}
          </div>
        </div>
      </div>
      <button class="admin-tile-btn${active ? ' on' : ''}" type="button">${active ? '● ON' : 'OFF'}</button>
    `;
    tile.querySelector('.admin-tile-btn').addEventListener('click', () => {
      setEventActive(h.id, !active);
      setAdminStatus(`${h.icon} ${h.name} ${!active ? 'ON' : 'OFF'} — click SAVE & PUBLISH!`);
    });
    container.appendChild(tile);
  }
}

function renderAdminDashboard() {
  if (!adminModal) return;
  if (adminCoinsDisplay) {
    adminCoinsDisplay.textContent = `🪙 ${game.totalCoins.toLocaleString()}`;
  }
  const meta = getEventAdminMeta();
  if (adminCalendarBanner) {
    const autoNames = HOLIDAY_DEFS.filter((d) => meta.autoEvents[d.id]).map((d) => `${d.icon} ${d.name}`).join(' + ');
    adminCalendarBanner.classList.toggle('override', meta.hasActiveOverrides);
    adminCalendarBanner.textContent = meta.hasActiveOverrides
      ? `⚡ OVERRIDE ACTIVE FOR ${meta.monthName.toUpperCase()} (stays all month until changed or next month!)`
      : `📅 AUTO CALENDAR (${meta.monthName}): ${autoNames}`;
  }
  renderAdminEventGrid(adminSeasonsList, SEASONAL_EVENT_DEFS, meta);
  renderAdminEventGrid(adminEventsList, MONTHLY_EVENT_DEFS, meta);
}

function openAdminControls() {
  if (document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  if (adminUnlocked) {
    if (adminPassModal) adminPassModal.classList.add('hidden');
    renderAdminDashboard();
    if (adminModal) adminModal.classList.remove('hidden');
    return;
  }
  if (adminPassError) adminPassError.classList.add('hidden');
  if (adminPassInput) adminPassInput.value = '';
  if (adminPassModal) adminPassModal.classList.remove('hidden');
  setTimeout(() => {
    if (adminPassInput) adminPassInput.focus();
  }, 40);
}

function closeAdminModals() {
  if (adminPassModal) adminPassModal.classList.add('hidden');
  if (adminModal) adminModal.classList.add('hidden');
  if (resetProgressModal) resetProgressModal.classList.add('hidden');
}

function submitAdminPassword() {
  const entered = adminPassInput ? adminPassInput.value.trim() : '';
  if (entered === ADMIN_PASSWORD) {
    adminUnlocked = true;
    if (adminPassError) adminPassError.classList.add('hidden');
    if (adminPassModal) adminPassModal.classList.add('hidden');
    renderAdminDashboard();
    if (adminModal) adminModal.classList.remove('hidden');
  } else {
    if (adminPassError) adminPassError.classList.remove('hidden');
    if (adminPassInput) {
      adminPassInput.select();
      adminPassInput.focus();
    }
  }
}

for (const id of ['btn-hud-admin', 'btn-open-admin', 'btn-go-admin']) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', () => {
      el.blur();
      openAdminControls();
    });
  }
}

const btnAdminPassSubmit = document.getElementById('btn-admin-pass-submit');
const btnAdminPassCancel = document.getElementById('btn-admin-pass-cancel');
const btnAdminClose = document.getElementById('btn-admin-close');
if (btnAdminPassSubmit) btnAdminPassSubmit.addEventListener('click', submitAdminPassword);
if (btnAdminPassCancel) btnAdminPassCancel.addEventListener('click', closeAdminModals);
if (btnAdminClose) btnAdminClose.addEventListener('click', closeAdminModals);
if (adminPassInput) {
  adminPassInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitAdminPassword();
    }
  });
}

const getAdminInputCoins = () => {
  const raw = adminCoinAmount ? Number(adminCoinAmount.value) : 0;
  return Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0;
};

const btnAdminCoinSet = document.getElementById('btn-admin-coin-set');
const btnAdminCoinAdd = document.getElementById('btn-admin-coin-add');
const btnAdminCoinSub = document.getElementById('btn-admin-coin-sub');
if (btnAdminCoinSet) {
  btnAdminCoinSet.addEventListener('click', () => {
    const val = getAdminInputCoins();
    game.setCoins(val);
    setAdminStatus(`Coins set to 🪙 ${val.toLocaleString()}`);
  });
}
if (btnAdminCoinAdd) {
  btnAdminCoinAdd.addEventListener('click', () => {
    const val = getAdminInputCoins();
    game.addCoins(val);
    setAdminStatus(`Added +🪙 ${val.toLocaleString()}`);
  });
}
if (btnAdminCoinSub) {
  btnAdminCoinSub.addEventListener('click', () => {
    const val = getAdminInputCoins();
    game.addCoins(-val);
    setAdminStatus(`Removed -🪙 ${val.toLocaleString()}`);
  });
}

document.querySelectorAll('[data-coin-delta]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const delta = Number(btn.getAttribute('data-coin-delta')) || 0;
    game.addCoins(delta);
    setAdminStatus(`${delta >= 0 ? '+' : ''}🪙 ${delta.toLocaleString()} applied`);
  });
});
document.querySelectorAll('[data-coin-set]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = Number(btn.getAttribute('data-coin-set')) || 0;
    game.setCoins(val);
    setAdminStatus(`Coins reset to 🪙 ${val.toLocaleString()}`);
  });
});

const btnAdminEventsAuto = document.getElementById('btn-admin-events-auto');
const btnAdminEventsNone = document.getElementById('btn-admin-events-none');
if (btnAdminEventsAuto) {
  btnAdminEventsAuto.addEventListener('click', () => {
    resetEventsToAutoCalendar();
    setAdminStatus('Reset to Auto Calendar — click SAVE & PUBLISH!');
  });
}
if (btnAdminEventsNone) {
  btnAdminEventsNone.addEventListener('click', () => {
    const allOff = {};
    for (const h of HOLIDAY_DEFS) allOff[h.id] = false;
    setAllEvents(allOff);
    setAdminStatus('All events OFF for this month — click SAVE & PUBLISH!');
  });
}

const btnAdminSavePublish = document.getElementById('btn-admin-save-publish');
if (btnAdminSavePublish) {
  btnAdminSavePublish.addEventListener('click', async () => {
    btnAdminSavePublish.disabled = true;
    btnAdminSavePublish.textContent = '⏳ PUBLISHING...';
    setAdminStatus('Saving & publishing for everyone...');
    const res = await publishGlobalEvents();
    btnAdminSavePublish.disabled = false;
    btnAdminSavePublish.textContent = '🚀 SAVE & PUBLISH FOR EVERYONE';
    if (res.ok) {
      setAdminStatus('✅ PUBLISHED LIVE FOR EVERYONE!');
    } else {
      setAdminStatus(`⚠️ Publish error (${res.status || res.reason || 'try again'}).`);
    }
  });
}

const btnAdminResetPublish = document.getElementById('btn-admin-reset-publish');
if (btnAdminResetPublish) {
  btnAdminResetPublish.addEventListener('click', async () => {
    btnAdminResetPublish.disabled = true;
    btnAdminResetPublish.textContent = '⏳ RESETTING...';
    resetEventsToAutoCalendar();
    const res = await publishGlobalEvents();
    btnAdminResetPublish.disabled = false;
    btnAdminResetPublish.textContent = '🔄 RESET SEASONS & UPDATES';
    renderAdminDashboard();
    if (res.ok) {
      setAdminStatus('✅ Reset all seasons & updates back to Auto Calendar for everyone!');
    } else {
      setAdminStatus('✅ Reset locally to Auto Calendar!');
    }
  });
}

// --- Player Progress Reset Button & Confirmation Modal ---
function openResetProgressModal() {
  if (resetProgressModal) resetProgressModal.classList.remove('hidden');
}

for (const id of ['btn-reset-progress', 'btn-garage-reset-progress']) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', () => {
      el.blur();
      openResetProgressModal();
    });
  }
}

const btnConfirmResetProgress = document.getElementById('btn-confirm-reset-progress');
const btnCancelResetProgress = document.getElementById('btn-cancel-reset-progress');
if (btnCancelResetProgress) {
  btnCancelResetProgress.addEventListener('click', closeAdminModals);
}
if (btnConfirmResetProgress) {
  btnConfirmResetProgress.addEventListener('click', () => {
    game.resetPlayerProgress();
    previewedCarId = 'crimson_gt';
    activeGarageFilter = 'All';
    syncCoinBadges();
    if (!garageScreen.classList.contains('hidden')) {
      game.previewCar('crimson_gt');
      renderGarage(true);
    }
    if (hudBest) hudBest.textContent = 'BEST: 0';
    closeAdminModals();
  });
}

// Initialize initial saved coin count on title screen
syncCoinBadges();

// UI Buttons
document.getElementById('btn-start').addEventListener('click', () => {
  game.startGame();
});

document.getElementById('btn-restart').addEventListener('click', () => {
  game.startGame();
});

document.getElementById('btn-open-garage').addEventListener('click', () => {
  openGarage('title');
});

document.getElementById('btn-go-garage').addEventListener('click', () => {
  openGarage('gameover');
});

document.getElementById('btn-close-garage').addEventListener('click', () => {
  closeGarage();
});

if (btnToggleFoot) {
  btnToggleFoot.addEventListener('click', () => {
    game.toggleOnFoot();
    btnToggleFoot.blur();
  });
}

// Mouse look (Pointer Lock + Drag fallback) for First-Person On-Foot Mode!
let footDragging = false;
let footLastX = 0;
let footLastY = 0;

canvas.addEventListener('mousedown', (e) => {
  if (isPhoneMode) return;
  if (game.onFoot && game.state === 'playing') {
    if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
      try {
        canvas.requestPointerLock();
      } catch {
        // Fallback to drag look
      }
    }
    footDragging = true;
    footLastX = e.clientX;
    footLastY = e.clientY;
  }
});

window.addEventListener('mousemove', (e) => {
  if (isPhoneMode) return;
  if (game.onFoot && game.state === 'playing') {
    if (document.pointerLockElement === canvas) {
      game.rotateFootCamera(-e.movementX * 0.0028, -e.movementY * 0.0024);
      return;
    }
    if (footDragging) {
      const dx = e.clientX - footLastX;
      const dy = e.clientY - footLastY;
      footLastX = e.clientX;
      footLastY = e.clientY;
      game.rotateFootCamera(-dx * 0.0044, -dy * 0.0038);
    }
  }
});

window.addEventListener('mouseup', () => {
  footDragging = false;
});

btnGarageAction.addEventListener('click', () => {
  if (!previewedCarId) return;
  const res = game.buyOrEquipCar(previewedCarId);
  if (res.ok) {
    renderGarage(false);
  }
});

btnGaragePrev.addEventListener('click', () => stepGarageCar(-1));
btnGarageNext.addEventListener('click', () => stepGarageCar(1));

// Smooth horizontal scroll with mouse wheel over the 100-car carousel strip
garageCards.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    e.preventDefault();
    garageCards.scrollLeft += e.deltaY * 1.6;
  }
}, { passive: false });

if (btnSound) {
  btnSound.addEventListener('click', () => {
    const on = game.toggleSound();
    btnSound.textContent = on ? '🔊' : '🔇';
    btnSound.blur();
  });
}

// Keyboard Controls
const keyMap = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  Space: 'nitro',
  ShiftLeft: 'nitro',
  ShiftRight: 'nitro'
};

const spectateKeyMap = {
  KeyW: 'forward',
  KeyS: 'back',
  KeyA: 'left',
  KeyD: 'right',
  Space: 'up',
  KeyE: 'up',
  KeyQ: 'down',
  KeyC: 'down',
  ControlLeft: 'down',
  ControlRight: 'down',
  ShiftLeft: 'fast',
  ShiftRight: 'fast',
  ArrowLeft: 'lookLeft',
  ArrowRight: 'lookRight',
  ArrowUp: 'lookUp',
  ArrowDown: 'lookDown'
};

const footKeyMap = {
  KeyW: 'forward',
  KeyS: 'back',
  KeyA: 'left',
  KeyD: 'right',
  ShiftLeft: 'sprint',
  ShiftRight: 'sprint',
  Space: 'jump',
  ArrowLeft: 'lookLeft',
  ArrowRight: 'lookRight',
  ArrowUp: 'lookUp',
  ArrowDown: 'lookDown'
};

const heliKeyMap = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'back',
  ArrowDown: 'back',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  Space: 'up',
  KeyE: 'up',
  ShiftLeft: 'down',
  ShiftRight: 'down',
  KeyQ: 'down',
  KeyC: 'down'
};

window.addEventListener('keydown', (e) => {
  if (isAdminModalOpen()) {
    if (e.code === 'Escape') {
      e.preventDefault();
      closeAdminModals();
    }
    return;
  }
  const activeTag = document.activeElement && document.activeElement.tagName;
  if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
    return;
  }

  if (devicePromptScreen && !devicePromptScreen.classList.contains('hidden')) {
    return;
  }

  const inGarage = !garageScreen.classList.contains('hidden');
  if (inGarage) {
    if (e.code === 'Escape') {
      closeGarage();
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      e.preventDefault();
      stepGarageCar(-1);
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      stepGarageCar(1);
    }
    return;
  }

  // Flyable Rooftop Helicopter Controls (W/S fly, A/D turn, SPACE/E climb, SHIFT/Q/C descend, G exit!)
  if (game.flyingHeli && game.state === 'playing') {
    if (e.code in heliKeyMap) {
      e.preventDefault();
      game.setHeliKey(heliKeyMap[e.code], true);
      return;
    }
    if (e.code === 'KeyG' && !e.repeat) {
      e.preventDefault();
      game.toggleOnFoot();
      return;
    }
    if (e.code === 'KeyM' && !e.repeat) {
      const on = game.toggleSound();
      if (btnSound) btnSound.textContent = on ? '🔊' : '🔇';
    }
    return;
  }

  // First-Person On-Foot Controls (WASD walk, Shift sprint, Space jump, E interact, G get back in car!)
  if (game.onFoot && game.state === 'playing') {
    if (e.code in footKeyMap) {
      e.preventDefault();
      game.setFootKey(footKeyMap[e.code], true);
      return;
    }
    if (e.code === 'KeyE' && !e.repeat) {
      e.preventDefault();
      game.interactOnFoot();
      return;
    }
    if (e.code === 'KeyG' && !e.repeat) {
      e.preventDefault();
      game.toggleOnFoot();
      return;
    }
    if (e.code === 'KeyC' && !e.repeat) {
      e.preventDefault();
      game.toggleFootView();
      return;
    }
    if (e.code === 'KeyM' && !e.repeat) {
      const on = game.toggleSound();
      if (btnSound) btnSound.textContent = on ? '🔊' : '🔇';
    }
    return;
  }

  if (e.code in keyMap) {
    e.preventDefault();
    game.setInput(keyMap[e.code], true);
  }

  if (e.code === 'KeyG' && !e.repeat && game.state === 'playing') {
    e.preventDefault();
    game.toggleOnFoot();
  } else if (e.code === 'KeyQ' && !e.repeat) {
    game.queueTurn(-1);
  } else if (e.code === 'KeyE' && !e.repeat) {
    game.queueTurn(1);
  } else if (e.code === 'KeyM' && !e.repeat) {
    const on = game.toggleSound();
    if (btnSound) btnSound.textContent = on ? '🔊' : '🔇';
  } else if ((e.code === 'Enter' || e.code === 'Space') && game.state === 'title' && garageScreen.classList.contains('hidden') && (!devicePromptScreen || devicePromptScreen.classList.contains('hidden'))) {
    e.preventDefault();
    game.startGame();
  } else if ((e.code === 'KeyR' || e.code === 'Enter') && game.state === 'gameover' && garageScreen.classList.contains('hidden')) {
    e.preventDefault();
    game.startGame();
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code in heliKeyMap) {
    game.setHeliKey(heliKeyMap[e.code], false);
  }
  if (e.code in footKeyMap) {
    game.setFootKey(footKeyMap[e.code], false);
  }
  if (e.code in keyMap) {
    game.setInput(keyMap[e.code], false);
  }
});

// --- Device Selection (Phone / Tablet vs Computer) ---
function setDeviceMode(phone) {
  isPhoneMode = !!phone;
  document.body.classList.toggle('phone-mode', isPhoneMode);
  if (btnSwitchDevice) {
    btnSwitchDevice.textContent = isPhoneMode ? '📱 CONTROLS: PHONE (TAP TO SWITCH)' : '💻 CONTROLS: COMPUTER (CLICK TO SWITCH)';
  }
  if (devicePromptScreen) devicePromptScreen.classList.add('hidden');
  if (game.state === 'title' && garageScreen.classList.contains('hidden') && !game.spectateActive) {
    startScreen.classList.remove('hidden');
  }
}

const btnChoosePhone = document.getElementById('btn-choose-phone');
const btnChooseComputer = document.getElementById('btn-choose-computer');
if (btnChoosePhone) btnChoosePhone.addEventListener('click', () => setDeviceMode(true));
if (btnChooseComputer) btnChooseComputer.addEventListener('click', () => setDeviceMode(false));
if (btnSwitchDevice) {
  btnSwitchDevice.addEventListener('click', () => {
    setDeviceMode(!isPhoneMode);
  });
}

// --- Phone Mode Draggable Circular Virtual Joystick (Multi-Touch Pointer Events!) ---
let joyPointerId = null;
let joyCenterX = 0;
let joyCenterY = 0;
const JOY_MAX_RADIUS = 44;

function applyJoystickVector(nx, ny, mag) {
  const dead = 0.22;
  const left = nx < -dead;
  const right = nx > dead;
  const up = ny < -dead;
  const down = ny > dead;

  if (game.flyingHeli) {
    game.setHeliKey('left', left);
    game.setHeliKey('right', right);
    game.setHeliKey('forward', up);
    game.setHeliKey('back', down);
    return;
  }

  if (game.onFoot) {
    game.setFootKey('left', left);
    game.setFootKey('right', right);
    game.setFootKey('forward', up);
    game.setFootKey('back', down);
    game.setFootKey('sprint', mag > 0.78);
    game.setInput('left', false);
    game.setInput('right', false);
    game.setInput('up', false);
    game.setInput('down', false);
  } else {
    game.setInput('left', left);
    game.setInput('right', right);
    game.setInput('up', up);
    game.setInput('down', down);
    game.setFootKey('left', false);
    game.setFootKey('right', false);
    game.setFootKey('forward', false);
    game.setFootKey('back', false);
    game.setFootKey('sprint', false);
  }
}

function resetJoystick() {
  joyPointerId = null;
  if (touchJoystickKnob) {
    touchJoystickKnob.style.transform = 'translate3d(0px, 0px, 0px)';
  }
  applyJoystickVector(0, 0, 0);
}

if (touchJoystick) {
  touchJoystick.addEventListener('pointerdown', (e) => {
    if (joyPointerId !== null) return;
    e.preventDefault();
    e.stopPropagation();
    joyPointerId = e.pointerId;
    touchJoystick.setPointerCapture(e.pointerId);
    const rect = touchJoystick.getBoundingClientRect();
    joyCenterX = rect.left + rect.width * 0.5;
    joyCenterY = rect.top + rect.height * 0.5;
    const dx = e.clientX - joyCenterX;
    const dy = e.clientY - joyCenterY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, JOY_MAX_RADIUS);
    const ang = Math.atan2(dy, dx);
    const kx = dist > 0.001 ? Math.cos(ang) * clamped : 0;
    const ky = dist > 0.001 ? Math.sin(ang) * clamped : 0;
    if (touchJoystickKnob) {
      touchJoystickKnob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0px)`;
    }
    applyJoystickVector(kx / JOY_MAX_RADIUS, ky / JOY_MAX_RADIUS, clamped / JOY_MAX_RADIUS);
  });

  touchJoystick.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPointerId) return;
    e.preventDefault();
    const dx = e.clientX - joyCenterX;
    const dy = e.clientY - joyCenterY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, JOY_MAX_RADIUS);
    const ang = Math.atan2(dy, dx);
    const kx = dist > 0.001 ? Math.cos(ang) * clamped : 0;
    const ky = dist > 0.001 ? Math.sin(ang) * clamped : 0;
    if (touchJoystickKnob) {
      touchJoystickKnob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0px)`;
    }
    applyJoystickVector(kx / JOY_MAX_RADIUS, ky / JOY_MAX_RADIUS, clamped / JOY_MAX_RADIUS);
  });

  touchJoystick.addEventListener('pointerup', (e) => {
    if (e.pointerId !== joyPointerId) return;
    resetJoystick();
  });

  touchJoystick.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== joyPointerId) return;
    resetJoystick();
  });
}

// --- Phone Mode Screen Touchpad for Camera View (Multi-Touch: works simultaneously with the Joystick!) ---
let lookPointerId = null;
let lookLastX = 0;
let lookLastY = 0;

canvas.addEventListener('pointerdown', (e) => {
  if (!isPhoneMode) return;
  if (e.pointerId === joyPointerId || lookPointerId !== null) return;
  if (game.state !== 'playing' && !game.spectateActive) return;
  e.preventDefault();
  lookPointerId = e.pointerId;
  lookLastX = e.clientX;
  lookLastY = e.clientY;
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch {
    // Ignore capture errors
  }
  if (!game.onFoot && !game.spectateActive) {
    game.setCarCameraDrag(true);
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!isPhoneMode || e.pointerId !== lookPointerId) return;
  e.preventDefault();
  const dx = e.clientX - lookLastX;
  const dy = e.clientY - lookLastY;
  lookLastX = e.clientX;
  lookLastY = e.clientY;

  if (game.spectateActive) {
    game.rotateSpectateCamera(-dx * 0.0052, -dy * 0.0044);
  } else if (game.onFoot && game.state === 'playing') {
    game.rotateFootCamera(-dx * 0.0056, -dy * 0.0046);
  } else if (game.state === 'playing') {
    game.rotateCarCamera(-dx * 0.0060, -dy * 0.0038);
  }
});

const endLookTouch = (e) => {
  if (e.pointerId !== lookPointerId) return;
  lookPointerId = null;
  game.setCarCameraDrag(false);
};
canvas.addEventListener('pointerup', endLookTouch);
canvas.addEventListener('pointercancel', endLookTouch);

// --- Phone Mode Hold & Tap Action Buttons ---
function bindHoldTouchButton(id, onPress, onRelease) {
  const btn = document.getElementById(id);
  if (!btn) return;
  let activePid = null;
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    activePid = e.pointerId;
    btn.setPointerCapture(e.pointerId);
    btn.classList.add('pressed');
    onPress();
  });
  const end = (e) => {
    if (activePid !== null && e.pointerId !== activePid) return;
    activePid = null;
    btn.classList.remove('pressed');
    onRelease();
  };
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointercancel', end);
}

function bindTapTouchButton(id, onTap) {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    btn.classList.add('pressed');
    onTap();
  });
  const end = () => btn.classList.remove('pressed');
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointercancel', end);
}

bindHoldTouchButton('touch-nitro-btn', () => game.setInput('nitro', true), () => game.setInput('nitro', false));
bindTapTouchButton('touch-turn-left-btn', () => game.queueTurn(-1));
bindTapTouchButton('touch-turn-right-btn', () => game.queueTurn(1));
bindTapTouchButton('touch-exit-car-btn', () => {
  resetJoystick();
  game.toggleOnFoot();
});
bindTapTouchButton('touch-enter-car-btn', () => {
  resetJoystick();
  game.toggleOnFoot();
});
bindHoldTouchButton('touch-jump-btn', () => game.setFootKey('jump', true), () => game.setFootKey('jump', false));
bindTapTouchButton('touch-use-btn', () => game.interactOnFoot());
bindTapTouchButton('touch-cam-btn', () => game.toggleFootView());
bindHoldTouchButton('touch-heli-up-btn', () => game.setHeliKey('up', true), () => game.setHeliKey('up', false));
bindHoldTouchButton('touch-heli-down-btn', () => game.setHeliKey('down', true), () => game.setHeliKey('down', false));
bindTapTouchButton('touch-heli-exit-btn', () => {
  resetJoystick();
  game.toggleOnFoot();
});
