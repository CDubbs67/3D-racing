import { HighwayGame } from './game/HighwayGame.js';

const canvas = document.getElementById('game-canvas');
const startScreen = document.getElementById('start-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const garageScreen = document.getElementById('garage-screen');
const hud = document.getElementById('hud');
const sirenVignette = document.getElementById('siren-vignette');

// HUD elements
const hudScore = document.getElementById('hud-score');
const hudDistance = document.getElementById('hud-distance');
const hudCoins = document.getElementById('hud-coins');
const hudSpeed = document.getElementById('hud-speed');
const hudNitroPct = document.getElementById('hud-nitro-pct');
const hudNitroFill = document.getElementById('hud-nitro-fill');
const hudCopBar = document.getElementById('hud-cop-bar');
const hudCopMarker = document.getElementById('hud-cop-marker');
const hudCopDistance = document.getElementById('hud-cop-distance');
const hudChaseStatus = document.getElementById('hud-chase-status');
const hudBest = document.getElementById('hud-best');
const btnSound = document.getElementById('btn-sound');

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
let previewedCarId = null;
let activeGarageFilter = 'All';

const game = new HighwayGame(canvas, {
  onStateChange(state) {
    if (state === 'playing') {
      startScreen.classList.add('hidden');
      gameoverScreen.classList.add('hidden');
      garageScreen.classList.add('hidden');
      hud.classList.remove('hidden');
    }
  },
  onHudUpdate(data) {
    hudScore.textContent = data.score.toLocaleString();
    hudDistance.textContent = `${data.distanceKm} km`;
    hudCoins.textContent = `🪙 ${data.coins.toLocaleString()}`;
    hudSpeed.textContent = String(data.speedMph);
    hudNitroPct.textContent = `${data.nitro}%`;
    hudNitroFill.style.width = `${data.nitro}%`;
    hudBest.textContent = `BEST: ${data.bestScore.toLocaleString()}`;

    const pct = Math.max(8, Math.min(96, Math.round(data.copCloseness * 96)));
    hudCopBar.style.width = `${pct}%`;
    hudCopMarker.style.left = `${pct}%`;
    hudCopDistance.textContent = data.copDistance > 0
      ? `COPS: ${data.copDistance}m BEHIND`
      : 'COPS RIGHT ON YOU!';
    hudChaseStatus.textContent = data.copCloseness > 0.72
      ? 'WARNING: COPS CLOSING IN!'
      : 'POLICE IN PURSUIT';
  },
  onSirenFlash(isRed, closeness) {
    const bucket = closeness < 0.15 ? 0 : isRed ? 1 : 2;
    if (bucket === lastSirenState) return;
    lastSirenState = bucket;

    if (bucket === 0) {
      sirenVignette.style.opacity = '0';
      return;
    }
    const alpha = Math.min(0.4, closeness * 0.34).toFixed(2);
    const color = isRed
      ? `rgba(255, 32, 68, ${alpha})`
      : `rgba(34, 136, 255, ${alpha})`;
    sirenVignette.style.opacity = '1';
    sirenVignette.style.boxShadow = `inset 0 0 110px 16px ${color}`;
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
  }
});

// --- Garage Shop Rendering & Interaction ---
function syncCoinBadges() {
  const st = game.getGarageState();
  titleCoins.textContent = `🪙 ${st.coins.toLocaleString()}`;
  goTotalCoins.textContent = `🪙 ${st.coins.toLocaleString()}`;
  garageCoins.textContent = st.coins.toLocaleString();
  hudCoins.textContent = `🪙 ${st.coins.toLocaleString()}`;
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

  // Filter tabs
  const tiers = ['All', 'Owned', 'Street', 'Sport', 'Muscle', 'Super', 'Hyper', 'Legend'];
  garageFilters.innerHTML = '';
  for (const t of tiers) {
    const btn = document.createElement('button');
    btn.className = `filter-pill${t === activeGarageFilter ? ' active' : ''}`;
    const count = t === 'All'
      ? st.catalog.length
      : t === 'Owned'
        ? st.ownedCars.length
        : st.catalog.filter((c) => c.tier === t).length;
    btn.textContent = `${t} (${count})`;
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
  const canAfford = st.coins >= activeCar.price;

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
  } else if (canAfford) {
    btnGarageAction.textContent = `BUY — 🪙 ${activeCar.price}`;
    btnGarageAction.disabled = false;
  } else {
    btnGarageAction.textContent = `NEED 🪙 ${activeCar.price}`;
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
        ${equipped ? '✓ EQUIPPED' : owned ? 'OWNED' : `🪙 ${car.price}`}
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

btnSound.addEventListener('click', () => {
  const on = game.toggleSound();
  btnSound.textContent = on ? '🔊' : '🔇';
  btnSound.blur();
});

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

window.addEventListener('keydown', (e) => {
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

  if (e.code in keyMap) {
    e.preventDefault();
    game.setInput(keyMap[e.code], true);
  }

  if (e.code === 'KeyQ' && !e.repeat) {
    game.queueTurn(-1);
  } else if (e.code === 'KeyE' && !e.repeat) {
    game.queueTurn(1);
  } else if (e.code === 'KeyM' && !e.repeat) {
    const on = game.toggleSound();
    btnSound.textContent = on ? '🔊' : '🔇';
  } else if ((e.code === 'Enter' || e.code === 'Space') && game.state === 'title' && garageScreen.classList.contains('hidden')) {
    e.preventDefault();
    game.startGame();
  } else if ((e.code === 'KeyR' || e.code === 'Enter') && game.state === 'gameover' && garageScreen.classList.contains('hidden')) {
    e.preventDefault();
    game.startGame();
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code in keyMap) {
    game.setInput(keyMap[e.code], false);
  }
});

// Touch Controls
function bindTouchButton(id, action) {
  const btn = document.getElementById(id);
  if (!btn) return;
  const start = (e) => {
    e.preventDefault();
    game.setInput(action, true);
  };
  const end = (e) => {
    e.preventDefault();
    game.setInput(action, false);
  };
  btn.addEventListener('touchstart', start, { passive: false });
  btn.addEventListener('touchend', end, { passive: false });
  btn.addEventListener('touchcancel', end, { passive: false });
  btn.addEventListener('mousedown', start);
  btn.addEventListener('mouseup', end);
  btn.addEventListener('mouseleave', end);
}

bindTouchButton('touch-left-btn', 'left');
bindTouchButton('touch-right-btn', 'right');
bindTouchButton('touch-nitro-btn', 'nitro');
