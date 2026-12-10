/* =====================================================================
   scene.js — puts the water lab together
   ---------------------------------------------------------------------
   • creates the renderer, camera and orbit controls
   • adds lights that follow the sunlight slider
   • builds the landscape and the animated water visuals
   • handles smooth camera moves between the six views
   • projects 3D anchor points to screen space so HTML labels sit on
     top of the right part of the scene
   ===================================================================== */

import * as THREE from 'three';
import {
  createRenderer,
  createCamera,
  createControls,
  attachResize,
  pixelRatioFor,
} from '../shared/renderer.js';
import { clamp, lerp, easeInOutCubic, makeRandom } from '../shared/utils.js';
import { buildLandscape, animateWater, LAKE_CENTER } from './landscape.js';
import { WaterVisuals } from './watervisuals.js';
import { t } from '../shared/i18n.js';

/* Camera view definitions: where the camera sits and what it looks at. */
const VIEWS = {
  overview: {
    position: new THREE.Vector3(46, 38, 84),
    target: new THREE.Vector3(-1, 9, -2),
    fov: 44,
  },
  evaporation: {
    position: new THREE.Vector3(-4, 7.5, 31),
    target: new THREE.Vector3(-2, 3.5, 8),
    fov: 50,
  },
  clouds: {
    position: new THREE.Vector3(18, 27, 46),
    target: new THREE.Vector3(0, 30, 4),
    fov: 52,
  },
  rain: {
    position: new THREE.Vector3(26, 16, 42),
    target: new THREE.Vector3(-2, 8, 6),
    fov: 50,
  },
  underground: {
    position: new THREE.Vector3(43, 15, 63),
    target: new THREE.Vector3(27, 2.4, 38),
    fov: 42,
  },
  cycle: {
    position: new THREE.Vector3(-56, 34, 74),
    target: new THREE.Vector3(0, 8, 2),
    fov: 46,
  },
};

/* Where each stage label (and hotspot) lives in the 3D world. */
const ANCHORS = {
  evaporation: new THREE.Vector3(-1.5, 4.2, 8),
  transpiration: new THREE.Vector3(7.5, 4.6, 20),
  condensation: new THREE.Vector3(1, 31, 4),
  precipitation: new THREE.Vector3(-7, 15, 16),
  collection: new THREE.Vector3(-12, 1.2, 12),
  runoff: new THREE.Vector3(17, 1.6, 0),
  infiltration: new THREE.Vector3(21.5, 4.4, 38),
  groundwater: new THREE.Vector3(27, 2.55, 37.4),
  table: new THREE.Vector3(37.5, 0.3, 40),
};

export class WaterScene {
  constructor(canvas, labelHost, { quality = 'high', onHotspot } = {}) {
    this.canvas = canvas;
    this.labelHost = labelHost;
    this.quality = quality;
    this.onHotspot = onHotspot || (() => {});

    this.renderer = createRenderer(canvas);
    if (!this.renderer) throw new Error('WebGL is not available');

    this.scene = new THREE.Scene();
    this.camera = createCamera(44, 0.5, 900);
    this.camera.position.copy(VIEWS.overview.position);

    this.controls = createControls(this.camera, canvas, {
      minDistance: 6,
      maxDistance: 210,
      maxPolarAngle: Math.PI * 0.495,
      minPolarAngle: 0.08,
    });
    this.controls.target.copy(VIEWS.overview.target);
    this.controls.update();

    this.qualityRef = { current: quality };
    this.resize = attachResize(this.renderer, this.camera, canvas, this.qualityRef);
    this.resize.apply();

    this._buildLights();
    this.landscape = buildLandscape(this.scene, quality);
    this.visuals = new WaterVisuals(this.scene, quality);
    this.visuals.attachCutaway(this.landscape.cutaway);
    this._buildSplashes(quality);
    this._buildLabels();

    this.cameraTween = null;
    this.currentView = 'overview';
    this.labelTick = 0;
    this.elapsed = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Debug hook used by the automated browser tests.
    window.__dbg = () => ({
      cam: this.camera.position.toArray().map((v) => +v.toFixed(2)),
      target: this.controls.target.toArray().map((v) => +v.toFixed(2)),
      view: this.currentView,
      tween: !!this.cameraTween,
      enabled: this.controls.enabled,
    });

    this._onViewportChange = () => {
      this.resize.apply();
      this.flyTo(this.currentView, { instant: true });
    };
    window.addEventListener('orientationchange', this._onViewportChange);
  }

  /* ---------------------------------------------------------------- */
  _buildLights() {
    this.hemi = new THREE.HemisphereLight('#dceefc', '#7d8558', 1.05);
    this.scene.add(this.hemi);

    this.sunLight = new THREE.DirectionalLight('#fff4dc', 2.4);
    this.sunLight.position.copy(this.visuals?.sun?.direction || new THREE.Vector3(-0.5, 0.7, -0.6)).multiplyScalar(80);
    this.sunLight.castShadow = true;
    const shadowSize = this.quality === 'low' ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 220;
    const d = 62;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0008;
    this.sunLight.shadow.normalBias = 0.03;
    this.sunLight.target.position.set(0, 0, 4);
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.fill = new THREE.DirectionalLight('#bcd6e8', 0.2);
    this.fill.position.set(40, 24, 40);
    this.scene.add(this.fill);

    // A soft light from the south lights the cutaway's exposed face so
    // students can always read the soil layers.
    this.cutawayLight = new THREE.DirectionalLight('#ffe9cc', 0.75);
    this.cutawayLight.position.set(30, 10, 74);
    this.cutawayLight.target.position.set(30, -3, 40);
    this.scene.add(this.cutawayLight);
    this.scene.add(this.cutawayLight.target);

    this.scene.fog = new THREE.Fog('#d5e4ee', 260, 520);
  }

  /* Rain splash rings on the lake surface. */
  _buildSplashes(quality) {
    const count = quality === 'low' ? 24 : 54;
    const geo = new THREE.RingGeometry(0.22, 0.34, 14);
    geo.rotateX(-Math.PI / 2);
    this.splashes = [];
    this.splashGroup = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color: '#e6f6ff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const rand = makeRandom(3040);
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(geo, mat.clone());
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 13;
      mesh.position.set(
        LAKE_CENTER.x + Math.cos(a) * r * 1.1,
        0.06,
        LAKE_CENTER.y + Math.sin(a) * r * 0.9
      );
      mesh.userData.phase = rand();
      mesh.userData.speed = 0.8 + rand() * 0.7;
      this.splashGroup.add(mesh);
      this.splashes.push(mesh);
    }
    this.scene.add(this.splashGroup);
  }

  /* ---------------------------------------------------------------- */
  /* HTML labels anchored to 3D points                                */
  /* ---------------------------------------------------------------- */
  _buildLabels() {
    this.labels = {};
    const defs = [
      ['evaporation', 'w.stage.evaporation', false],
      ['condensation', 'w.stage.condensation', false],
      ['precipitation', 'w.stage.precipitation', false],
      ['collection', 'w.stage.collection', false],
      ['transpiration', 'w.stage.transpiration', true],
      ['runoff', 'w.stage.runoff', true],
      ['infiltration', 'w.stage.infiltration', true],
      ['groundwater', 'w.stage.groundwater', true],
    ];
    for (const [key, i18nKey, soft] of defs) {
      const btn = document.createElement('button');
      btn.className = 'hotspot' + (soft ? ' is-soft' : '');
      btn.dataset.stage = key;
      btn.innerHTML = `<span class="hotspot-dot"></span><span class="hotspot-text"></span>`;
      btn.querySelector('.hotspot-text').textContent = t(i18nKey);
      btn.addEventListener('click', () => this.onHotspot(key));
      this.labelHost.appendChild(btn);
      this.labels[key] = { el: btn, anchor: ANCHORS[key], visible: false };
    }
    this.labelTextKeys = Object.fromEntries(defs.map(([k, i]) => [k, i]));
  }

  refreshLabelText() {
    for (const [key, data] of Object.entries(this.labels)) {
      data.el.querySelector('.hotspot-text').textContent = t(this.labelTextKeys[key]);
    }
  }

  setActiveStage(key) {
    for (const [k, data] of Object.entries(this.labels)) {
      data.el.classList.toggle('is-active', k === key);
    }
  }

  setLabelsVisible(visible) {
    this.labelsVisible = visible;
    for (const data of Object.values(this.labels)) {
      data.el.style.display = visible ? '' : 'none';
    }
  }

  _updateLabels() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const camPos = this.camera.position;
    const v = new THREE.Vector3();

    for (const data of Object.values(this.labels)) {
      if (!data.el.dataset.stage) continue;
      v.copy(data.anchor).project(this.camera);
      const behind = v.z > 1;
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      const onScreen = x > -60 && x < w + 60 && y > -30 && y < h + 30 && !behind;
      const dist = camPos.distanceTo(data.anchor);
      // Fade very distant labels so the overview stays readable.
      const alpha = onScreen ? clamp(1.35 - dist / 190, 0.15, 1) : 0;
      data.el.style.opacity = alpha.toFixed(2);
      data.el.style.pointerEvents = onScreen && alpha > 0.35 ? 'auto' : 'none';
      if (onScreen) {
        data.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        data.el.style.left = '0';
        data.el.style.top = '0';
      }
      // On small screens the branch labels would cover the scene, so
      // only the four main stages stay visible.
      if (this.narrow && data.el.classList.contains('is-soft')) {
        data.el.style.opacity = '0';
        data.el.style.pointerEvents = 'none';
      }
      data.onScreen = onScreen;
    }
  }

  /* ---------------------------------------------------------------- */
  /* Camera fly-to                                                    */
  /* ---------------------------------------------------------------- */
  /** Pull the camera back on narrow (portrait) screens so the view fits. */
  _fittedPosition(view) {
    const aspect = this.camera.aspect || 1;
    const factor = aspect < 1.2 ? Math.min(2.2, 1.2 / Math.max(aspect, 0.45)) : 1;
    const pos = view.position.clone();
    // Move away from the target, which keeps the framing centred.
    pos.sub(view.target).multiplyScalar(factor).add(view.target);
    return pos;
  }

  flyTo(viewName, { instant = false } = {}) {
    const view = VIEWS[viewName];
    if (!view) return;
    this.currentView = viewName;
    const fitted = this._fittedPosition(view);
    if (instant || this.reducedMotion) {
      this.camera.position.copy(fitted);
      this.controls.target.copy(view.target);
      this.camera.fov = view.fov;
      this.camera.updateProjectionMatrix();
      this.controls.update();
      return;
    }
    this.cameraTween = {
      t: 0,
      duration: 1.5,
      fromPos: this.camera.position.clone(),
      toPos: fitted,
      fromTarget: this.controls.target.clone(),
      toTarget: view.target.clone(),
      fromFov: this.camera.fov,
      toFov: view.fov,
    };
    this.controls.enabled = false;
  }

  _updateCameraTween(dt) {
    if (!this.cameraTween) return;
    const tw = this.cameraTween;
    tw.t = Math.min(1, tw.t + dt / tw.duration);
    const e = easeInOutCubic(tw.t);
    // Arc the path slightly upwards so the fly-through feels cinematic.
    this.camera.position.lerpVectors(tw.fromPos, tw.toPos, e);
    this.camera.position.y += Math.sin(e * Math.PI) * 4.5;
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

  resetCamera() {
    this.flyTo('overview');
  }

  /* ---------------------------------------------------------------- */
  /* Public update                                                    */
  /* ---------------------------------------------------------------- */
  update(dt, sim, elapsedSeconds, playbackSpeed = 1) {
    this.elapsed += dt;
    this.narrow = this.canvas.clientWidth < 640;
    const controls = sim.controls;

    /* tell the particle shaders how big a world unit is on screen */
    const bufH = this.renderer.domElement.height;
    const pxScale = bufH / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    this.visuals.setPixelScale(pxScale);

    /* lights respond to the sunlight slider */
    const sunF = clamp(controls.sunlight / 100, 0, 1);
    this.sunLight.intensity = lerp(0.5, 3.6, sunF);
    this.hemi.intensity = lerp(0.6, 1.15, sunF);
    this.fill.intensity = lerp(0.12, 0.3, sunF);
    this.renderer.toneMappingExposure = lerp(0.9, 1.12, sunF);
    // Slightly warmer light when the sun is strong.
    this.sunLight.color.setRGB(1, lerp(0.9, 0.97, sunF), lerp(0.78, 0.86, sunF));

    /* water ripples */
    animateWater(this.landscape.lake, this.elapsed, 0.6 + playbackSpeed * 0.4);

    /* all the water visuals */
    this.visuals.update(dt, sim, this.elapsed, playbackSpeed);

    /* rain splashes on the lake */
    const rainIntensity = clamp(sim.rates.precipitation / 30, 0, 1);
    for (const s of this.splashes) {
      const t2 = (this.elapsed * s.userData.speed + s.userData.phase) % 1;
      const visible = rainIntensity > 0.06 && s.userData.phase < rainIntensity;
      s.visible = visible;
      if (!visible) continue;
      const scale = 0.5 + t2 * 2.1;
      s.scale.setScalar(scale);
      s.material.opacity = (1 - t2) * 0.55 * rainIntensity;
    }

    /* underground cutaway is only "open" in some views */
    const showUnderground = this.currentView === 'underground' || this.currentView === 'overview' || this.currentView === 'cycle';
    this.landscape.cutaway.visible = true;
    if (this.visuals.underground) this.visuals.underground.setVisible(showUnderground);

    this._updateCameraTween(dt);
    if (this.controls.enabled) this.controls.update();

    /* labels are cheap, but not free — 30Hz is plenty */
    this.labelTick += dt;
    if (this.labelTick > 1 / 30) {
      this.labelTick = 0;
      this._updateLabels();
    }

    this.renderer.render(this.scene, this.camera);
  }

  setQuality(quality) {
    this.quality = quality;
    this.resize.apply();
    this.renderer.shadowMap.enabled = quality !== 'low';
    this.sunLight.castShadow = quality !== 'low';
    if (this.visuals) this.visuals.setQuality(quality);
    // Force materials to recompile with the new shadow setting.
    this.scene.traverse((o) => {
      const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      mats.forEach((m) => (m.needsUpdate = true));
    });
  }

  dispose() {
    window.removeEventListener('orientationchange', this._onViewportChange);
    this.resize.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
    this.scene.clear();
    this.labelHost.innerHTML = '';
  }
}
