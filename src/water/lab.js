/* =====================================================================
   lab.js — the interface layer of Jal Chakra
   ---------------------------------------------------------------------
   One central state object. The 3D scene and every readout read from
   the same simulation, so the dashboard, the sliders and the picture
   can never disagree.

   The real model runs in the background (a fixed 1/48-day timestep),
   while the visuals can be paused independently so students can freeze
   and inspect the scene.
   ===================================================================== */

import {
  WaterSimulation,
  TOTAL_WATER,
  MODEL_DAYS_PER_SECOND,
  DT,
  PRESETS,
  applyPreset,
  runExperiment,
} from './simulation.js';
import { WaterScene } from './scene.js';
import { t, onLanguageChange, applyTranslations } from '../shared/i18n.js';
import { $, $$, toast, paintSlider, paintAllSliders, announce } from '../shared/ui.js';
import { clamp, lerp, formatNumber, formatSigned } from '../shared/utils.js';

const STAGE_VIEW = {
  evaporation: 'evaporation',
  transpiration: 'evaporation',
  condensation: 'clouds',
  precipitation: 'rain',
  collection: 'overview',
  runoff: 'rain',
  infiltration: 'underground',
  groundwater: 'underground',
};

const STAGE_ORDER = ['evaporation', 'condensation', 'precipitation', 'collection'];

export class WaterLab {
  constructor({ onSectionChange } = {}) {
    this.onSectionChange = onSectionChange || (() => {});
    this.sim = new WaterSimulation();
    this.playbackSpeed = 1;
    this.paused = false;
    this.accumulator = 0;
    this.retryWebGL = null;
    this.activeStage = null;
    this.labActive = true;
    this.experimentRunning = false;
    this.scene = null;
    this._built = false;

    this._bindControls();
    this._bindNav();
    this._bindPlayback();
    this._bindPresets();
    this._bindStages();
    this._bindKeyboard();
    this._bindLanguage();

    this.updateLabels();
    this.renderDashboard();
  }

  /* ---------------------------------------------------------------- */
  /* Scene lifecycle (called by the app once the loader is visible)   */
  /* ---------------------------------------------------------------- */
  createScene() {
    if (this._built) return;
    const canvas = $('#water-canvas');
    try {
      this.scene = new WaterScene(canvas, $('#water-labels'), {
        quality: this.quality || 'high',
        onHotspot: (stage) => this.showStage(stage),
      });
      this.scene.setActiveStage(this.activeStage);
      this._built = true;
    } catch (err) {
      console.error('Water scene could not start', err);
      if (this.onSceneError) this.onSceneError(err);
    }
  }

  /* ---------------------------------------------------------------- */
  /* Controls                                                         */
  /* ---------------------------------------------------------------- */
  _bindControls() {
    this.controlInputs = {
      sunlight: $('#sunlight'),
      temperature: $('#temperature'),
      humidity: $('#humidity'),
      wind: $('#wind'),
      cooling: $('#cooling'),
      permeability: $('#permeability'),
    };

    for (const [name, input] of Object.entries(this.controlInputs)) {
      if (!input) continue;
      input.value = this.sim.controls[name];
      paintSlider(input);
      input.addEventListener('input', () => {
        const value = Number(input.value);
        this.sim.setControl(name, value);
        paintSlider(input);
        this.renderControlReadouts();
        this.syncPresetHighlight(null);
      });
      // Sliders change the keys quickly — make the keyboard case usable.
      input.addEventListener('keydown', (e) => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) {
          e.stopPropagation();
        }
      });
    }
    this.renderControlReadouts();
  }

  renderControlReadouts() {
    const c = this.sim.controls;
    const set = (id, text) => {
      const el = $(id);
      if (el) el.textContent = text;
    };
    set('#out-sunlight', `${Math.round(c.sunlight)}%`);
    set('#out-temperature', `${Math.round(c.temperature)} °C`);
    set('#out-humidity', `${Math.round(c.humidity)}%`);
    set('#out-wind', `${c.wind.toFixed(1)} m/s`);
    set('#out-cooling', `${c.cooling.toFixed(1)} °C`);
    set('#out-permeability', `${Math.round(c.permeability)}%`);

    const potential = this.sim.evaporationPotential;
    const saturation = this.sim.saturationRatio;
    const potEl = $('#out-potential');
    if (potEl) potEl.textContent = `${Math.round(potential * 100)}%`;
    const potFill = $('#potential-fill');
    if (potFill) potFill.style.width = `${clamp(potential * 100, 0, 100).toFixed(1)}%`;

    const satEl = $('#out-saturation');
    if (satEl) satEl.textContent = `${saturation.toFixed(2)}×`;
    const satFill = $('#saturation-fill');
    if (satFill) {
      satFill.style.width = `${clamp(saturation / 2, 0, 1) * 100}%`;
      satFill.style.background =
        saturation >= 1
          ? 'linear-gradient(90deg, #6fb3d1, #1d6c95)'
          : 'linear-gradient(90deg, #d9c9a6, #b8a279)';
    }
    const note = $('#saturation-note');
    if (note) {
      note.textContent = saturation >= 1 ? t('w.ctrl.supersaturated') : t('w.ctrl.unsaturated');
    }
  }

  /* ---------------------------------------------------------------- */
  _bindPresets() {
    $$('#water-presets .preset').forEach((btn) => {
      btn.addEventListener('click', () => this.applyPresetName(btn.dataset.preset));
    });
  }

  applyPresetName(name) {
    applyPreset(this.sim, name);
    for (const [key, input] of Object.entries(this.controlInputs)) {
      if (!input) continue;
      input.value = this.sim.controls[key];
      paintSlider(input);
    }
    this.renderControlReadouts();
    this.syncPresetHighlight(name);
    this.renderDashboard();
    if (this.scene) this.scene.currentView !== 'overview' || this.scene.flyTo('overview');
    toast(t('w.presetApplied', { name: t(`w.preset.${name}`) }));
  }

  syncPresetHighlight(name) {
    $$('#water-presets .preset').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.preset === name);
    });
  }

  /* ---------------------------------------------------------------- */
  _bindPlayback() {
    const speed = $('#water-speed');
    if (speed) {
      paintSlider(speed);
      speed.addEventListener('input', () => {
        this.playbackSpeed = Number(speed.value);
        const out = $('#out-speed');
        if (out) out.textContent = `${this.playbackSpeed % 1 === 0 ? this.playbackSpeed : this.playbackSpeed.toFixed(1)}×`;
        paintSlider(speed);
      });
      speed.addEventListener('keydown', (e) => e.stopPropagation());
    }

    const pause = $('#btn-water-pause');
    if (pause) pause.addEventListener('click', () => this.togglePause());

    const reset = $('#btn-water-reset');
    if (reset) reset.addEventListener('click', () => this.reset());

    const rain = $('#btn-rain');
    if (rain) rain.addEventListener('click', () => this.triggerRain());
  }

  togglePause(force) {
    this.paused = force === undefined ? !this.paused : force;
    this.updatePauseUI();
    announce(this.paused ? t('w.play.paused') : t('w.play.running'));
  }

  updatePauseUI() {
    const iconPause = $$('#btn-water-pause .ico-pause');
    const iconPlay = $$('#btn-water-pause .ico-play');
    const label = $('#btn-water-pause span');
    iconPause.forEach((el) => el.classList.toggle('hidden', this.paused));
    iconPlay.forEach((el) => el.classList.toggle('hidden', !this.paused));
    if (label) label.textContent = this.paused ? t('app.resume') : t('app.pause');
    $('#btn-water-pause')?.classList.toggle('is-on', this.paused);
    const status = $('#water-status');
    if (status) status.textContent = this.paused ? t('w.play.paused') : t('w.play.running');
    const topPause = $('#btn-pause-top .ico-pause');
    const topPlay = $('#btn-pause-top .ico-play');
    if (topPause) topPause.classList.toggle('hidden', this.paused);
    if (topPlay) topPlay.classList.toggle('hidden', !this.paused);
  }

  reset() {
    this.sim.reset();
    this.paused = false;
    this.playbackSpeed = 1;
    this.accumulator = 0;
    this.activeStage = null;
    for (const [key, input] of Object.entries(this.controlInputs)) {
      if (!input) continue;
      input.value = this.sim.controls[key];
      paintSlider(input);
    }
    const speed = $('#water-speed');
    if (speed) {
      speed.value = '1';
      paintSlider(speed);
      const out = $('#out-speed');
      if (out) out.textContent = '1×';
    }
    this.syncPresetHighlight(null);
    this.updatePauseUI();
    this.renderControlReadouts();
    this.renderDashboard();
    this.scene?.flyTo('overview');
    this.scene?.setActiveStage(null);
    $$('.chain-btn').forEach((b) => b.classList.remove('is-active'));
    hideRainBanner();
    toast(t('app.reset') + ' ✓');
  }

  triggerRain() {
    const result = this.sim.startRainDemo();
    const btn = $('#btn-rain');
    if (!result.ok) {
      if (result.reason === 'low') {
        toast(t('w.rain.notEnough', { cloud: formatNumber(result.cloud, 0) }), 'warn');
      } else {
        toast(t('w.rain.tooFast'), 'warn');
      }
      if (btn) {
        btn.animate(
          [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }],
          { duration: 280 }
        );
      }
      return;
    }
    toast(t('w.rain.started', { cloud: formatNumber(result.mass, 0) }));
    showRainBanner();
    if (this.scene) this.scene.flyTo('rain');
    this.activeStage = 'precipitation';
    this.scene?.setActiveStage('precipitation');
  }

  /* ---------------------------------------------------------------- */
  _bindStages() {
    $$('.chain-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.showStage(btn.dataset.stage, { fly: true }));
    });
  }

  showStage(stage, { fly = false } = {}) {
    const view = STAGE_VIEW[stage] || 'overview';
    this.activeStage = stage;
    this.scene?.setActiveStage(stage);
    $$('.chain-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.stage === stage));
    if (fly && this.scene) this.scene.flyTo(view);
    this.openStageInfo(stage);
    if (STAGE_ORDER.includes(stage)) {
      // keep the view buttons in sync when a stage maps to a named view
      $$('.view-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.view === view));
    }
    this.onSectionChange('scene');
  }

  openStageInfo(stage) {
    const text = t(`w.stage.${stage}.text`);
    const extra =
      stage === 'evaporation' || stage === 'transpiration' ? t('w.stage.vapourNote') : t('w.stage.flowNote');
    // Reuse the info card pattern from the solar lab for consistency.
    const card = $('#water-stage-info');
    if (card) card.remove();
    const div = document.createElement('div');
    div.id = 'water-stage-info';
    div.className = 'info-card water-info';
    div.style.cssText =
      'position:absolute;right:14px;top:54px;width:270px;max-width:calc(100% - 28px);z-index:7;' +
      'background:rgba(255,253,248,0.96);border:1px solid #e2dbcb;border-radius:13px;padding:13px;' +
      'box-shadow:0 14px 34px -16px rgba(20,32,38,.4);animation:cardIn .3s cubic-bezier(.32,.08,.24,1)';
    div.innerHTML = `
      <div class="info-head" style="display:flex;align-items:center;gap:9px;padding-bottom:9px;border-bottom:1px solid #ece7db">
        <span class="info-swatch" style="width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#bfe3f2,#2b7fa8);box-shadow:inset -3px -3px 6px rgba(0,0,0,.25)"></span>
        <div><h3 style="font-size:15px">${escapeHtml(t(`w.stage.${stage}`))}</h3>
        <p style="font-size:10.5px;color:#7b898d;margin:0" class="muted">${escapeHtml(t('app.scienceNote'))}</p></div>
        <button class="info-close" data-close-stage aria-label="${escapeHtml(t('app.close'))}" style="margin-left:auto;width:26px;height:26px;border-radius:6px;display:grid;place-items:center;color:#7b898d">
          <svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <p style="font-size:12px;line-height:1.55;color:#4c5b60;margin:10px 0 0">${escapeHtml(text)}</p>
      <p style="font-size:10.5px;line-height:1.45;color:#7b898d;margin:8px 0 0;padding-top:8px;border-top:1px solid #ece7db">${escapeHtml(extra)}</p>
    `;
    $('#water-stage').appendChild(div);
    div.querySelector('[data-close-stage]').addEventListener('click', () => div.remove());
  }

  /* ---------------------------------------------------------------- */
  _bindNav() {
    $$('#water-views .view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.view;
        $$('#water-views .view-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        this.scene?.flyTo(view);
        this.activeStage = null;
        this.scene?.setActiveStage(null);
        $$('.chain-btn').forEach((b) => b.classList.remove('is-active'));
      });
    });

    const tourBtn = $('#btn-water-tour');
    if (tourBtn) tourBtn.addEventListener('click', () => this.onStartTour?.());
  }

  _bindKeyboard() {
    this._keyHandler = (e) => {
      if (!this.labActive || isTypingTarget(e.target)) return;
      if (e.key === ' ' || e.code === 'Space') {
        if (e.target.closest('input,button,select,textarea')) return;
        e.preventDefault();
        this.togglePause();
      } else if (e.key === 'r' || e.key === 'R') {
        if (e.metaKey || e.ctrlKey) return;
        this.reset();
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const stage = STAGE_ORDER[Number(e.key) - 1];
        if (stage) this.showStage(stage, { fly: true });
      } else if (e.key === '5') {
        this.showStage('infiltration', { fly: true });
      }
    };
    window.addEventListener('keydown', this._keyHandler);
  }

  _bindLanguage() {
    onLanguageChange(() => {
      this.updateLabels();
      this.renderControlReadouts();
      this.renderDashboard();
    });
  }

  updateLabels() {
    this.scene?.refreshLabelText();
    // view buttons and other data-i18n elements are handled globally
    applyTranslations(document);
    this.updatePauseUI();
    const q = $('#water-quality-text');
    if (q) q.textContent = this.quality === 'low' ? t('app.low') : t('app.high');
  }

  /* ---------------------------------------------------------------- */
  /* Dashboard                                                        */
  /* ---------------------------------------------------------------- */
  renderDashboard() {
    const s = this.sim.stores;
    const r = this.sim.rates;
    const set = (id, value) => {
      const el = $(id);
      if (el && el.textContent !== value) el.textContent = value;
    };
    set('#dash-evap', (r.evaporation + r.transpiration).toFixed(1));
    set('#dash-rain', r.precipitation.toFixed(1));
    set('#dash-cloud', s.cloud.toFixed(1));
    set('#dash-surface', s.surface.toFixed(0));
    set('#dash-groundwater', s.groundwater.toFixed(0));
    set('#dash-soil', s.soil.toFixed(0));
    set('#dash-vapour', s.vapour.toFixed(0));
    set('#dash-table', this.sim.waterTableDepth.toFixed(1));

    // budget bar
    const total = TOTAL_WATER;
    const segs = {
      surface: s.surface,
      vapour: s.vapour,
      cloud: s.cloud,
      land: s.land,
      soil: s.soil,
      groundwater: s.groundwater,
    };
    for (const [key, value] of Object.entries(segs)) {
      const seg = $(`#budget-bar .seg[data-store="${key}"]`);
      if (seg) seg.style.width = `${clamp((value / total) * 100, 0, 100).toFixed(3)}%`;
      const leg = $(`[data-leg="${key}"]`);
      if (leg) leg.textContent = formatNumber(value, 0);
    }
    const totalEl = $('#budget-total');
    if (totalEl) totalEl.textContent = formatNumber(this.sim.total, 1);

    const note = $('#budget-note');
    if (note && !note.dataset.ready) {
      note.dataset.ready = '1';
    }

    // clock
    const days = this.sim.timeDays;
    const dayNumber = Math.floor(days);
    const hours = Math.floor((days % 1) * 24);
    const clock = $('#water-clock-text');
    if (clock) {
      clock.textContent = `${t('app.time')} · Day ${dayNumber} · ${String(hours).padStart(2, '0')}:00`;
    }

    if (this.scene && this.scene.labelsVisible !== undefined) {
      /* labels are handled by the scene */
    }
  }

  /* ---------------------------------------------------------------- */
  /* Frame update — called by the app's animation loop               */
  /* ---------------------------------------------------------------- */
  update(dt) {
    if (!this.labActive) return;

    // Physics runs at a fixed timestep, independent of the frame rate.
    if (!this.paused) {
      const simDtDays = MODEL_DAYS_PER_SECOND * this.playbackSpeed * dt;
      this.accumulator += simDtDays;
      let guard = 0;
      while (this.accumulator >= DT && guard < 60) {
        this.sim.step(DT);
        this.accumulator -= DT;
        guard++;
      }
      if (guard >= 60) this.accumulator = 0; // never let backlog explode
      if (this.sim.rainEvent.active) {
        showRainBanner();
      } else if (!this.paused) {
        hideRainBanner();
      }
    }

    this.dashboardTimer = (this.dashboardTimer || 0) + dt;
    if (this.dashboardTimer > 0.12) {
      this.dashboardTimer = 0;
      this.renderDashboard();
    }

    if (this.scene) {
      this.scene.update(dt, this.sim, this.elapsed || 0, this.playbackSpeed);
      this.elapsed = (this.elapsed || 0) + dt;
    }
  }

  /* ---------------------------------------------------------------- */
  /* Experiments                                                      */
  /* ---------------------------------------------------------------- */
  buildExperimentsPanel(container) {
    const wrap = document.createElement('div');
    wrap.className = 'exp-list';
    const intro = document.createElement('p');
    intro.className = 'exp-intro';
    intro.style.marginBottom = '6px';
    intro.textContent = t('w.exp.intro', { days: 10 });
    wrap.appendChild(intro);

    const definitions = [
      {
        id: 1,
        days: 10,
        a: { sunlight: 30, temperature: 28, humidity: 55, wind: 3, cooling: 11, permeability: 55 },
        b: { sunlight: 100, temperature: 28, humidity: 55, wind: 3, cooling: 11, permeability: 55 },
        metrics: [
          { key: 'evaporated', label: 'w.exp.1.c1', digits: 1, field: 'totals' },
          { key: 'cloudPeak', label: 'w.exp.1.c2', digits: 1, field: 'peak' },
          { key: 'rained', label: 'w.exp.1.c3', digits: 1, field: 'totals' },
        ],
      },
      {
        id: 2,
        days: 10,
        a: { sunlight: 80, temperature: 28, humidity: 35, wind: 3, cooling: 11, permeability: 55 },
        b: { sunlight: 80, temperature: 28, humidity: 85, wind: 3, cooling: 11, permeability: 55 },
        metrics: [
          { key: 'evaporated', label: 'w.exp.2.c1', digits: 1, field: 'totals' },
          { key: 'potential', label: 'w.exp.2.c2', digits: 0, field: 'potential', percent: true },
          { key: 'cloud', label: 'w.exp.2.c3', digits: 1, field: 'finalStores' },
        ],
      },
      {
        id: 3,
        days: 5,
        a: {
          sunlight: 45, temperature: 24, humidity: 92, wind: 4, cooling: 11, permeability: 90,
          stores: { surface: 700, vapour: 40, cloud: 220, land: 0, soil: 60, groundwater: 200 },
        },
        b: {
          sunlight: 45, temperature: 24, humidity: 92, wind: 4, cooling: 11, permeability: 10,
          stores: { surface: 700, vapour: 40, cloud: 220, land: 0, soil: 60, groundwater: 200 },
        },
        metrics: [
          { key: 'infiltrated', label: 'w.exp.3.c1', digits: 1, field: 'totals' },
          { key: 'runoff', label: 'w.exp.3.c2', digits: 1, field: 'totals' },
          { key: 'groundwater', label: 'w.exp.3.c3', digits: 1, field: 'finalStores' },
        ],
      },
    ];

    definitions.forEach((def) => {
      const card = document.createElement('div');
      card.className = 'exp-card';
      card.innerHTML = `
        <div class="exp-top">
          <div>
            <h3>${escapeHtml(t(`w.exp.${def.id}.title`))}</h3>
            <p class="exp-intro">${escapeHtml(t(`w.exp.${def.id}.intro`))}</p>
          </div>
        </div>
        <div class="exp-progress"><i></i></div>
        <div class="exp-body"></div>
        <div class="exp-actions">
          <button class="btn btn-primary btn-sm" data-run>${escapeHtml(t('w.exp.run'))}</button>
          <button class="btn btn-quiet btn-sm" data-apply hidden>${escapeHtml(t('w.exp.apply'))}</button>
        </div>
      `;
      const body = card.querySelector('.exp-body');
      const progress = card.querySelector('.exp-progress i');
      const runBtn = card.querySelector('[data-run]');
      const applyBtn = card.querySelector('[data-apply]');

      const renderResult = (a, b) => {
        const rows = def.metrics
          .map((m) => {
            const va = pickMetric(a, m);
            const vb = pickMetric(b, m);
            const fmt = (v) =>
              m.percent ? `${Math.round(v * 100)}%` : formatNumber(v, m.digits);
            const delta = vb - va;
            const deltaText = m.percent
              ? `${delta >= 0 ? '+' : '−'}${Math.round(Math.abs(delta) * 100)} pts`
              : formatSigned(delta, m.digits);
            return `<tr>
              <td>${escapeHtml(t(m.label))}</td>
              <td class="exp-a"><b>${fmt(va)}</b></td>
              <td class="exp-b"><b>${fmt(vb)}</b></td>
              <td><span class="exp-delta">${deltaText}</span></td>
            </tr>`;
          })
          .join('');
        body.innerHTML = `
          <table class="exp-table">
            <thead>
              <tr>
                <th>${escapeHtml(t('w.exp.results'))}</th>
                <th>${escapeHtml(t(`w.exp.${def.id}.a`))}</th>
                <th>${escapeHtml(t(`w.exp.${def.id}.b`))}</th>
                <th>Δ</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="exp-conclusion"><strong style="display:block;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#4d7c4a;margin-bottom:3px">${escapeHtml(t('w.exp.conclusion'))}</strong>${escapeHtml(t(`w.exp.${def.id}.conclusion`))}</div>
          <p class="tiny muted" style="margin-top:8px">${escapeHtml(t('w.exp.sameStart'))} · ${escapeHtml(t('app.illustrative'))}</p>
        `;
        card.classList.add('is-run');
        applyBtn.hidden = false;
        applyBtn.onclick = () => {
          this.sim.setControls(def.b);
          if (def.b.stores) this.sim.stores = { ...def.b.stores };
          for (const [key, input] of Object.entries(this.controlInputs)) {
            if (!input) continue;
            input.value = this.sim.controls[key];
            paintSlider(input);
          }
          this.renderControlReadouts();
          this.renderDashboard();
          this.syncPresetHighlight(null);
          toast(t('w.exp.apply') + ' ✓');
        };
      };

      runBtn.addEventListener('click', async () => {
        if (this.experimentRunning) return;
        this.experimentRunning = true;
        runBtn.disabled = true;
        runBtn.textContent = t('w.exp.running');
        progress.style.width = '0%';
        body.innerHTML = '';
        // Let the browser paint the "running" state before the maths.
        await new Promise((r) => setTimeout(r, 40));

        // Run A, then B. Each run is a headless copy of the same model.
        const resultA = runExperiment({ controls: def.a, stores: def.a.stores, days: def.days });
        progress.style.width = '50%';
        const resultB = runExperiment({ controls: def.b, stores: def.b.stores, days: def.days });
        progress.style.width = '100%';

        renderResult(resultA, resultB);
        runBtn.disabled = false;
        runBtn.textContent = t('w.exp.repeat');
        this.experimentRunning = false;
      });

      wrap.appendChild(card);
    });

    // NOTE ON ROUNDING: every number above comes straight from runExperiment.
    container.appendChild(wrap);
    return null;
  }

  /* ---------------------------------------------------------------- */
  setActive(active) {
    this.labActive = active;
    if (active) {
      // The canvas may have been hidden; make sure the size is right.
      requestAnimationFrame(() => this.resizeScene());
    }
  }

  resizeScene() {
    if (this.scene) this.scene.resize.apply();
  }

  setQuality(quality) {
    this.quality = quality;
    this.scene?.setQuality(quality);
    const q = $('#water-quality-text');
    if (q) q.textContent = quality === 'low' ? t('app.low') : t('app.high');
    const btn = $('#water-quality');
    if (btn) btn.dataset.quality = quality;
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function pickMetric(result, metric) {
  if (metric.field === 'totals') return result.totals[metric.key] ?? 0;
  if (metric.field === 'peak') return result.peak[metric.key] ?? 0;
  if (metric.field === 'finalStores') return result.stores[metric.key] ?? 0;
  if (metric.field === 'potential') return result.evaporationPotential ?? 0;
  return 0;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

function isTypingTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function showRainBanner() {
  const banner = $('#rain-banner');
  if (!banner || !banner.classList.contains('hidden')) return;
  const text = $('#rain-banner-text');
  if (text) text.textContent = t('w.stage.precipitation') + ' · ' + t('app.scienceNote');
  banner.classList.remove('hidden');
}

function hideRainBanner() {
  const banner = $('#rain-banner');
  if (banner) banner.classList.add('hidden');
}
