/* =====================================================================
   scene.js — the Solar Explorer 3D world
   ---------------------------------------------------------------------
   Structure
   ---------
     scene
      ├─ starfield (Points)
      ├─ sunGroup (glowing Sun + point light)
      ├─ orbitGroup        → one thin ring per planet
      ├─ planetGroup       → one orbital pivot per planet
      │    └─ tiltGroup    → tiltGroup holds the tilt, the mesh spins
      │         └─ mesh
      ├─ earthGroup        → Earth + Moon pivot (for the Earth–Moon view)
      └─ belt (InstancedMesh of asteroid chunks)

   The simulation clock lives on the Sun object: `setSimTime(days)`.
   Angles are computed from total elapsed days, so pausing and resuming
   never makes a planet jump.
   ===================================================================== */

import * as THREE from 'three';
import {
  createRenderer,
  createCamera,
  createControls,
  attachResize,
  pixelRatioFor,
} from '../shared/renderer.js';
import { clamp, lerp, easeInOutCubic, makeRandom, DEG2RAD } from '../shared/utils.js';
import { PLANETS, MOON, SUN, getPlanet } from './planets.js';
import { getPlanetTexture, getRingTexture, getMoonTexture, glowTexture } from './textures.js';

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  uniform float uPixelScale;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 0.8, 60.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const STAR_FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), a);
    #include <colorspace_fragment>
  }
`;

export class SolarScene {
  constructor(canvas, labelHost, { quality = 'high', onSelect } = {}) {
    this.canvas = canvas;
    this.labelHost = labelHost;
    this.quality = quality;
    this.onSelect = onSelect || (() => {});
    this.simDays = 0;
    this.labelsVisible = true;
    this.orbitsVisible = true;
    this.rotationOn = true;
    this.revolutionOn = true;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.mode = 'overview';
    this.selectedId = null;
    this.elapsed = 0;
    this.spinOnly = 0; // extra spin for the Earth Lab

    this.renderer = createRenderer(canvas);
    if (!this.renderer) throw new Error('WebGL is not available');
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#050912');
    this.camera = createCamera(58, 0.1, 4000);
    this.camera.position.set(80, 100, 118);

    this.controls = createControls(this.camera, canvas, {
      minDistance: 3.2,
      maxDistance: 520,
      maxPolarAngle: Math.PI * 0.94,
      minPolarAngle: 0.04,
    });
    this.controls.target.set(0, 0, 0);
    this.controls.update();

    this.qualityRef = { current: quality };
    this.resize = attachResize(this.renderer, this.camera, canvas, this.qualityRef);
    this.resize.apply();

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pickTargets = [];
    this.raycastEnabled = true;

    this._buildStars();
    this._buildLights();
    this._buildSun();
    this._buildPlanets();
    this._buildBelt();
    this._buildLabels();
    this._bindPointer();

    this.cameraTween = null;
    this._onViewportChange = () => {
      this.resize.apply();
      if (this.mode === 'overview') this.overviewCamera({ instant: true });
    };
    window.addEventListener('orientationchange', this._onViewportChange);
  }

  /* ---------------------------------------------------------------- */
  _buildStars() {
    const count = this.quality === 'low' ? 1400 : 3200;
    const rand = makeRandom(2468);
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alpha = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Evenly spread on a big sphere around the scene.
      const u = rand();
      const v = rand();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 900 + rand() * 500;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.7;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      sizes[i] = 0.9 + Math.pow(rand(), 3) * 4.2;
      alpha[i] = 0.35 + rand() * 0.65;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERT,
      fragmentShader: STAR_FRAG,
      uniforms: { uPixelScale: { value: 900 } },
      transparent: true,
      depthWrite: false,
    });
    this.starMaterial = mat;
    this.stars = new THREE.Points(geo, mat);
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);

    // A faint Milky Way band of dust.
    const bandCount = this.quality === 'low' ? 300 : 700;
    const band = new THREE.BufferGeometry();
    const bp = new Float32Array(bandCount * 3);
    const bs = new Float32Array(bandCount);
    const ba = new Float32Array(bandCount);
    for (let i = 0; i < bandCount; i++) {
      const theta = rand() * Math.PI * 2;
      const spread = (rand() - 0.5) * 0.28;
      const r = 1000;
      bp[i * 3] = Math.cos(theta) * r;
      bp[i * 3 + 1] = Math.sin(spread + Math.PI * 0.16) * r * 0.55 + (rand() - 0.5) * 40;
      bp[i * 3 + 2] = Math.sin(theta) * r;
      bs[i] = 1.6 + rand() * 2.6;
      ba[i] = 0.05 + rand() * 0.14;
    }
    band.setAttribute('position', new THREE.BufferAttribute(bp, 3));
    band.setAttribute('aSize', new THREE.BufferAttribute(bs, 1));
    band.setAttribute('aAlpha', new THREE.BufferAttribute(ba, 1));
    const bandMesh = new THREE.Points(band, mat.clone());
    bandMesh.frustumCulled = false;
    this.scene.add(bandMesh);
  }

  _buildLights() {
    // The Sun is the only real light source.
    this.sunLight = new THREE.PointLight('#fff4dc', 5.2, 0, 0.55);
    this.sunLight.position.set(0, 0, 0);
    this.scene.add(this.sunLight);
    // A tiny ambient fill keeps the night side readable for students.
    this.ambient = new THREE.AmbientLight('#9dbbe8', 0.42);
    this.scene.add(this.ambient);
  }

  _buildSun() {
    const group = new THREE.Group();
    group.name = 'sun';

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(SUN.radius, 48, 32),
      new THREE.MeshBasicMaterial({ map: getPlanetTexture('sun'), color: '#ffd979' })
    );
    core.userData.bodyId = 'sun';
    group.add(core);
    this.pickTargets.push(core);

    // Emissive glow sprites (cheap and soft — no heavy bloom pass).
    const glow1 = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture('rgba(255,224,150,1)'),
        color: '#ffd483',
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    glow1.scale.setScalar(SUN.radius * 4.4);
    group.add(glow1);

    const glow2 = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture('rgba(255,244,214,1)'),
        color: '#fff1c4',
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    glow2.scale.setScalar(SUN.radius * 7);
    group.add(glow2);

    // A faint corona ring facing the camera.
    const coronaGeo = new THREE.RingGeometry(SUN.radius * 1.02, SUN.radius * 1.22, 64);
    const corona = new THREE.Mesh(
      coronaGeo,
      new THREE.MeshBasicMaterial({
        color: '#ffd479',
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    group.add(corona);

    this.scene.add(group);
    this.sun = { group, core, glow1, glow2, corona };
  }

  _buildPlanets() {
    this.orbitGroup = new THREE.Group();
    this.scene.add(this.orbitGroup);
    this.planetGroup = new THREE.Group();
    this.scene.add(this.planetGroup);

    this.planets = [];
    this.bodyMeshes = {};

    for (const p of PLANETS) {
      /* --- orbit path (thin ring, slightly brighter towards the sun) */
      const orbitGeo = new THREE.RingGeometry(p.orbitRadius - 0.055, p.orbitRadius + 0.055, 220);
      orbitGeo.rotateX(-Math.PI / 2);
      const orbitMat = new THREE.MeshBasicMaterial({
        color: '#7f97c4',
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const orbit = new THREE.Mesh(orbitGeo, orbitMat);
      orbit.userData.planetId = p.id;
      this.orbitGroup.add(orbit);

      /* --- pivot that carries the planet around the Sun */
      const pivot = new THREE.Group();
      // A fixed starting angle per planet: the inner planets start apart
      // from each other instead of overlapping on day 0.
      pivot.rotation.y = p.startAngle;
      this.planetGroup.add(pivot);

      /* --- the planet hangs off the pivot at its orbital radius, and
             the tilt group only tilts the planet, never the orbit --- */
      const holder = new THREE.Group();
      holder.position.x = p.orbitRadius;
      pivot.add(holder);

      const tilt = new THREE.Group();
      tilt.rotation.z = p.tiltDeg * DEG2RAD;
      holder.add(tilt);

      const mat = new THREE.MeshStandardMaterial({
        map: getPlanetTexture(p.textureStyle),
        roughness: p.textureStyle === 'earth' ? 0.72 : 0.86,
        metalness: 0.02,
        emissive: new THREE.Color(p.color).multiplyScalar(0.16),
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.scaleRadius, 48, 32), mat);
      mesh.position.set(0, 0, 0);
      mesh.userData.bodyId = p.id;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      tilt.add(mesh);
      this.pickTargets.push(mesh);
      this.bodyMeshes[p.id] = mesh;

      /* --- Earth gets a day/night terminator and a draggable marker */
      if (p.id === 'earth') {
        this._buildEarthMarker(mesh, p);

        // A black-out night side, made with a custom shader that fades
        // out everything facing away from the Sun. It sits just above the
        // surface so the illuminated hemisphere stays clean.
        const nightMat = new THREE.ShaderMaterial({
          uniforms: {
            uSunDir: { value: new THREE.Vector3(1, 0, 0) },
            uStrength: { value: this.nightStrength ?? 0.9 },
          },
          vertexShader: /* glsl */ `
            varying vec3 vNormalW;
            void main() {
              vNormalW = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform vec3 uSunDir;
            uniform float uStrength;
            varying vec3 vNormalW;
            void main() {
              float lit = dot(normalize(vNormalW), normalize(uSunDir));
              // 1 on the dark side, 0 on the lit side, soft at the terminator
              float darkness = smoothstep(0.16, -0.16, lit) * uStrength;
              gl_FragColor = vec4(0.02, 0.035, 0.07, darkness * 0.86);
              #include <colorspace_fragment>
            }
          `,
          transparent: true,
          depthWrite: false,
        });
        const nightShell = new THREE.Mesh(
          new THREE.SphereGeometry(p.scaleRadius * 1.008, 48, 32),
          nightMat
        );
        tilt.add(nightShell);
        this.earthNightShell = nightShell;
      }

      /* --- atmosphere shell for a soft limb */
      if (p.atmosphere) {
        const atmo = new THREE.Mesh(
          new THREE.SphereGeometry(p.scaleRadius * 1.055, 32, 24),
          new THREE.MeshBasicMaterial({
            color: p.atmosphere.color,
            transparent: true,
            opacity: p.atmosphere.opacity,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        tilt.add(atmo);
      }

      /* --- rings */
      if (p.rings) {
        const ringGeo = new THREE.RingGeometry(
          p.scaleRadius * p.rings.inner,
          p.scaleRadius * p.rings.outer,
          96,
          1
        );
        ringGeo.rotateX(-Math.PI / 2.05);
        const ringMat = new THREE.MeshBasicMaterial({
          map: getRingTexture(),
          color: p.rings.color,
          transparent: true,
          opacity: p.rings.opacity,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.userData.bodyId = p.id;
        tilt.add(ring);
        this.pickTargets.push(ring);
      }

      /* --- the Moon, attached to Earth's pivot */
      let moonPivot = null;
      let moonMesh = null;
      if (p.id === 'earth') {
        moonPivot = new THREE.Group();
        mesh.add(moonPivot);
        // The moon mesh is offset from Earth's centre.
        moonMesh = new THREE.Mesh(
          new THREE.SphereGeometry(MOON.scaleRadius, 32, 20),
          new THREE.MeshStandardMaterial({
            map: getMoonTexture(),
            roughness: 0.95,
            metalness: 0,
          })
        );
        moonMesh.position.set(MOON.orbitRadius, 0, 0);
        moonMesh.userData.bodyId = 'moon';
        moonPivot.add(moonMesh);
        this.pickTargets.push(moonMesh);
        this.bodyMeshes.moon = moonMesh;
      }

      this.planets.push({ data: p, pivot, tilt, mesh, orbit, moonPivot, moonMesh });
    }
  }

  /**
   * A small orange pin that sits on Earth's surface at a chosen
   * longitude/latitude. Parents it to Earth's mesh so it spins with the
   * planet — that is what makes the day/night demonstration work.
   */
  _buildEarthMarker(mesh, planetData) {
    const group = new THREE.Group();
    group.name = 'earth-marker';

    const pin = new THREE.Mesh(
      new THREE.SphereGeometry(planetData.scaleRadius * 0.055, 16, 12),
      new THREE.MeshBasicMaterial({ color: '#ff9a3d' })
    );
    pin.position.y = planetData.scaleRadius * 1.02;
    group.add(pin);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(planetData.scaleRadius * 0.08, planetData.scaleRadius * 0.13, 24),
      new THREE.MeshBasicMaterial({
        color: '#ffb86b',
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo.position.y = planetData.scaleRadius * 1.005;
    halo.rotation.x = -Math.PI / 2;
    group.add(halo);

    // A short line from the surface, so the marker reads at a distance.
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(planetData.scaleRadius * 0.008, planetData.scaleRadius * 0.008, planetData.scaleRadius * 0.34, 6),
      new THREE.MeshBasicMaterial({ color: '#ffb86b', transparent: true, opacity: 0.7 })
    );
    stem.position.y = planetData.scaleRadius * 1.17;
    group.add(stem);

    mesh.add(group);
    this.earthMarkerGroup = group;
    this.earthMarkerPlanetRadius = planetData.scaleRadius;
    this.setEarthMarker(78, 25);
  }

  /** Place the marker: longitude 0..360 (east), latitude -85..85. */
  setEarthMarker(lonDeg, latDeg) {
    if (!this.earthMarkerGroup) return;
    const lon = lonDeg * (Math.PI / 180);
    const lat = latDeg * (Math.PI / 180);
    // Standard sphere mapping in Three.js: +Z is longitude 0 at the equator.
    const r = 1;
    const x = Math.cos(lat) * Math.sin(lon) * r;
    const y = Math.sin(lat) * r;
    const z = Math.cos(lat) * Math.cos(lon) * r;
    const up = new THREE.Vector3(x, y, z).normalize();
    this.earthMarkerGroup.position.set(0, 0, 0);
    this.earthMarkerGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
  }

  resetEarthMarker() {
    this.setEarthMarker(78, 25);
  }

  /**
   * Convert a screen point into a longitude/latitude on Earth's surface.
   * Returns null when the pointer is not over the globe.
   */
  screenToEarthCoords(clientX, clientY) {
    const earthMesh = this.bodyMeshes.earth;
    if (!earthMesh) return null;
    const rect = this.canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(pointer, this.camera);
    const hits = this.raycaster.intersectObject(earthMesh, false);
    if (!hits.length) return null;
    const point = earthMesh.worldToLocal(hits[0].point.clone());
    point.normalize();
    const lat = Math.asin(clamp(point.y, -1, 1)) * (180 / Math.PI);
    const lon = Math.atan2(point.x, point.z) * (180 / Math.PI);
    return { lon: (lon + 360) % 360, lat };
  }

  _buildBelt() {
    const count = this.quality === 'low' ? 380 : 850;
    const rand = makeRandom(3322);
    const geo = new THREE.DodecahedronGeometry(0.085, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: '#9d9689',
      roughness: 0.95,
      metalness: 0.05,
      flatShading: true,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = 38.5 + rand() * 6.5;
      const y = (rand() - 0.5) * 2.4;
      p.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      q.setFromEuler(new THREE.Euler(rand() * 6, rand() * 6, rand() * 6));
      const sc = 0.5 + rand() * 1.7;
      s.set(sc, sc, sc);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.visible = true;
    this.belt = mesh;
    this.scene.add(mesh);
  }

  /* ---------------------------------------------------------------- */
  /* Labels                                                           */
  /* ---------------------------------------------------------------- */
  _buildLabels() {
    this.labels = {};
    const makeLabel = (body, text) => {
      const btn = document.createElement('button');
      btn.className = 'hotspot solar-label';
      btn.dataset.body = body.id;
      btn.textContent = text;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onSelect(body.id);
      });
      this.labelHost.appendChild(btn);
      return btn;
    };
    for (const p of PLANETS) {
      this.labels[p.id] = { el: makeLabel(p, p.id.toUpperCase()), anchor: null };
    }
    this.labels.sun = { el: makeLabel(SUN, 'SUN'), anchor: null };
    this.labelOrder = ['sun', ...PLANETS.map((p) => p.id)];
  }

  setLabelTexts(nameMap) {
    for (const [id, data] of Object.entries(this.labels)) {
      data.el.textContent = nameMap[id] || id;
    }
  }

  setLabelsVisible(v) {
    this.labelsVisible = v;
    for (const data of Object.values(this.labels)) data.el.style.display = v ? '' : 'none';
  }

  _updateLabels() {
    if (!this.labelsVisible) return;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const v = new THREE.Vector3();
    const used = [];
    const narrow = w < 640;

    // Where the Sun sits on screen: labels fan outwards from it, which keeps
    // them apart even when the planets are bunched up on a phone.
    const sunScreen = new THREE.Vector3(0, 0, 0).project(this.camera);
    const sunX = (sunScreen.x * 0.5 + 0.5) * w;
    const sunY = (-sunScreen.y * 0.5 + 0.5) * h;

    for (const id of this.labelOrder) {
      const data = this.labels[id];
      if (!data) continue;
      let anchorLocal = new THREE.Vector3();
      if (id === 'sun') {
        anchorLocal.set(0, SUN.radius, 0);
      } else {
        const p = this.planets.find((pl) => pl.data.id === id);
        if (!p) continue;
        p.mesh.getWorldPosition(anchorLocal);
        anchorLocal.y += p.data.scaleRadius * 1.05;
      }
      const world = anchorLocal.clone();
      v.copy(world).project(this.camera);
      const behind = v.z > 1;
      let x = (v.x * 0.5 + 0.5) * w;
      let y = (-v.y * 0.5 + 0.5) * h;
      const dist = this.camera.position.distanceTo(world);

      let visible = !behind && x > -80 && x < w + 80 && y > -40 && y < h + 40;
      // In planet-focus mode hide other labels to keep the view clean.
      if (this.mode === 'focus' && this.selectedId && id !== this.selectedId) visible = false;
      if (this.mode === 'size') visible = false;

      // Phones get smaller labels, so the collision boxes shrink too.
      const boxW = narrow ? 32 : 58;
      const boxH = narrow ? 13 : 20;
      const stepY = narrow ? 14 : 20;
      if (visible) {
        if (id !== 'sun') {
          // Push the label away from the Sun, in the direction it already lies.
          let dx = x - sunX;
          let dy = y - sunY;
          const len = Math.hypot(dx, dy) || 1;
          const out = narrow ? 20 : 12;
          dx /= len;
          dy /= len;
          x += dx * out;
          y += dy * out;
        }
        for (let attempt = 0; attempt < 8; attempt++) {
          const hit = used.some(
            (u) => Math.abs(u.x - x) < boxW && Math.abs(u.y - y) < boxH,
          );
          if (!hit) break;
          y -= stepY; // nudge upwards, like a stack of flags
        }
        // Keep the tag fully on screen (half-width plus a small margin).
        const halfW = (data.el.offsetWidth || 60) / 2 + 6;
        x = clamp(x, halfW, w - halfW);
        y = clamp(y, 16, h - 16);
        used.push({ x, y });
      }

      const alpha = visible ? clamp(1.25 - dist / 520, 0.25, 1) : 0;
      data.el.style.opacity = alpha.toFixed(2);
      data.el.style.pointerEvents = visible && alpha > 0.3 ? 'auto' : 'none';
      if (visible) {
        data.el.style.left = '0';
        data.el.style.top = '0';
        data.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    }
  }

  /* ---------------------------------------------------------------- */
  /* Picking                                                          */
  /* ---------------------------------------------------------------- */
  _bindPointer() {
    let downX = 0;
    let downY = 0;
    let downTime = 0;
    this._pointerDown = (e) => {
      downX = e.clientX;
      downY = e.clientY;
      downTime = performance.now();
    };
    this._pointerUp = (e) => {
      if (!this.raycastEnabled) return;
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved > 7 || performance.now() - downTime > 700) return; // a drag, not a click
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.pickTargets, false);
      if (hits.length) {
        const id = hits[0].object.userData.bodyId;
        if (id) this.onSelect(id);
      }
    };
    this.canvas.addEventListener('pointerdown', this._pointerDown);
    this.canvas.addEventListener('pointerup', this._pointerUp);
  }

  setRaycastEnabled(v) {
    this.raycastEnabled = v;
  }

  /* ---------------------------------------------------------------- */
  /* Simulation-driven motion                                         */
  /* ---------------------------------------------------------------- */
  setSimDays(days) {
    this.simDays = days;
  }

  /**
   * Place every planet according to the elapsed simulation days.
   * angle = 360° × (days / orbital period)
   * spin  = 360° × (days / rotation period)   (rotationDays uses sidereal)
   */
  _applyOrbitalPositions() {
    for (const p of this.planets) {
      const d = p.data;
      if (this.revolutionOn) {
        const orbitAngle = (this.simDays / d.orbitDays) * Math.PI * 2;
        p.pivot.rotation.y = orbitAngle + d.startAngle;
      }
      p.orbit.visible = this.orbitsVisible;
      if (this.rotationOn) {
        const spinAngle = (this.simDays / d.rotationDays) * Math.PI * 2;
        p.mesh.rotation.y = spinAngle;
      }
      if (p.moonPivot) {
        if (this.revolutionOn) {
          p.moonPivot.rotation.y = (this.simDays / MOON.orbitDays) * Math.PI * 2;
        }
        if (this.rotationOn) {
          p.moonMesh.rotation.y = (this.simDays / MOON.rotationDays) * Math.PI * 2;
        }
      }
    }
    // The Sun spins too, slowly.
    if (this.rotationOn) {
      this.sun.core.rotation.y = (this.simDays / SUN.rotationDays) * Math.PI * 2;
    }
  }

  /* ---------------------------------------------------------------- */
  /* Camera modes                                                     */
  /* ---------------------------------------------------------------- */
  getBodyWorldPosition(id) {
    if (id === 'sun') return new THREE.Vector3(0, 0, 0);
    const mesh = this.bodyMeshes[id];
    if (!mesh) return new THREE.Vector3();
    return mesh.getWorldPosition(new THREE.Vector3());
  }

  focusBody(id, { instant = false } = {}) {
    const body = getPlanet(id);
    if (!body) return;
    this.selectedId = id;
    this.mode = 'focus';
    const target = this.getBodyWorldPosition(id);
    const radius = id === 'moon' ? MOON.scaleRadius : id === 'sun' ? SUN.radius : body.scaleRadius;
    const dist = Math.max(radius * 4.2, id === 'moon' ? 3.4 : 4);
    const dir = new THREE.Vector3(0.62, 0.42, 0.78).normalize();
    const position = target.clone().add(dir.multiplyScalar(dist));
    this._moveCamera(position, target, 42, instant);
    for (const [lid, data] of Object.entries(this.labels)) {
      data.el.classList.toggle('is-active', lid === id);
    }
  }

  /**
   * How much of the screen does the outermost orbit fill?
   * 1.0 means it exactly touches the edge of the picture.
   */
  _orbitFill(position, target) {
    const cam = this.camera;
    const oldPos = cam.position.clone();
    const oldQuat = cam.quaternion.clone();
    cam.position.copy(position);
    cam.lookAt(target);
    cam.updateMatrixWorld(true);
    const v = new THREE.Vector3();
    const outer = Math.max(...this.planets.map((p) => p.data.orbitRadius)) + 4;
    let fill = 0;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      v.set(Math.cos(a) * outer, 0, Math.sin(a) * outer).add(target).project(cam);
      fill = Math.max(fill, Math.abs(v.x), Math.abs(v.y));
    }
    cam.position.copy(oldPos);
    cam.quaternion.copy(oldQuat);
    cam.updateMatrixWorld(true);
    return fill;
  }

  /**
   * Find the camera distance that makes the whole solar system (with a
   * comfortable margin) fit on screen. Wide laptops stay close; a tall
   * phone steps back and looks more from above.
   */
  _overviewPosition() {
    const target = new THREE.Vector3(-4, 0, 0);
    const narrow = (this.camera.aspect || 1.7) < 1.25;
    const base = narrow ? new THREE.Vector3(6, 150, 74) : new THREE.Vector3(80, 100, 118);
    const dir = base.clone().normalize();
    let dist = base.length();
    for (let i = 0; i < 40; i++) {
      const pos = target.clone().add(dir.clone().multiplyScalar(dist));
      const fill = this._orbitFill(pos, target);
      const want = narrow ? 0.98 : 0.84;
      if (fill > want + 0.04) dist *= 1.05;
      else if (fill < want - 0.04) dist *= 0.96;
      else break;
    }
    return { position: target.clone().add(dir.multiplyScalar(dist)), target };
  }

  overviewCamera({ instant = false } = {}) {
    this.mode = 'overview';
    this.selectedId = null;
    for (const data of Object.values(this.labels)) data.el.classList.remove('is-active');
    // Tilting the camera down lets all eight orbits fit in one frame.
    const fit = this._overviewPosition();
    this._moveCamera(fit.position, fit.target, 58, instant);
  }

  earthMoonCamera({ instant = false } = {}) {
    this.mode = 'earthmoon';
    const earth = this.getBodyWorldPosition('earth');
    const position = earth.clone().add(new THREE.Vector3(5.2, 3.1, 6.4));
    this._moveCamera(position, earth.clone(), 44, instant);
  }

  sizeComparisonCamera({ instant = false } = {}) {
    this.mode = 'size';
    this._moveCamera(new THREE.Vector3(0, 3, 30), new THREE.Vector3(0, 0, 0), 46, instant);
  }

  _moveCamera(position, target, fov, instant) {
    if (instant || this.reducedMotion) {
      this.camera.position.copy(position);
      this.controls.target.copy(target);
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
      this.controls.update();
      this.cameraTween = null;
      return;
    }
    this.cameraTween = {
      t: 0,
      duration: 1.35,
      fromPos: this.camera.position.clone(),
      toPos: position.clone(),
      fromTarget: this.controls.target.clone(),
      toTarget: target.clone(),
      fromFov: this.camera.fov,
      toFov: fov,
      // Follow a moving target (a planet keeps orbiting during the move).
      follow: target.clone(),
      followId: this.selectedId,
    };
    this.controls.enabled = false;
  }

  _updateCameraTween(dt) {
    if (!this.cameraTween) return;
    const tw = this.cameraTween;
    tw.t = Math.min(1, tw.t + dt / tw.duration);
    const e = easeInOutCubic(tw.t);
    this.camera.position.lerpVectors(tw.fromPos, tw.toPos, e);
    this.controls.target.lerpVectors(tw.fromTarget, tw.toTarget, e);
    this.camera.fov = lerp(tw.fromFov, tw.toFov, e);
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(this.controls.target);
    if (tw.t >= 1) {
      this.cameraTween = null;
      this.controls.enabled = true;
      this.controls.update();
    }
  }

  /** Keep a focused planet centred while it keeps moving. */
  _followSelected(dt) {
    if (this.mode !== 'focus' || !this.selectedId || this.cameraTween) return;
    const target = this.getBodyWorldPosition(this.selectedId);
    const delta = target.clone().sub(this.controls.target);
    // Move gently so the orbit motion looks natural, not glued.
    this.controls.target.addScaledVector(delta, Math.min(1, dt * 6));
    this.camera.position.addScaledVector(delta, Math.min(1, dt * 6));
    this.controls.update();
  }

  /* ---------------------------------------------------------------- */
  /* Update                                                           */
  /* ---------------------------------------------------------------- */
  update(dt, { showBelt = true } = {}) {
    this.elapsed += dt;

    // Pixel scale for point sprites: bufferHeight / (2*tan(fov/2))
    const bufH = this.renderer.domElement.height;
    const px = bufH / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    if (this.starMaterial) this.starMaterial.uniforms.uPixelScale.value = px;
    this._applyOrbitalPositions();

    // Gentle starfield drift and Sun pulsing.
    this.stars.rotation.y = this.elapsed * 0.0022;
    const pulse = 1 + Math.sin(this.elapsed * 0.9) * 0.012;
    this.sun.glow1.scale.setScalar(SUN.radius * 4.4 * pulse);
    this.sun.corona.rotation.z = this.elapsed * 0.05;
    if (this.sun.corona.lookAt) {
      // Keep the corona facing the camera so it reads as a glow ring.
      this.sun.corona.quaternion.copy(this.camera.quaternion);
    }

    // The Sun's direction, as seen from Earth (for the day/night shader).
    if (this.earthNightShell) {
      const earthPos = this.getBodyWorldPosition('earth');
      const sunDir = earthPos.clone().negate().normalize();
      // Convert the world direction into Earth-local space.
      const localDir = sunDir.clone().applyQuaternion(this.bodyMeshes.earth.getWorldQuaternion(new THREE.Quaternion()).invert());
      this.earthNightShell.material.uniforms.uSunDir.value.copy(localDir);
      this.earthNightShell.material.uniforms.uStrength.value = this.nightStrength ?? 0.92;
    }
    // Keep Earth's marker facing the camera nicely: pulse the halo.
    if (this.earthMarkerGroup) {
      const halo = this.earthMarkerGroup.children[1];
      if (halo) halo.material.opacity = 0.35 + Math.sin(this.elapsed * 2.6) * 0.2;
    }

    this.belt.visible = showBelt;
    if (showBelt) this.belt.rotation.y = this.simDays * 0.00022;

    this._updateCameraTween(dt);
    if (this.controls.enabled) this.controls.update();
    this._followSelected(dt);

    this.rebuildSizeGroup();
    this._updateLabels();
    this.renderer.render(this.scene, this.camera);
  }

  /* ---------------------------------------------------------------- */
  /* Size comparison mode: a separate group with true proportions    */
  /* ---------------------------------------------------------------- */
  ensureSizeGroup() {
    if (this.sizeGroup) return this.sizeGroup;
    const group = new THREE.Group();
    group.name = 'size-comparison';
    group.visible = false;
    this.scene.add(group);
    this.sizeGroup = group;
    this.sizeMeshes = {};
    return group;
  }

  rebuildSizeGroup() {
    const caption = document.getElementById('size-caption');
    if (caption) caption.classList.toggle('hidden', this.mode !== 'size');
    if (this.mode !== 'size') {
      if (this.sizeGroup) this.sizeGroup.visible = false;
      this.planetGroup.visible = true;
      this.orbitGroup.visible = this.orbitsVisible;
      this.sun.group.visible = true;
      this.belt.visible = false;
      return;
    }
    this.planetGroup.visible = false;
    this.orbitGroup.visible = false;
    this.sun.group.visible = false;
    const group = this.ensureSizeGroup();
    group.visible = true;
    this.belt.visible = false;
    if (group.userData.built) return;
    group.userData.built = true;

    // Diameters on a common scale: Jupiter (11.2 Earth radii) -> 2.9 units.
    const unit = 2.9 / 11.209;
    const order = ['jupiter', 'saturn', 'uranus', 'neptune', 'earth', 'venus', 'mars', 'mercury'];
    const gap = 1.5;
    let totalW = 0;
    for (const id of order) totalW += getPlanet(id).relativeRadius * unit * 2 + gap;
    totalW -= gap;
    let cursor = -totalW / 2;
    for (const id of order) {
      const body = getPlanet(id);
      const radius = body.relativeRadius * unit;
      const mat = new THREE.MeshStandardMaterial({
        map: getPlanetTexture(body.textureStyle),
        roughness: 0.82,
        metalness: 0.02,
        emissive: new THREE.Color(body.color).multiplyScalar(0.1),
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), mat);
      mesh.position.set(cursor + radius, 0, 0);
      mesh.userData.bodyId = id;
      mesh.rotation.z = (body.tiltDeg || 0) * DEG2RAD;
      group.add(mesh);
      this.sizeMeshes[id] = mesh;
      this.pickTargets.push(mesh);
      cursor += radius * 2 + gap;
    }
    group.position.set(0, 0, 0);
    this.sizeGroup.userData.totalW = totalW;
    // A dedicated light and camera-friendly framing for the lineup.
    this.sizeGroup.position.y = 0;
    this.sunLight.position.set(-14, 22, 34);
  }

  setQuality(quality) {
    this.quality = quality;
    this.resize.apply();
    this.renderer.setPixelRatio(pixelRatioFor(quality));
  }

  dispose() {
    window.removeEventListener('orientationchange', this._onViewportChange);
    this.canvas.removeEventListener('pointerdown', this._pointerDown);
    this.canvas.removeEventListener('pointerup', this._pointerUp);
    this.resize.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
    this.scene.clear();
    this.labelHost.innerHTML = '';
  }
}
