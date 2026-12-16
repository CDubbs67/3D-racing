import { HighwayGame } from './game/HighwayGame.js';

const canvas = document.getElementById('game-canvas');
const startScreen = document.getElementById('start-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const hud = document.getElementById('hud');
const sirenVignette = document.getElementById('siren-vignette');
const rearviewFrame = document.getElementById('rearview-frame');
const calloutContainer = document.getElementById('callout-container');

// HUD elements
const hudScore = document.getElementById('hud-score');
const hudDistance = document.getElementById('hud-distance');
const hudCombo = document.getElementById('hud-combo');
const hudSpeed = document.getElementById('hud-speed');
const hudNitroPct = document.getElementById('hud-nitro-pct');
const hudNitroFill = document.getElementById('hud-nitro-fill');
const hudCopBar = document.getElementById('hud-cop-bar');
const hudCopMarker = document.getElementById('hud-cop-marker');
const hudCopDistance = document.getElementById('hud-cop-distance');
const hudChaseStatus = document.getElementById('hud-chase-status');
const hudBest = document.getElementById('hud-best');
const cameraLabel = document.getElementById('camera-label');
const btnCamera = document.getElementById('btn-camera');
const btnSound = document.getElementById('btn-sound');

// Game Over elements
const goReason = document.getElementById('gameover-reason');
const goScore = document.getElementById('go-score');
const goDistance = document.getElementById('go-distance');
const goNearMisses = document.getElementById('go-nearmisses');
const goTopSpeed = document.getElementById('go-topspeed');
const goNewBest = document.getElementById('go-new-best');

function showCallout(text, type = 'nearmiss') {
  const el = document.createElement('div');
  el.className = `callout-msg ${type}`;
  el.textContent = text;
  calloutContainer.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function updateRearviewVisibility(mode, state) {
  if (mode === 'cockpit' && state === 'playing') {
    rearviewFrame.classList.remove('hidden');
  } else {
    rearviewFrame.classList.add('hidden');
  }
}

const game = new HighwayGame(canvas, {
  onStateChange(state) {
    if (state === 'playing') {
      startScreen.classList.add('hidden');
      gameoverScreen.classList.add('hidden');
      hud.classList.remove('hidden');
      updateRearviewVisibility(game.cameraMode, state);
    }
  },
  onCameraChange(mode) {
    cameraLabel.textContent = mode === 'cockpit' ? 'IN-CAR' : 'CHASE';
    updateRearviewVisibility(mode, game.state);
  },
  onHudUpdate(data) {
    hudScore.textContent = data.score.toLocaleString();
    hudDistance.textContent = `${data.distanceKm} km`;
    hudCombo.textContent = `x${data.combo}`;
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
    const alpha = Math.min(0.45, closeness * 0.36);
    if (alpha < 0.04) {
      sirenVignette.style.opacity = '0';
      return;
    }
    const color = isRed
      ? `rgba(255, 32, 68, ${alpha.toFixed(2)})`
      : `rgba(34, 136, 255, ${alpha.toFixed(2)})`;
    sirenVignette.style.opacity = '1';
    sirenVignette.style.boxShadow = `inset 0 0 120px 18px ${color}`;
  },
  onCallout(text, type) {
    showCallout(text, type);
  },
  onGameOver(summary) {
    updateRearviewVisibility(game.cameraMode, 'gameover');
    goReason.textContent = summary.reason;
    goScore.textContent = summary.score.toLocaleString();
    goDistance.textContent = `${summary.distanceKm} km`;
    goNearMisses.textContent = String(summary.nearMisses);
    goTopSpeed.textContent = `${summary.topSpeedMph} MPH`;
    if (summary.isNewBest) {
      goNewBest.classList.remove('hidden');
    } else {
      goNewBest.classList.add('hidden');
    }
    gameoverScreen.classList.remove('hidden');
  }
});

// UI Buttons
document.getElementById('btn-start').addEventListener('click', () => {
  game.startGame('chase');
});

document.getElementById('btn-start-cockpit').addEventListener('click', () => {
  game.startGame('cockpit');
});

document.getElementById('btn-restart').addEventListener('click', () => {
  game.startGame();
});

btnCamera.addEventListener('click', () => {
  game.toggleCameraMode();
  btnCamera.blur();
});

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
  if (e.code in keyMap) {
    e.preventDefault();
    game.setInput(keyMap[e.code], true);
  }

  if (e.code === 'KeyC' && !e.repeat) {
    game.toggleCameraMode();
  } else if (e.code === 'KeyM' && !e.repeat) {
    const on = game.toggleSound();
    btnSound.textContent = on ? '🔊' : '🔇';
  } else if ((e.code === 'Enter' || e.code === 'Space') && game.state === 'title') {
    e.preventDefault();
    game.startGame();
  } else if ((e.code === 'KeyR' || e.code === 'Enter') && game.state === 'gameover') {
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
