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

    // Cached shared debris materials (zero PBR shader recompilation or material churn on crash!)
    this.darkDebrisMat = new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.45, metalness: 0.65 });
    this.redDebrisMat = new THREE.MeshStandardMaterial({ color: 0xb81128, roughness: 0.45, metalness: 0.65 });

    this.wreckFireTimer = 0;
    this.wreckSmokeTimer = 0;
    this.wreckSparkTimer = 0;
    this.maxParticles = 64;

    // Pre-allocated scratch objects to eliminate per-frame GC allocations
    this._vel = new THREE.Vector3();
    this._toCam = new THREE.Vector3();
    this._side = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._mat = new THREE.Matrix4();
  }

  clear() {
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      if (p.mesh.material && !p.sharedMat) p.mesh.material.dispose();
    }
    this.particles = [];
  }

  /**
   * Full Hollywood multi-layered obstacle crash explosion (tuned for locked 60 FPS with zero PointLight/overdraw spikes!)
   */
  spawnExplosion(x, y, z, forwardSpeed = 35) {
    // 1. Blinding warm additive flash bloom right at impact core
    const flashMat = new THREE.SpriteMaterial({
      map: this.fireTex,
      color: new THREE.Color(0xfff8e0),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const flashSprite = new THREE.Sprite(flashMat);
    flashSprite.position.set(x, y + 1.1, z);
    flashSprite.scale.set(4.5, 4.5, 1);
    this.scene.add(flashSprite);
    this.particles.push({
      mesh: flashSprite,
      kind: 'shockwave',
      age: 0,
      maxLife: 0.28,
      vx: 0,
      vy: 0,
      vz: 0,
      startScale: 4.2,
      endScale: 9.2
    });

    // 2. Expanding ground shockwave ring across the asphalt
    const shockMat = new THREE.MeshBasicMaterial({
      map: this.shockTex,
      transparent: true,
      opacity: 0.92,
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
      maxLife: 0.38,
      vx: 0,
      vy: 0,
      vz: 0,
      startScale: 1.2,
      endScale: 12.0
    });

    // 3. Incandescent multi-stage volumetric fireball (8 layered turbulent flame bursts — crisp & fast!)
    for (let i = 0; i < 8; i++) {
      if (this.particles.length >= this.maxParticles) break;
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
      const spread = i < 4 ? 0.55 : 1.35;
      sprite.position.set(
        x + (Math.random() - 0.5) * spread,
        y + 0.35 + Math.random() * 0.85,
        z + (Math.random() - 0.5) * spread
      );
      const baseSize = i < 4 ? 1.6 + Math.random() * 0.7 : 1.1 + Math.random() * 0.9;
      sprite.scale.set(baseSize, baseSize, 1);
      this.scene.add(sprite);

      const angle = Math.random() * Math.PI * 2;
      const radialSpeed = (i < 4 ? 1.2 : 3.0) + Math.random() * 5.2;
      this.particles.push({
        mesh: sprite,
        kind: 'fireball',
        age: 0,
        maxLife: 0.42 + Math.random() * 0.48,
        vx: Math.cos(angle) * radialSpeed,
        vy: 2.6 + Math.random() * 5.6,
        vz: Math.sin(angle) * radialSpeed - forwardSpeed * 0.14,
        drag: 2.8,
        spin: (Math.random() - 0.5) * 3.2,
        startScale: baseSize,
        endScale: baseSize * (2.1 + Math.random() * 0.9)
      });
    }

    // 4. Thick billowing explosion smoke plume (9 compact backlit puffs — avoids massive screen-filling overdraw!)
    for (let i = 0; i < 9; i++) {
      if (this.particles.length >= this.maxParticles) break;
      const backlit = i < 5;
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
        x + (Math.random() - 0.5) * 1.6,
        y + 0.3 + Math.random() * 1.0,
        z + (Math.random() - 0.5) * 1.6
      );
      const startSize = 1.2 + Math.random() * 0.8;
      sprite.scale.set(startSize, startSize, 1);
      this.scene.add(sprite);

      const angle = Math.random() * Math.PI * 2;
      const spd = 2.0 + Math.random() * 4.8;
      this.particles.push({
        mesh: sprite,
        kind: 'expSmoke',
        backlit,
        age: 0,
        maxLife: 1.25 + Math.random() * 1.0,
        vx: Math.cos(angle) * spd,
        vy: 2.5 + Math.random() * 4.4,
        vz: Math.sin(angle) * spd - forwardSpeed * 0.08,
        drag: 1.85,
        spin: (Math.random() - 0.5) * 1.5,
        startScale: startSize,
        endScale: startSize * (2.4 + Math.random() * 1.1),
        peakOpacity: backlit ? 0.56 : 0.68
      });
    }

    // 5. 24 Razor-sharp velocity-aligned bouncing molten spark streaks!
    this.spawnSparks(x, y + 0.45, z, 24, {
      speedMin: 9,
      speedMax: 26,
      upMin: 4,
      upMax: 14,
      biasZ: -forwardSpeed * 0.22,
      lifeMin: 0.40,
      lifeMax: 0.95
    });

    // 6. 8 Tumbling scorched metal & carbon debris chunks sharing 2 cached materials!
    for (let i = 0; i < 8; i++) {
      if (this.particles.length >= this.maxParticles) break;
      const mat = Math.random() > 0.3 ? this.darkDebrisMat : this.redDebrisMat;
      const mesh = new THREE.Mesh(this.debrisGeo, mat);
      mesh.scale.set(0.6 + Math.random() * 1.3, 0.35 + Math.random() * 0.65, 0.7 + Math.random() * 1.4);
      mesh.position.set(
        x + (Math.random() - 0.5) * 1.2,
        y + 0.4 + Math.random() * 0.7,
        z + (Math.random() - 0.5) * 1.0
      );
      this.scene.add(mesh);

      const a = Math.random() * Math.PI * 2;
      const spd = 5 + Math.random() * 13;
      this.particles.push({
        mesh,
        kind: 'debris',
        sharedMat: true,
        age: 0,
        maxLife: 1.2 + Math.random() * 0.9,
        vx: Math.cos(a) * spd,
        vy: 5 + Math.random() * 9,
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
    this.spawnSparks(x, y, z, 6, {
      speedMin: 2,
      speedMax: 6,
      upMin: 1.5,
      upMax: 5.5,
      biasX: inX * (3.5 + Math.random() * 3.0) - fx * forwardSpeed * 0.42,
      biasZ: inZ * (3.5 + Math.random() * 3.0) - fz * forwardSpeed * 0.42,
      lifeMin: 0.16,
      lifeMax: 0.42
    });
  }

  /**
   * Soft billowing volumetric tire smoke puffs behind rear tires during sharp swerves/braking
   */
  spawnTireSmoke(x, z, forwardSpeed) {
    if (this.particles.length >= this.maxParticles) return;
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
      maxLife: 0.45 + Math.random() * 0.20,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 0.65 + Math.random() * 0.55,
      vz: forwardSpeed * 0.28,
      spin: (Math.random() - 0.5) * 2.4,
      startScale,
      endScale: startScale * 2.8,
      peakOpacity: 0.28
    });
  }

  /**
   * Ongoing burning engine fire, dark rising smoke column, and popping embers on wrecked car (capped for locked 60 FPS!)
   */
  emitWreckFire(x, z, dt, baseY = 0.72) {
    this.wreckFireTimer -= dt;
    if (this.wreckFireTimer <= 0 && this.particles.length < this.maxParticles) {
      this.wreckFireTimer = 0.095;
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
      sprite.position.set(x + (Math.random() - 0.5) * 0.85, baseY, z + (Math.random() - 0.5) * 0.85);
      const sz = 0.7 + Math.random() * 0.55;
      sprite.scale.set(sz, sz, 1);
      this.scene.add(sprite);
      this.particles.push({
        mesh: sprite,
        kind: 'fireball',
        age: 0,
        maxLife: 0.34 + Math.random() * 0.24,
        vx: (Math.random() - 0.5) * 1.1,
        vy: 2.2 + Math.random() * 2.0,
        vz: (Math.random() - 0.5) * 1.1,
        drag: 1.5,
        spin: (Math.random() - 0.5) * 3,
        startScale: sz,
        endScale: sz * 1.75
      });
    }

    this.wreckSmokeTimer -= dt;
    if (this.wreckSmokeTimer <= 0 && this.particles.length < this.maxParticles) {
      this.wreckSmokeTimer = 0.15;
      const mat = new THREE.SpriteMaterial({
        map: this.smokeTex,
        color: new THREE.Color(0x22252c),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(x + (Math.random() - 0.5) * 0.75, baseY + 0.33, z + (Math.random() - 0.5) * 0.75);
      const sz = 0.95 + Math.random() * 0.45;
      sprite.scale.set(sz, sz, 1);
      this.scene.add(sprite);
      this.particles.push({
        mesh: sprite,
        kind: 'expSmoke',
        backlit: false,
        age: 0,
        maxLife: 1.25 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 1.0 + 0.35,
        vy: 2.3 + Math.random() * 1.4,
        vz: (Math.random() - 0.5) * 1.0,
        drag: 0.6,
        spin: (Math.random() - 0.5) * 1.2,
        startScale: sz,
        endScale: sz * 2.6,
        peakOpacity: 0.52
      });
    }

    this.wreckSparkTimer -= dt;
    if (this.wreckSparkTimer <= 0 && this.particles.length < this.maxParticles - 4) {
      this.wreckSparkTimer = 0.24 + Math.random() * 0.20;
      this.spawnSparks(x, baseY + 0.13, z, 3, {
        speedMin: 1.5,
        speedMax: 4.5,
        upMin: 3.5,
        upMax: 7.0,
        biasZ: 0,
        lifeMin: 0.32,
        lifeMax: 0.65
      });
    }
  }

  update(dt, camera) {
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
        if (p.mesh.material && !p.sharedMat) p.mesh.material.dispose();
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
