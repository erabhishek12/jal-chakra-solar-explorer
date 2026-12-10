/* =====================================================================
   watervisuals.js — sky, sun, clouds, vapour, rain and underground water
   ---------------------------------------------------------------------
   Every visual here is driven by the simulation:
     • vapour particle count  ← evaporation + transpiration rate
     • cloud size and colour  ← cloud water store
     • rain particle count    ← precipitation rate
     • groundwater slab level ← groundwater store
     • runoff chevrons        ← runoff rate
   Nothing is animated with random numbers pretending to be science.
   ===================================================================== */

import * as THREE from 'three';
import { clamp, lerp, smoothstep, makeRandom } from '../shared/utils.js';
import { LAKE_CENTER, terrainHeight, riverPath } from './landscape.js';

/* ------------------------------------------------------------------ */
/* Small canvas textures                                              */
/* ------------------------------------------------------------------ */

function softDotTexture(inner = 'rgba(255,255,255,1)') {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function cloudPuffTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const rand = makeRandom(51);
  // A cluster of soft circles reads as a fluffy cloud puff.
  for (let i = 0; i < 12; i++) {
    const x = size / 2 + (rand() - 0.5) * size * 0.42;
    const y = size / 2 + (rand() - 0.5) * size * 0.3;
    const r = size * (0.16 + rand() * 0.2);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function rainStreakTexture() {
  const w = 16;
  const h = 64;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(190,230,250,0)');
  g.addColorStop(0.28, 'rgba(205,238,252,0.95)');
  g.addColorStop(0.8, 'rgba(225,245,255,0.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(w * 0.36, 0, w * 0.28, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Sky + sun                                                          */
/* ------------------------------------------------------------------ */

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz - cameraPosition);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunStrength;
  varying vec3 vWorldDir;

  void main() {
    float h = clamp(vWorldDir.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(uBottom, uMid, smoothstep(0.42, 0.55, h));
    col = mix(col, uTop, smoothstep(0.55, 0.95, h));

    // A soft glow around the sun position.
    float d = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
    col += uSunColor * pow(d, 24.0) * 0.55 * uSunStrength;
    col += uSunColor * pow(d, 4.0) * 0.06 * uSunStrength;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

function buildSky(scene) {
  const geo = new THREE.SphereGeometry(420, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color('#4f93c9') },
      uMid: { value: new THREE.Color('#a8cee4') },
      uBottom: { value: new THREE.Color('#e8f0ee') },
      uSunDir: { value: new THREE.Vector3(-0.45, 0.65, -0.6) },
      uSunColor: { value: new THREE.Color('#ffe6b0') },
      uSunStrength: { value: 1 },
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -10;
  scene.add(mesh);
  return mesh;
}

function buildSun(scene) {
  const group = new THREE.Group();
  const dir = new THREE.Vector3(-0.5, 0.62, -0.62).normalize();
  group.position.copy(dir.clone().multiplyScalar(230));

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(9, 24, 16),
    new THREE.MeshBasicMaterial({ color: '#fff3cd' })
  );
  group.add(core);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: softDotTexture('rgba(255,248,220,1)'),
      color: '#ffeeb5',
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  glow.scale.set(130, 130, 1);
  group.add(glow);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: softDotTexture('rgba(255,255,255,1)'),
      color: '#fff8e2',
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  halo.scale.set(240, 240, 1);
  group.add(halo);

  scene.add(group);
  return { group, core, glow, halo, direction: dir };
}

/* ------------------------------------------------------------------ */
/* Clouds                                                             */
/* ------------------------------------------------------------------ */

class CloudField {
  constructor(scene, quality) {
    this.group = new THREE.Group();
    this.group.name = 'clouds';
    this.texture = cloudPuffTexture();
    this.rand = makeRandom(7311);
    this.puffs = [];
    this.clouds = [];

    const cloudCount = quality === 'low' ? 7 : 11;
    const puffsPerCloud = quality === 'low' ? 5 : 8;

    for (let c = 0; c < cloudCount; c++) {
      const cloud = {
        puffs: [],
        base: new THREE.Vector3(
          -46 + this.rand() * 92,
          30 + this.rand() * 7,
          -46 + this.rand() * 74
        ),
        speed: 0.7 + this.rand() * 0.6,
        phase: this.rand() * Math.PI * 2,
        scale: 0.8 + this.rand() * 0.7,
      };
      for (let p = 0; p < puffsPerCloud; p++) {
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.texture,
            transparent: true,
            opacity: 0,
            color: '#ffffff',
            depthWrite: false,
            fog: false,
          })
        );
        const offset = new THREE.Vector3(
          (this.rand() - 0.5) * 13,
          (this.rand() - 0.5) * 3.2,
          (this.rand() - 0.5) * 8
        );
        const size = 9 + this.rand() * 9;
        sprite.userData.offset = offset;
        sprite.userData.baseSize = size;
        sprite.position.copy(cloud.base).add(offset);
        this.group.add(sprite);
        cloud.puffs.push(sprite);
        this.puffs.push(sprite);
      }
      this.clouds.push(cloud);
    }
    scene.add(this.group);
  }

  /**
   * @param {number} fill 0..1 cloud water fullness
   * @param {number} wind wind speed m/s
   * @param {number} elapsed seconds
   * @param {number} raining 0..1 how hard it is raining
   */
  update(fill, wind, elapsed, raining) {
    const grow = smoothstep(0.02, 0.9, fill);
    const drift = 0.45 + wind * 0.42;
    for (const cloud of this.clouds) {
      // Slow drift with the wind, wrapping around the valley.
      const span = 100;
      let x = cloud.base.x + elapsed * drift * cloud.speed + Math.sin(elapsed * 0.2 + cloud.phase) * 2;
      x = ((x + span / 2) % span + span) % span - span / 2;
      const z = cloud.base.z + Math.sin(elapsed * 0.13 + cloud.phase) * 3;
      const y = cloud.base.y + Math.sin(elapsed * 0.31 + cloud.phase) * 0.9;

      for (const puff of cloud.puffs) {
        puff.position.set(x + puff.userData.offset.x, y + puff.userData.offset.y, z + puff.userData.offset.z);
        const size = puff.userData.baseSize * cloud.scale * lerp(0.32, 1.25, grow);
        puff.scale.set(size, size * 0.82, 1);
        puff.material.opacity = grow * (0.5 + 0.34 * (1 - raining));
        // Full, raining clouds look grey and heavy.
        const grey = lerp(1, 0.62, clamp(fill, 0, 1) * 0.75 + raining * 0.25);
        puff.material.color.setRGB(grey, grey * 0.995, grey * 1.005);
      }
    }
    this.group.visible = grow > 0.01;
  }
}

/* ------------------------------------------------------------------ */
/* Generic rising particle system (vapour + transpiration)            */
/* ------------------------------------------------------------------ */

const PARTICLE_VERT = /* glsl */ `
  attribute float aSize;   // size in WORLD units (e.g. 0.4)
  attribute float aAlpha;
  uniform float uPixelScale; // pixels per world unit at distance 1
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    // Convert a world-space size into a pixel size for this depth.
    gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 1.0, 90.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a = smoothstep(0.5, 0.06, d) * vAlpha * uOpacity;
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`;

class RisingParticles {
  constructor(scene, { count, color, size, area, speed, life }) {
    this.count = count;
    this.area = area;
    this.speed = speed;
    this.life = life;
    this.rand = makeRandom(1919 + count);

    const geo = new THREE.BufferGeometry();
    this.positions = new Float32Array(count * 3);
    this.sizes = new Float32Array(count);
    this.alphas = new Float32Array(count);
    this.particles = [];

    for (let i = 0; i < count; i++) {
      this.particles.push(this.spawn(true));
      this.sizes[i] = size * (0.65 + this.rand() * 0.8);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: 0.85 },
        uPixelScale: { value: 900 },
      },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.name = 'vapour';
    scene.add(this.points);
  }

  spawn(initial = false) {
    const a = this.rand() * Math.PI * 2;
    const r = Math.sqrt(this.rand()) * this.area.radius;
    return {
      x: this.area.cx + Math.cos(a) * r * this.area.stretchX,
      z: this.area.cz + Math.sin(a) * r * this.area.stretchZ,
      y: this.area.y + (initial ? this.rand() * this.life * this.speed : 0),
      vx: (this.rand() - 0.5) * 0.25,
      vz: (this.rand() - 0.5) * 0.25,
      t: initial ? this.rand() * this.life : 0,
      life: this.life * (0.7 + this.rand() * 0.6),
      wobble: this.rand() * Math.PI * 2,
    };
  }

  /**
   * @param {number} dt seconds
   * @param {number} intensity 0..1 share of particles to show
   * @param {number} wind wind speed
   */
  update(dt, intensity, wind) {
    const active = Math.max(0, Math.min(this.count, Math.round(this.count * clamp(intensity, 0, 1))));
    const pos = this.positions;
    const alpha = this.alphas;
    for (let i = 0; i < this.count; i++) {
      const p = this.particles[i];
      if (i >= active) {
        alpha[i] = 0;
        // keep them parked far below so they cost nothing visually
        pos[i * 3 + 1] = -999;
        continue;
      }
      p.t += dt;
      if (p.t > p.life) {
        Object.assign(p, this.spawn());
      }
      const climb = this.speed * (0.6 + 0.6 * clamp(intensity, 0, 1));
      p.y += climb * dt;
      p.x += (p.vx + wind * 0.06) * dt + Math.sin(p.t * 2.1 + p.wobble) * 0.012;
      p.z += p.vz * dt + Math.cos(p.t * 1.7 + p.wobble) * 0.012;

      const fadeIn = clamp(p.t / (p.life * 0.18), 0, 1);
      const fadeOut = clamp(1 - p.t / p.life, 0, 1);
      alpha[i] = fadeIn * fadeOut * 0.95;
      pos[i * 3] = p.x;
      pos[i * 3 + 1] = p.y;
      pos[i * 3 + 2] = p.z;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aAlpha.needsUpdate = true;
    this.points.material.uniforms.uOpacity.value = 0.8;
    this.points.visible = intensity > 0.01;
  }
}

/* ------------------------------------------------------------------ */
/* Rain                                                               */
/* ------------------------------------------------------------------ */

class RainField {
  constructor(scene, quality) {
    this.count = quality === 'low' ? 900 : 2000;
    this.rand = makeRandom(2025);
    this.drops = [];
    this.positions = new Float32Array(this.count * 3);
    this.speeds = new Float32Array(this.count);
    this.sizes = new Float32Array(this.count);
    this.alpha = new Float32Array(this.count);
    this.area = { cx: -1, cz: 8, radius: 22 };

    for (let i = 0; i < this.count; i++) {
      this.drops.push(this.spawn(true));
      this.sizes[i] = 0.055 + this.rand() * 0.075;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#cfeaf8') },
        uOpacity: { value: 0.9 },
        uPixelScale: { value: 900 },
      },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.name = 'rain';
    scene.add(this.points);
  }

  spawn(initial = false) {
    const a = this.rand() * Math.PI * 2;
    const r = Math.sqrt(this.rand()) * this.area.radius;
    const x = this.area.cx + Math.cos(a) * r;
    const z = this.area.cz + Math.sin(a) * r;
    return {
      x,
      z,
      y: initial ? 2 + this.rand() * 26 : 24 + this.rand() * 6,
      speed: 17 + this.rand() * 9,
    };
  }

  /**
   * @param {number} dt seconds
   * @param {number} intensity 0..1
   * @param {number} wind
   */
  update(dt, intensity, wind) {
    const active = Math.round(this.count * clamp(intensity, 0, 1));
    const pos = this.positions;
    const alpha = this.alpha;
    for (let i = 0; i < this.count; i++) {
      if (i >= active) {
        alpha[i] = 0;
        pos[i * 3 + 1] = -999;
        continue;
      }
      let d = this.drops[i];
      d.y -= d.speed * dt * 1.7;
      d.x += wind * 0.5 * dt;
      const ground = terrainHeight(d.x, d.z);
      if (d.y < Math.max(ground, 0.1)) {
        d = this.spawn();
        this.drops[i] = d;
      }
      pos[i * 3] = d.x;
      pos[i * 3 + 1] = d.y;
      pos[i * 3 + 2] = d.z;
      alpha[i] = 0.7;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aAlpha.needsUpdate = true;
    this.points.visible = intensity > 0.01;
  }
}

/* ------------------------------------------------------------------ */
/* Flowing chevrons along a curve (runoff, infiltration, flow arrows)  */
/* ------------------------------------------------------------------ */

class FlowPath {
  constructor(scene, points, { color, count = 6, size = 0.55, closed = false }) {
    this.curve = new THREE.CatmullRomCurve3(points, closed, 'catmullrom', 0.4);
    this.group = new THREE.Group();
    this.chevrons = [];
    this.t = 0;
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: new THREE.Color(color),
      emissiveIntensity: 0.35,
      roughness: 0.4,
      transparent: true,
      opacity: 0.9,
    });
    const geo = new THREE.ConeGeometry(size, size * 2.4, 8);
    for (let i = 0; i < count; i++) {
      const cone = new THREE.Mesh(geo, mat.clone());
      cone.userData.offset = i / count;
      this.group.add(cone);
      this.chevrons.push(cone);
    }
    // A faint guide line makes the pathway readable when flow is low.
    const lineGeo = new THREE.TubeGeometry(this.curve, 60, 0.055, 5, closed);
    const lineMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });
    this.line = new THREE.Mesh(lineGeo, lineMat);
    this.group.add(this.line);
    this.group.userData.flowPath = this;
    scene.add(this.group);
  }

  update(dt, intensity, elapsed) {
    const speed = 0.09 + clamp(intensity, 0, 1) * 0.35;
    this.t = (this.t + dt * speed) % 1;
    const visible = intensity > 0.02;
    this.group.visible = visible;
    if (!visible) return;
    for (const cone of this.chevrons) {
      const u = (this.t + cone.userData.offset) % 1;
      const p = this.curve.getPointAt(u);
      const tangent = this.curve.getTangentAt(u);
      cone.position.copy(p);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent.normalize());
      const s = 0.55 + clamp(intensity, 0, 1) * 0.85;
      cone.scale.setScalar(s);
      cone.material.opacity = clamp(0.22 + intensity * 0.9, 0.2, 1);
    }
    this.line.material.opacity = 0.08 + clamp(intensity, 0, 1) * 0.22;
  }
}

/* ------------------------------------------------------------------ */
/* Underground water in the cutaway                                   */
/* ------------------------------------------------------------------ */

class UndergroundWater {
  constructor(scene, cutaway) {
    this.cutaway = cutaway;
    this.bounds = cutaway.userData.bounds;
    this.layers = cutaway.userData.layers;
    const b = this.bounds;

    // The aquifer layer's height is animated from the groundwater store.
    this.aquifer = this.layers.aquifer;

    // A bright water-table line on the top surface of the aquifer.
    const lineGeo = new THREE.PlaneGeometry(b.w + 0.06, 0.16);
    this.table = new THREE.Mesh(
      lineGeo,
      new THREE.MeshBasicMaterial({
        color: '#d8f4ff',
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    // A glowing strip on the exposed front face marks the water table.
    this.frontZ = b.z - b.d / 2 - 0.02;
    this.table.position.set(b.x, this.aquifer.top, this.frontZ);
    scene.add(this.table);

    // Infiltration drops falling down through the soil layers.
    this.dropCount = 130;
    this.rand = makeRandom(4141);
    this.drops = [];
    this.positions = new Float32Array(this.dropCount * 3);
    this.sizes = new Float32Array(this.dropCount);
    this.alphas = new Float32Array(this.dropCount);
    for (let i = 0; i < this.dropCount; i++) {
      this.drops.push(this.spawnDrop());
      this.sizes[i] = 0.09 + this.rand() * 0.09;
    }
    const dropGeo = new THREE.BufferGeometry();
    dropGeo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    dropGeo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    dropGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    const dropMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#9adcf5') },
        uOpacity: { value: 1 },
        uPixelScale: { value: 900 },
      },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
    });
    this.dropsMesh = new THREE.Points(dropGeo, dropMat);
    this.dropsMesh.frustumCulled = false;
    this.dropsMesh.name = 'infiltration';
    scene.add(this.dropsMesh);

    // Ripple rings on the water table.
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.24, 0.34, 26);
    ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color: '#d8f4ff',
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      ring.position.set(b.x - 6 + i * 4, this.aquifer.top, b.z - 1.6 + (i % 2 ? 1.1 : 0));
      ring.userData.phase = i / 4;
      scene.add(ring);
      this.rings.push(ring);
    }
  }

  spawnDrop() {
    const b = this.bounds;
    return {
      x: b.x - b.w / 2 + 1.2 + this.rand() * (b.w - 2.4),
      z: b.z - b.d / 2 + 1 + this.rand() * (b.d - 2),
      y: b.topY - 0.4,
      speed: 1.1 + this.rand() * 1.4,
    };
  }

  update(dt, infiltrationRate, groundwaterFill, elapsed, dischargeRate = 0) {
    const b = this.bounds;
    const fill = clamp(groundwaterFill, 0, 1);

    // The saturated aquifer grows and shrinks with stored groundwater.
    const aquiferH = lerp(0.5, this.aquifer.h, fill);
    this.aquifer.mesh.scale.y = aquiferH / this.aquifer.h;
    const baseY = this.aquifer.y - this.aquifer.h / 2;
    this.aquifer.mesh.position.y = baseY + aquiferH / 2;
    const tableY = baseY + aquiferH;
    this.aquifer.mesh.material.opacity = lerp(0.32, 0.72, fill);
    this.table.position.y = tableY;
    this.table.material.opacity = 0.55 + 0.4 * fill;

    // Infiltration drops: how many and how fast depends on the real rate.
    const intensity = clamp(infiltrationRate / 26, 0, 1);
    const active = Math.round(this.dropCount * intensity);
    const pos = this.positions;
    const alpha = this.alphas;
    for (let i = 0; i < this.dropCount; i++) {
      if (i >= active) {
        alpha[i] = 0;
        pos[i * 3 + 1] = -999;
        continue;
      }
      const d = this.drops[i];
      d.y -= d.speed * dt;
      if (d.y < tableY + 0.05) this.drops[i] = this.spawnDrop();
      pos[i * 3] = d.x;
      pos[i * 3 + 1] = d.y;
      pos[i * 3 + 2] = d.z;
      alpha[i] = 0.95;
    }
    this.dropsMesh.geometry.attributes.position.needsUpdate = true;
    this.dropsMesh.geometry.attributes.aAlpha.needsUpdate = true;
    this.dropsMesh.visible = intensity > 0.02;

    for (const ring of this.rings) {
      const t = (elapsed * 0.38 + ring.userData.phase) % 1;
      ring.position.y = tableY + 0.01;
      ring.scale.setScalar(0.4 + t * 2.2);
      ring.material.opacity = (1 - t) * 0.5 * (0.2 + intensity);
      ring.visible = fill > 0.02;
    }
  }

  setVisible(v) {
    this.table.visible = v;
    this.dropsMesh.visible = v && this.dropsMesh.parent !== null;
    this.rings.forEach((r) => (r.visible = v));
  }

  setPixelScale(scale) {
    if (this.dropsMesh.material.uniforms?.uPixelScale) {
      this.dropsMesh.material.uniforms.uPixelScale.value = scale;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Main visual controller                                             */
/* ------------------------------------------------------------------ */

export class WaterVisuals {
  constructor(scene, quality = 'high') {
    this.scene = scene;
    this.quality = quality;
    this.sky = buildSky(scene);
    this.sun = buildSun(scene);
    this.clouds = new CloudField(scene, quality);

    this.vapour = new RisingParticles(scene, {
      count: quality === 'low' ? 320 : 700,
      color: '#dff3fb',
      size: 0.6,
      area: { cx: LAKE_CENTER.x, cz: LAKE_CENTER.y, radius: 13, stretchX: 1.1, stretchZ: 0.9, y: 0.4 },
      speed: 3.4,
      life: 7.5,
    });

    this.transpiration = new RisingParticles(scene, {
      count: quality === 'low' ? 120 : 260,
      color: '#d9f0e4',
      size: 0.4,
      area: { cx: 6, cz: 20, radius: 20, stretchX: 1.2, stretchZ: 1, y: 1.2 },
      speed: 2.6,
      life: 6,
    });

    this.rain = new RainField(scene, quality);

    // Runoff path: a few streams from the slopes down into the lake.
    const runoffA = [
      new THREE.Vector3(-25, 0.6, -12),
      new THREE.Vector3(-18, 0.4, -2),
      new THREE.Vector3(-12, 0.2, 3),
      new THREE.Vector3(-6, 0.08, 6),
    ];
    const runoffB = [
      new THREE.Vector3(22, 0.5, -6),
      new THREE.Vector3(16, 0.3, 1),
      new THREE.Vector3(10, 0.15, 6),
      new THREE.Vector3(4, 0.08, 8),
    ];
    this.runoffA = new FlowPath(scene, runoffA, { color: '#7fc5e2', count: 5, size: 0.36 });
    this.runoffB = new FlowPath(scene, runoffB, { color: '#7fc5e2', count: 5, size: 0.36 });

    // The river runs from the mountains into the lake.
    this.riverFlow = new FlowPath(scene, riverPath(), { color: '#9fd9ee', count: 8, size: 0.34 });

    // Underground infiltration arrow path (down into the cutaway).
    const infil = [
      new THREE.Vector3(30, 0.1, 36),
      new THREE.Vector3(30, -1.6, 36),
      new THREE.Vector3(30, -3.4, 36),
    ];
    this.infiltrationFlow = new FlowPath(scene, infil, { color: '#8ed4ee', count: 4, size: 0.32 });

    this.scene.add(this.clouds.group);
  }

  attachCutaway(cutaway) {
    this.cutaway = cutaway;
    this.underground = new UndergroundWater(this.scene, cutaway);
  }

  /**
   * Update every visual from the current simulation snapshot.
   * @param {number} dt real seconds
   * @param {object} sim WaterSimulation instance
   * @param {number} elapsed total seconds
   * @param {number} speed playback speed (visual drift only)
   */
  update(dt, sim, elapsed, speed = 1) {
    const s = sim.stores;
    const r = sim.rates;
    const c = sim.controls;

    /* --- sunlight & sky ------------------------------------------ */
    const sunF = clamp(c.sunlight / 100, 0, 1);
    this.sun.glow.material.opacity = 0.25 + sunF * 0.7;
    this.sun.halo.material.opacity = 0.08 + sunF * 0.32;
    this.sun.core.material.color.setRGB(1, lerp(0.86, 0.97, sunF), lerp(0.66, 0.86, sunF));
    this.sun.group.position.copy(this.sun.direction.clone().multiplyScalar(230));
    const skyU = this.sky.material.uniforms;
    skyU.uSunStrength.value = 0.15 + sunF * 0.95;
    const dusk = new THREE.Color('#c3cfd6');
    const dayTop = new THREE.Color('#4f93c9');
    skyU.uTop.value.copy(dusk).lerp(dayTop, sunF);
    skyU.uMid.value.setRGB(lerp(0.6, 0.66, sunF), lerp(0.71, 0.81, sunF), lerp(0.76, 0.89, sunF));
    skyU.uBottom.value.setRGB(lerp(0.86, 0.91, sunF), lerp(0.88, 0.94, sunF), lerp(0.86, 0.93, sunF));

    /* --- cloud water --------------------------------------------- */
    const fill = clamp(s.cloud / 240, 0, 1);
    const rainIntensity = clamp(r.precipitation / 34, 0, 1);
    this.clouds.update(fill, c.wind, elapsed, rainIntensity);

    /* --- vapour + transpiration ----------------------------------- */
    const evapIntensity = clamp(r.evaporation / 26, 0, 1);
    const transpIntensity = clamp(r.transpiration / 9, 0, 1);
    this.vapour.update(dt, evapIntensity, c.wind);
    this.transpiration.update(dt, transpIntensity * 0.8, c.wind);

    /* --- rain ----------------------------------------------------- */
    this.rain.update(dt, rainIntensity, c.wind);

    /* --- flows ---------------------------------------------------- */
    const runoffIntensity = clamp(r.runoff / 26, 0, 1);
    const infilIntensity = clamp(r.infiltration / 30, 0, 1);
    this.runoffA.update(dt, runoffIntensity, elapsed);
    this.runoffB.update(dt, runoffIntensity, elapsed);
    this.riverFlow.update(dt, clamp(0.12 + r.discharge / 6, 0, 1), elapsed);
    this.infiltrationFlow.update(dt, infilIntensity, elapsed);

    /* --- underground ---------------------------------------------- */
    if (this.underground) {
      const gwFill = clamp(s.groundwater / 300, 0, 1);
      this.underground.update(dt, r.percolation * 7 + r.infiltration * 0.6, gwFill, elapsed, r.discharge);
    }
  }

  /** Pixel scale = drawing-buffer height / (2*tan(fov/2)). */
  setPixelScale(scale) {
    this.pixelScale = scale;
    const mats = [this.vapour.points.material, this.transpiration.points.material, this.rain.points.material];
    for (const m of mats) if (m.uniforms?.uPixelScale) m.uniforms.uPixelScale.value = scale;
    if (this.underground) this.underground.setPixelScale(scale);
  }

  /** Total visible particle budget, used by the quality setting. */
  setQuality(quality) {
    this.quality = quality;
    this.vapour.points.visible = quality === 'high' || true;
  }
}
