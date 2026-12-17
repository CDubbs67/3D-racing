import * as THREE from 'three';
import {
  createFireballTexture,
  createShockwaveTexture,
  createSmokePuffTexture,
  createSparkStreakTexture
} from './textures.js';

/**
 * Hyper-realistic GPU-friendly visual effects manager:
 * - Multi-stage crash explosions (dynamic flash PointLight, ground shockwave, volumetric fireball,
 *   backlit billowing smoke plume, velocity-aligned bouncing molten spark streaks, scorched debris)
 * - Ongoing burning wreck engine fire & rising smoke after crashing
 * - Realistic soft billowing tire smoke puffs
 * - High-velocity metallic guardrail scrape spark showers
 */
export class EffectsManager {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.lights = [];

    this.smokeTex = createSmokePuffTexture();
    this.fireTex = createFireballTexture();
    this.sparkTex = createSparkStreakTexture();
    this.shockTex = createShockwaveTexture();

    this.sparkGeo = new THREE.PlaneGeometry(1.0, 0.14);
    this.debrisGeo = new THREE.DodecahedronGeometry(0.11, 0);
    this.shockGeo = new THREE.PlaneGeometry(1, 1);

    this.wreckFireTimer = 0;
    this.wreckSmokeTimer = 0;
    this.wreckSparkTimer = 0;
    this.maxParticles = 140;

    // Pre-allocated scratch objects to eliminate per-frame GC allocations
    this._vel = new THREE.Vector3();
    this._toCam = new THREE.Vector3();
    this._side = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._mat = new THREE.Matrix4();

    // Reusable dynamic explosion flash light (avoids shader recompilation on crash!)
    this.flashLight = new THREE.PointLight(0xff8c2b, 0, 52, 1.35);
    this.flashLight.position.set(0, 2.2, 0);
    this.scene.add(this.flashLight);
    this.flashIntensity = 0;

    // Subtle secondary flickering fire glow light for ongoing engine fire & rail scrape
    this.fireLight = new THREE.PointLight(0xff5511, 0, 18, 1.6);
    this.fireLight.position.set(0, 1.2, 0);
    this.scene.add(this.fireLight);
    this.fireLightTarget = 0;
  }

  clear() {
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      if (p.mesh.material) p.mesh.material.dispose();
    }
    this.particles = [];
    this.flashIntensity = 0;
    this.flashLight.intensity = 0;
    this.fireLightTarget = 0;
    this.fireLight.intensity = 0;
  }

  /**
   * Full Hollywood multi-layered obstacle crash explosion!
   */
  spawnExplosion(x, y, z, forwardSpeed = 35) {
    // 1. Blinding warm dynamic impact flash lighting up cars, wet asphalt & city walls
    this.flashLight.position.set(x, y + 1.5, z);
    this.flashIntensity = 175;
    this.flashLight.intensity = 175;

    // 2. Expanding ground shockwave ring across the asphalt
    const shockMat = new THREE.MeshBasicMaterial({
      map: this.shockTex,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const shock = new THREE.Mesh(this.shockGeo, shockMat);
    shock.rotation.x = -Math.PI / 2;
    shock.position.set(x, 0.06, z);
    shock.scale.set(1.2, 1.2, 1);
    this.scene.add(shock);
    this.particles.push({
      mesh: shock,
      kind: 'shockwave',
      age: 0,
      maxLife: 0.42,
      vx: 0,
      vy: 0,
      vz: 0,
      startScale: 1.2,
      endScale: 15.5
    });

    // 3. Incandescent multi-stage volumetric fireball (16 overlapping turbulent flame bursts)
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.fireTex,
        color: new THREE.Color(0xfff5d6),
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2
      });
      const sprite = new THREE.Sprite(mat);
      const spread = i < 6 ? 0.55 : 1.55;
      sprite.position.set(
        x + (Math.random() - 0.5) * spread,
        y + 0.35 + Math.random() * 0.9,
        z + (Math.random() - 0.5) * spread
      );
      const baseSize = i < 6 ? 1.8 + Math.random() * 1.0 : 1.1 + Math.random() * 1.4;
      sprite.scale.set(baseSize, baseSize, 1);
      this.scene.add(sprite);

      const angle = Math.random() * Math.PI * 2;
      const radialSpeed = (i < 6 ? 1.2 : 3.2) + Math.random() * 6.5;
      this.particles.push({
        mesh: sprite,
        kind: 'fireball',
        age: 0,
        maxLife: 0.45 + Math.random() * 0.58,
        vx: Math.cos(angle) * radialSpeed,
        vy: 2.8 + Math.random() * 6.8,
        vz: Math.sin(angle) * radialSpeed - forwardSpeed * 0.14,
        drag: 2.8,
        spin: (Math.random() - 0.5) * 3.2,
        startScale: baseSize,
        endScale: baseSize * (2.6 + Math.random() * 1.4)
      });
    }

    // 4. Thick billowing explosion smoke plume (20 soft cloud puffs rising & backlit by flames!)
    for (let i = 0; i < 20; i++) {
      const backlit = i < 12;
      const mat = new THREE.SpriteMaterial({
        map: this.smokeTex,
        color: new THREE.Color(backlit ? 0x6b3f28 : 0x262930),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(
        x + (Math.random() - 0.5) * 1.8,
        y + 0.3 + Math.random() * 1.1,
        z + (Math.random() - 0.5) * 1.8
      );
      const startSize = 1.4 + Math.random() * 1.2;
      sprite.scale.set(startSize, startSize, 1);
      this.scene.add(sprite);

      const angle = Math.random() * Math.PI * 2;
      const spd = 2.0 + Math.random() * 5.8;
      this.particles.push({
        mesh: sprite,
        kind: 'expSmoke',
        backlit,
        age: 0,
        maxLife: 1.55 + Math.random() * 1.5,
        vx: Math.cos(angle) * spd,
        vy: 2.6 + Math.random() * 5.2,
        vz: Math.sin(angle) * spd - forwardSpeed * 0.08,
        drag: 1.85,
        spin: (Math.random() - 0.5) * 1.5,
        startScale: startSize,
        endScale: startSize * (3.6 + Math.random() * 2.0),
        peakOpacity: backlit ? 0.58 : 0.72
      });
    }

    // 5. 65 Razor-sharp velocity-aligned bouncing molten spark streaks!
    this.spawnSparks(x, y + 0.45, z, 65, {
      speedMin: 9,
      speedMax: 28,
      upMin: 4,
      upMax: 15,
      biasZ: -forwardSpeed * 0.22,
      lifeMin: 0.45,
      lifeMax: 1.2
    });

    // 6. 12 Tumbling scorched metal & carbon debris chunks bouncing on the asphalt
    for (let i = 0; i < 12; i++) {
      const dark = Math.random() > 0.3;
      const mat = new THREE.MeshStandardMaterial({
        color: dark ? 0x1a1d24 : 0xb81128,
        roughness: 0.45,
        metalness: 0.65
      });
      const mesh = new THREE.Mesh(this.debrisGeo, mat);
      mesh.scale.set(0.6 + Math.random() * 1.4, 0.35 + Math.random() * 0.7, 0.7 + Math.random() * 1.6);
      mesh.position.set(
        x + (Math.random() - 0.5) * 1.2,
        y + 0.4 + Math.random() * 0.7,
        z + (Math.random() - 0.5) * 1.0
      );
      this.scene.add(mesh);

      const a = Math.random() * Math.PI * 2;
      const spd = 5 + Math.random() * 14;
      this.particles.push({
        mesh,
        kind: 'debris',
        age: 0,
        maxLife: 1.4 + Math.random() * 1.1,
        vx: Math.cos(a) * spd,
        vy: 5 + Math.random() * 10,
        vz: Math.sin(a) * spd - forwardSpeed * 0.16,
        rx: (Math.random() - 0.5) * 18,
        ry: (Math.random() - 0.5) * 18,
        rz: (Math.random() - 0.5) * 18
      });
    }
  }

  /**
   * Velocity-aligned streaking incandescent metallic sparks with realistic asphalt bouncing
   */
  spawnSparks(x, y, z, count = 20, opts = {}) {
    const {
      speedMin = 6,
      speedMax = 18,
      upMin = 2,
      upMax = 9,
      biasX = 0,
      biasZ = 8,
      lifeMin = 0.25,
      lifeMax = 0.75
    } = opts;

    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) break;
      const mat = new THREE.MeshBasicMaterial({
        map: this.sparkTex,
        color: new THREE.Color(0xffffff),
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.set(
        x + (Math.random() - 0.5) * 0.5,
        y + Math.random() * 0.35,
        z + (Math.random() - 0.5) * 0.5
      );
      this.scene.add(mesh);

      const angle = Math.random() * Math.PI * 2;
      const hSpd = speedMin + Math.random() * (speedMax - speedMin);
      const vx = Math.cos(angle) * hSpd + biasX;
      const vy = upMin + Math.random() * (upMax - upMin);
      const vz = Math.sin(angle) * hSpd + biasZ;

      this.particles.push({
        mesh,
        kind: 'spark',
        age: 0,
        maxLife: lifeMin + Math.random() * (lifeMax - lifeMin),
        vx,
        vy,
        vz,
        lengthScale: 0.045 + Math.random() * 0.04
      });
    }
  }

  /**
   * Guardrail metallic scrape sparks showering backward off the concrete barrier in any world direction
   */
  spawnRailScrape(x, y, z, forwardSpeed, fx = 0, fz = -1, inX = 1, inZ = 0) {
    this.spawnSparks(x, y, z, 7, {
      speedMin: 2,
      speedMax: 6,
      upMin: 1.5,
      upMax: 5.5,
      biasX: inX * (3.5 + Math.random() * 3.0) - fx * forwardSpeed * 0.42,
      biasZ: inZ * (3.5 + Math.random() * 3.0) - fz * forwardSpeed * 0.42,
      lifeMin: 0.16,
      lifeMax: 0.42
    });
    this.fireLight.position.set(x + inX * 0.5, y + 0.3, z + inZ * 0.5);
    this.fireLightTarget = Math.max(this.fireLightTarget, 14);
  }

  /**
   * Soft billowing volumetric tire smoke puffs behind rear tires during sharp swerves/braking
   */
  spawnTireSmoke(x, z, forwardSpeed) {
    const mat = new THREE.SpriteMaterial({
      map: this.smokeTex,
      color: new THREE.Color(0xd2d8e4),
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      rotation: Math.random() * Math.PI * 2
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(x + (Math.random() - 0.5) * 0.2, 0.24, z);
    const startScale = 0.55 + Math.random() * 0.25;
    sprite.scale.set(startScale, startScale, 1);
    this.scene.add(sprite);

    this.particles.push({
      mesh: sprite,
      kind: 'tireSmoke',
      age: 0,
      maxLife: 0.52 + Math.random() * 0.24,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 0.65 + Math.random() * 0.55,
      vz: forwardSpeed * 0.28,
      spin: (Math.random() - 0.5) * 2.4,
      startScale,
      endScale: startScale * 3.4,
      peakOpacity: 0.30
    });
  }

  /**
   * Ongoing burning engine fire, dark rising smoke column, and popping embers on wrecked car
   */
  emitWreckFire(x, z, dt) {
    this.fireLight.position.set(x, 1.35, z);
    this.fireLightTarget = 16 + Math.sin(performance.now() * 0.025) * 5 + Math.random() * 4;

    this.wreckFireTimer -= dt;
    if (this.wreckFireTimer <= 0) {
      this.wreckFireTimer = 0.045;
      const mat = new THREE.SpriteMaterial({
        map: this.fireTex,
        color: new THREE.Color(0xffb84d),
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(x + (Math.random() - 0.5) * 0.9, 0.72, z + (Math.random() - 0.5) * 0.9);
      const sz = 0.7 + Math.random() * 0.65;
      sprite.scale.set(sz, sz, 1);
      this.scene.add(sprite);
      this.particles.push({
        mesh: sprite,
        kind: 'fireball',
        age: 0,
        maxLife: 0.35 + Math.random() * 0.3,
        vx: (Math.random() - 0.5) * 1.2,
        vy: 2.2 + Math.random() * 2.2,
        vz: (Math.random() - 0.5) * 1.2,
        drag: 1.5,
        spin: (Math.random() - 0.5) * 3,
        startScale: sz,
        endScale: sz * 1.9
      });
    }

    this.wreckSmokeTimer -= dt;
    if (this.wreckSmokeTimer <= 0) {
      this.wreckSmokeTimer = 0.075;
      const mat = new THREE.SpriteMaterial({
        map: this.smokeTex,
        color: new THREE.Color(0x22252c),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(x + (Math.random() - 0.5) * 0.8, 1.05, z + (Math.random() - 0.5) * 0.8);
      const sz = 1.1 + Math.random() * 0.6;
      sprite.scale.set(sz, sz, 1);
      this.scene.add(sprite);
      this.particles.push({
        mesh: sprite,
        kind: 'expSmoke',
        backlit: false,
        age: 0,
        maxLife: 1.6 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 1.1 + 0.4,
        vy: 2.4 + Math.random() * 1.6,
        vz: (Math.random() - 0.5) * 1.1,
        drag: 0.6,
        spin: (Math.random() - 0.5) * 1.2,
        startScale: sz,
        endScale: sz * 3.8,
        peakOpacity: 0.58
      });
    }

    this.wreckSparkTimer -= dt;
    if (this.wreckSparkTimer <= 0) {
      this.wreckSparkTimer = 0.14 + Math.random() * 0.16;
      this.spawnSparks(x, 0.85, z, 4, {
        speedMin: 1.5,
        speedMax: 4.5,
        upMin: 3.5,
        upMax: 7.5,
        biasZ: 0,
        lifeMin: 0.35,
        lifeMax: 0.75
      });
    }
  }

  update(dt, camera) {
    // Decay main explosion flash light with dramatic fiery flicker
    if (this.flashIntensity > 0.1) {
      this.flashIntensity *= Math.exp(-dt * 4.8);
      const flicker = 0.85 + Math.random() * 0.3;
      this.flashLight.intensity = this.flashIntensity * flicker;
    } else {
      this.flashLight.intensity = 0;
    }

    // Smooth decay of secondary fire/scrape light
    this.fireLight.intensity += (this.fireLightTarget - this.fireLight.intensity) * Math.min(1, dt * 16);
    this.fireLightTarget *= Math.exp(-dt * 12);

    const tmpVel = this._vel;
    const tmpToCam = this._toCam;
    const tmpSide = this._side;
    const tmpUp = this._up;
    const tmpMat = this._mat;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      const t = p.age / p.maxLife;

      if (t >= 1) {
        this.scene.remove(p.mesh);
        if (p.mesh.material) p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }

      if (p.kind === 'shockwave') {
        const ease = 1 - Math.pow(1 - t, 3);
        const s = THREE.MathUtils.lerp(p.startScale, p.endScale, ease);
        p.mesh.scale.set(s, s, 1);
        p.mesh.material.opacity = (1 - t) * (1 - t) * 0.92;
      } else if (p.kind === 'fireball') {
        const damp = Math.exp(-p.drag * dt);
        p.vx *= damp;
        p.vy = p.vy * damp + 2.2 * dt; // hot buoyant fire rises!
        p.vz *= damp;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;

        const sc = THREE.MathUtils.lerp(p.startScale, p.endScale, Math.pow(t, 0.55));
        p.mesh.scale.set(sc, sc, 1);
        p.mesh.material.rotation += p.spin * dt;

        // Temperature shift: incandescent white-yellow -> blazing orange -> deep crimson
        if (t < 0.25) {
          p.mesh.material.color.setRGB(1, 0.96 - t * 0.6, 0.85 - t * 2.4);
        } else {
          const u = (t - 0.25) / 0.75;
          p.mesh.material.color.setRGB(1 - u * 0.3, Math.max(0.08, 0.8 - u * 0.72), Math.max(0.02, 0.25 - u * 0.23));
        }
        p.mesh.material.opacity = t < 0.12 ? t / 0.12 : Math.pow(1 - t, 1.35) * 0.92;
      } else if (p.kind === 'expSmoke') {
        const damp = Math.exp(-p.drag * dt);
        p.vx *= damp;
        p.vy = p.vy * damp + 1.4 * dt;
        p.vz *= damp;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;

        const sc = THREE.MathUtils.lerp(p.startScale, p.endScale, Math.pow(t, 0.65));
        p.mesh.scale.set(sc, sc, 1);
        p.mesh.material.rotation += p.spin * dt;

        // Backlit smoke puffs cool from fiery orange-tinted smoke into dark charcoal smoke
        if (p.backlit) {
          const cool = Math.min(1, t * 2.2);
          p.mesh.material.color.setRGB(
            THREE.MathUtils.lerp(0.55, 0.14, cool),
            THREE.MathUtils.lerp(0.28, 0.15, cool),
            THREE.MathUtils.lerp(0.14, 0.18, cool)
          );
        }
        const fadeIn = Math.min(1, t / 0.14);
        const fadeOut = Math.pow(1 - t, 1.4);
        p.mesh.material.opacity = p.peakOpacity * fadeIn * fadeOut;
      } else if (p.kind === 'tireSmoke') {
        p.vx *= Math.exp(-2.0 * dt);
        p.vz *= Math.exp(-2.4 * dt);
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;

        const sc = THREE.MathUtils.lerp(p.startScale, p.endScale, Math.pow(t, 0.7));
        p.mesh.scale.set(sc, sc, 1);
        p.mesh.material.rotation += p.spin * dt;
        p.mesh.material.opacity = p.peakOpacity * (1 - t) * (1 - t);
      } else if (p.kind === 'spark') {
        p.vy -= 26 * dt;
        p.vx *= Math.exp(-0.9 * dt);
        p.vz *= Math.exp(-0.9 * dt);

        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;

        // Realistic bounce off the highway asphalt with friction
        if (p.mesh.position.y < 0.04) {
          p.mesh.position.y = 0.04;
          p.vy = Math.abs(p.vy) * 0.46;
          p.vx *= 0.78;
          p.vz *= 0.78;
        }

        // Orient flat glowing streak billboard cleanly along velocity vector facing the camera!
        tmpVel.set(p.vx, p.vy, p.vz);
        const speed = tmpVel.length();
        const len = Math.max(0.24, Math.min(2.1, speed * p.lengthScale));
        if (speed > 0.05 && camera) {
          tmpVel.divideScalar(speed); // X axis of streak = velocity direction
          tmpToCam.subVectors(camera.position, p.mesh.position).normalize();
          tmpSide.crossVectors(tmpToCam, tmpVel);
          if (tmpSide.lengthSq() > 0.0001) {
            tmpSide.normalize(); // Y axis of streak (thickness)
            tmpUp.crossVectors(tmpVel, tmpSide).normalize(); // Z axis facing camera
            tmpMat.makeBasis(tmpVel, tmpSide, tmpUp);
            p.mesh.quaternion.setFromRotationMatrix(tmpMat);
          }
        }
        p.mesh.scale.set(len, 0.75 + (1 - t) * 0.55, 1);

        // Hot metallic temperature shift: blinding white-gold -> bright orange -> ember red
        p.mesh.material.color.setRGB(1.0, Math.max(0.22, 1.0 - t * 0.85), Math.max(0.04, 0.82 - t * 1.4));
        p.mesh.material.opacity = Math.pow(1 - t, 0.65);
      } else if (p.kind === 'debris') {
        p.vy -= 28 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += p.rx * dt;
        p.mesh.rotation.y += p.ry * dt;
        p.mesh.rotation.z += p.rz * dt;
        if (p.mesh.position.y < 0.06) {
          p.mesh.position.y = 0.06;
          p.vy = Math.abs(p.vy) * 0.38;
          p.vx *= 0.72;
          p.vz *= 0.72;
          p.rx *= 0.65;
          p.ry *= 0.65;
        }
      }
    }
  }
}
