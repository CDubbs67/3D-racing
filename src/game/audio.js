/**
 * Procedural Web Audio synthesizer for engine roar, police sirens, tire screech,
 * near-miss chimes, nitro whoosh, and crash/busted effects.
 */
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.running = false;

    this.masterGain = null;
    this.engineOsc1 = null;
    this.engineOsc2 = null;
    this.engineGain = null;

    this.sirenOsc = null;
    this.sirenGain = null;
    this.sirenPhase = 0;

    this.screechGain = null;
    this.nitroGain = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.enabled ? 0.42 : 0;
    this.masterGain.connect(this.ctx.destination);

    // --- Engine Synth (sawtooth + sub triangle through lowpass) ---
    const engineFilter = this.ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 380;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;

    this.engineOsc1 = this.ctx.createOscillator();
    this.engineOsc1.type = 'sawtooth';
    this.engineOsc1.frequency.value = 55;

    this.engineOsc2 = this.ctx.createOscillator();
    this.engineOsc2.type = 'triangle';
    this.engineOsc2.frequency.value = 110;

    this.engineOsc1.connect(engineFilter);
    this.engineOsc2.connect(engineFilter);
    engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.engineOsc1.start();
    this.engineOsc2.start();

    // --- Police Siren Synth ---
    this.sirenOsc = this.ctx.createOscillator();
    this.sirenOsc.type = 'triangle';
    this.sirenOsc.frequency.value = 680;

    const sirenFilter = this.ctx.createBiquadFilter();
    sirenFilter.type = 'bandpass';
    sirenFilter.frequency.value = 1050;
    sirenFilter.Q.value = 2.2;

    this.sirenGain = this.ctx.createGain();
    this.sirenGain.gain.value = 0.0;

    this.sirenOsc.connect(sirenFilter);
    sirenFilter.connect(this.sirenGain);
    this.sirenGain.connect(this.masterGain);
    this.sirenOsc.start();

    // --- White Noise Buffer for Tire Screech & Nitro ---
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // Tire Screech
    const screechSource = this.ctx.createBufferSource();
    screechSource.buffer = noiseBuffer;
    screechSource.loop = true;

    const screechFilter = this.ctx.createBiquadFilter();
    screechFilter.type = 'bandpass';
    screechFilter.frequency.value = 1850;
    screechFilter.Q.value = 8;

    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;

    screechSource.connect(screechFilter);
    screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.masterGain);
    screechSource.start();

    // Nitro Jet Whoosh
    const nitroSource = this.ctx.createBufferSource();
    nitroSource.buffer = noiseBuffer;
    nitroSource.loop = true;

    const nitroFilter = this.ctx.createBiquadFilter();
    nitroFilter.type = 'bandpass';
    nitroFilter.frequency.value = 460;
    nitroFilter.Q.value = 1.4;

    this.nitroGain = this.ctx.createGain();
    this.nitroGain.gain.value = 0;

    nitroSource.connect(nitroFilter);
    nitroFilter.connect(this.nitroGain);
    this.nitroGain.connect(this.masterGain);
    nitroSource.start();
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(flag ? 0.42 : 0, this.ctx.currentTime, 0.05);
    }
  }

  update(dt, { active, speedRatio, copCloseness, steerIntensity, nitroActive, busted }) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    if (!active && !busted) {
      this.engineGain.gain.setTargetAtTime(0.0, now, 0.1);
      this.sirenGain.gain.setTargetAtTime(0.0, now, 0.1);
      this.screechGain.gain.setTargetAtTime(0.0, now, 0.08);
      this.nitroGain.gain.setTargetAtTime(0.0, now, 0.08);
      return;
    }

    // Engine frequency rises smoothly with speed + nitro boost
    const baseFreq = busted ? 38 : 48 + speedRatio * 95 + (nitroActive ? 28 : 0);
    this.engineOsc1.frequency.setTargetAtTime(baseFreq, now, 0.05);
    this.engineOsc2.frequency.setTargetAtTime(baseFreq * 1.98, now, 0.05);
    this.engineGain.gain.setTargetAtTime(busted ? 0.04 : 0.16 + speedRatio * 0.1, now, 0.08);

    // Police siren: faster yelp when cops are close or busted
    const sirenSpeed = busted ? 5.2 : 1.7 + copCloseness * 2.4;
    this.sirenPhase += dt * sirenSpeed;
    const sweep = 0.5 + 0.5 * Math.sin(this.sirenPhase * Math.PI);
    const sirenFreq = 640 + sweep * 520;
    this.sirenOsc.frequency.setTargetAtTime(sirenFreq, now, 0.02);

    const sirenVol = busted ? 0.13 : 0.045 + copCloseness * 0.11;
    this.sirenGain.gain.setTargetAtTime(sirenVol, now, 0.06);

    // Tire screech on aggressive turns
    const screechVol = !busted && steerIntensity > 0.65 ? (steerIntensity - 0.65) * 0.18 : 0;
    this.screechGain.gain.setTargetAtTime(screechVol, now, 0.04);

    // Nitro roar
    this.nitroGain.gain.setTargetAtTime(!busted && nitroActive ? 0.22 : 0, now, 0.05);
  }

  playCoin(streak = 0) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const baseFreq = 880 + Math.min(streak, 6) * 75;

    // Bright dual-harmonic metallic coin chime
    for (const [mult, delay, dur, vol] of [
      [1.0, 0, 0.14, 0.16],
      [1.5, 0.055, 0.18, 0.14]
    ]) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * mult, now + delay);

      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    }
  }

  playNearMiss(combo = 1) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const startFreq = 460 + Math.min(combo, 8) * 65;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.65, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playCrashAndBusted() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    // 1) Deep cinematic explosion roar & impact crunch (filtered noise burst)
    const bufferSize = Math.floor(this.ctx.sampleRate * 1.15);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.34));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + 0.95);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.95, now);
    nGain.gain.exponentialRampToValueAtTime(0.008, now + 1.1);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);

    // 2) Sub-bass explosion shockwave boom
    const thud = this.ctx.createOscillator();
    const tGain = this.ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(145, now);
    thud.frequency.exponentialRampToValueAtTime(24, now + 0.65);
    tGain.gain.setValueAtTime(0.85, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

    thud.connect(tGain);
    tGain.connect(this.masterGain);
    thud.start(now);
    thud.stop(now + 0.72);

    // 3) Dramatic BUSTED brass-like chord sting 0.45s later
    const notes = [196, 233.08, 293.66]; // G minor dramatic sting
    notes.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + 0.45);
      osc.frequency.linearRampToValueAtTime(freq * 0.96, now + 1.25);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 720;

      g.gain.setValueAtTime(0.001, now + 0.45);
      g.gain.linearRampToValueAtTime(0.11, now + 0.52);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now + 0.45);
      osc.stop(now + 1.35);
    });
  }

  playCivilianYell() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Two short expressive vocal shout bursts ("HEY! WATCH IT!")
    const bursts = [
      { t: 0.0, dur: 0.14, f0: 290, f1: 370, f2: 240, form: 1150 },
      { t: 0.19, dur: 0.22, f0: 330, f1: 390, f2: 220, form: 1320 }
    ];
    for (const b of bursts) {
      const osc = this.ctx.createOscillator();
      const bp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(b.f0, now + b.t);
      osc.frequency.linearRampToValueAtTime(b.f1, now + b.t + b.dur * 0.35);
      osc.frequency.exponentialRampToValueAtTime(b.f2, now + b.t + b.dur);
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(b.form, now + b.t);
      bp.Q.value = 3.2;
      g.gain.setValueAtTime(0.001, now + b.t);
      g.gain.linearRampToValueAtTime(0.20, now + b.t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + b.t + b.dur);
      osc.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      osc.start(now + b.t);
      osc.stop(now + b.t + b.dur + 0.02);
    }
  }

  playDoorToggle(isVault = false) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = isVault ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(isVault ? 92 : 240, now);
    osc.frequency.exponentialRampToValueAtTime(isVault ? 48 : 130, now + (isVault ? 0.32 : 0.14));
    g.gain.setValueAtTime(isVault ? 0.28 : 0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (isVault ? 0.36 : 0.16));
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + (isVault ? 0.38 : 0.18));
  }

  playPowerUp() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Bright ascending major-triad power surge chime
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  playDepowerUp() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Descending gritty hazard wobble warning
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.34);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 950;

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.20, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    osc.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  playShieldBreak() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    for (const [freq, delay] of [[980, 0], [640, 0.04], [420, 0.09]]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + delay + 0.22);
      g.gain.setValueAtTime(0.22, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.24);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now + delay);
      osc.stop(now + delay + 0.26);
    }
  }

  playHeartLost() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Heavy impact thud + warning downward double-beep when losing 1 life
    const thud = this.ctx.createOscillator();
    const tGain = this.ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(140, now);
    thud.frequency.exponentialRampToValueAtTime(42, now + 0.32);
    tGain.gain.setValueAtTime(0.45, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    thud.connect(tGain);
    tGain.connect(this.masterGain);
    thud.start(now);
    thud.stop(now + 0.36);

    for (const [freq, delay] of [[380, 0.04], [255, 0.16]]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + delay);
      g.gain.setValueAtTime(0.14, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.14);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now + delay);
      osc.stop(now + delay + 0.16);
    }
  }
}
