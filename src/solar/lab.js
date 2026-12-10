/* =====================================================================
   lab.js — interface and simulation clock for Solar Explorer
   ---------------------------------------------------------------------
   Simulation clock
   ----------------
   `simDays` counts Earth days since the simulation started.
     • base rate at 1× : BASE_DAYS_PER_SECOND (1 Earth day per second)
     • speed slider    : 0.25× … 100×
   Orbital angle and spin both use simDays, so no motion is ever driven
   by frame time — pause, resume and speed changes behave exactly.
   ===================================================================== */

import { SolarScene } from './scene.js';
import { PLANETS, SUN, MOON, getPlanet, ALL_BODIES } from './planets.js';
import { t, onLanguageChange, applyTranslations } from '../shared/i18n.js';
import { $, $$, toast, paintSlider, announce } from '../shared/ui.js';
import { clamp, formatNumber, DEG2RAD } from '../shared/utils.js';

/** 1× speed = this many Earth days per real second. */
export const BASE_DAYS_PER_SECOND = 1;

/** The speed slider runs 0.25× … 100× (logarithmic, the way it feels right). */
export const MIN_SPEED = 0.25;
export const MAX_SPEED = 100;

export function sliderToSpeed(value) {
  const ratio = Math.log(MAX_SPEED / MIN_SPEED);
  return MIN_SPEED * Math.exp((value / 100) * ratio);
}

export function speedToSlider(speed) {
  const ratio = Math.log(MAX_SPEED / MIN_SPEED);
  return (Math.log(speed / MIN_SPEED) / ratio) * 100;
}

export class SolarLab {
  constructor({ onSectionChange } = {}) {
    this.onSectionChange = onSectionChange || (() => {});
    this.simDays = 0;
    this.speed = 1;
    this.paused = false;
    this.quality = 'high';
    this.labActive = false;
    this.selectedId = 'earth';
    this.earthMarker = { lon: 78, lat: 25 };
    this.earthSpinDeg = 0;
    this.earthSpinPlaying = false;
    this.scene = null;
    this._built = false;
    this.earthDragging = false;

    this._bindControls();
    this._bindPlanetList();
    this._bindCameraButtons();
    this._bindKeyboard();
    this._bindLanguage();
    this.updateSpeedUI();
  }

  /* ---------------------------------------------------------------- */
  createScene() {
    if (this._built) return;
    try {
      this.scene = new SolarScene($('#solar-canvas'), $('#solar-labels'), {
        quality: this.quality,
        onSelect: (id) => this.selectBody(id, { fly: true }),
      });
      this._built = true;
      this.scene.setLabelTexts(this.labelNames());
      // Start Earth's orbit at a pleasing angle instead of 0°.
      this.simDays = 0;
      this.scene.overviewCamera({ instant: true });
      $('#solar-info')?.classList.add('hidden');
    } catch (err) {
      console.error('Solar scene could not start', err);
      if (this.onSceneError) this.onSceneError(err);
    }
  }

  labelNames() {
    const map = {};
    for (const body of ALL_BODIES) map[body.id] = t(body.nameKey);
    return map;
  }

  /* ---------------------------------------------------------------- */
  /* Controls                                                         */
  /* ---------------------------------------------------------------- */
  _bindControls() {
    const speed = $('#solar-speed');
    if (speed) {
      speed.value = String(speedToSlider(this.speed));
      paintSlider(speed);
      speed.addEventListener('input', () => {
        this.speed = sliderToSpeed(Number(speed.value));
        this.updateSpeedUI();
        paintSlider(speed);
      });
      speed.addEventListener('keydown', (e) => e.stopPropagation());
    }

    $('#btn-solar-pause')?.addEventListener('click', () => this.togglePause());
    $('#btn-solar-reset')?.addEventListener('click', () => this.reset());

    const bindToggle = (id, key) => {
      const input = $(id);
      if (!input) return;
      input.addEventListener('change', () => {
        this[key] = input.checked;
        if (key === 'rotationOn') this.scene && (this.scene.rotationOn = input.checked);
        if (key === 'revolutionOn') this.scene && (this.scene.revolutionOn = input.checked);
        if (key === 'orbitsVisible') {
          this.scene && (this.scene.orbitsVisible = input.checked);
          $('#toggle-orbits') && announce(t('s.ctrl.orbits') + ': ' + (input.checked ? 'on' : 'off'));
        }
        if (key === 'labelsVisible') this.scene && this.scene.setLabelsVisible(input.checked);
        if (key === 'beltVisible' && this.scene) this.scene.belt.visible = input.checked;
      });
    };
    bindToggle('#toggle-rotation', 'rotationOn');
    bindToggle('#toggle-revolution', 'revolutionOn');
    bindToggle('#toggle-orbits', 'orbitsVisible');
    bindToggle('#toggle-labels', 'labelsVisible');
    bindToggle('#toggle-belt', 'beltVisible');
    this.rotationOn = true;
    this.revolutionOn = true;
    this.orbitsVisible = true;
    this.labelsVisible = true;
    this.beltVisible = true;

    $('#info-close')?.addEventListener('click', () => {
      $('#solar-info')?.classList.add('hidden');
      this.selectedId = null;
      this.scene?.labels && Object.values(this.scene.labels).forEach((d) => d.el.classList.remove('is-active'));
    });

    $('#info-focus')?.addEventListener('click', () => {
      if (this.selectedId) this.selectBody(this.selectedId, { fly: true });
    });

    $('#btn-solar-tour')?.addEventListener('click', () => this.onStartTour?.());
  }

  updateSpeedUI() {
    const out = $('#out-solar-speed');
    if (out) {
      const v = this.speed;
      out.textContent = v >= 10 ? `${v.toFixed(0)}×` : v >= 1 ? `${v.toFixed(1)}×` : `${v.toFixed(2)}×`;
    }
    const note = $('#base-rate-note');
    if (note) {
      const days = BASE_DAYS_PER_SECOND * this.speed;
      note.textContent = t('s.ctrl.baseRate', {
        days: days < 1 ? days.toFixed(2) : days < 10 ? days.toFixed(1) : Math.round(days),
      });
    }
    const status = $('#solar-status');
    if (status) {
      const days = BASE_DAYS_PER_SECOND * this.speed;
      const speedText = this.speed >= 10 ? `${this.speed.toFixed(0)}×` : `${this.speed.toFixed(1)}×`;
      status.textContent = this.paused ? t('app.pause') + ' · ' + speedText : `${speedText} · ${days < 1 ? days.toFixed(2) : days.toFixed(1)} d/s`;
    }
  }

  togglePause(force) {
    this.paused = force === undefined ? !this.paused : force;
    const pauseBtns = $$('#btn-solar-pause');
    pauseBtns.forEach((btn) => {
      btn.querySelector('.ico-pause')?.classList.toggle('hidden', this.paused);
      btn.querySelector('.ico-play')?.classList.toggle('hidden', !this.paused);
      const span = btn.querySelector('span');
      if (span) span.textContent = this.paused ? t('app.resume') : t('app.pause');
    });
    const topPause = $('#btn-pause-top .ico-pause');
    const topPlay = $('#btn-pause-top .ico-play');
    if (topPause) topPause.classList.toggle('hidden', this.paused);
    if (topPlay) topPlay.classList.toggle('hidden', !this.paused);
    this.updateSpeedUI();
    announce(this.paused ? t('app.pause') : t('app.resume'));
  }

  reset() {
    this.simDays = 0;
    this.speed = 1;
    this.paused = false;
    this.earthSpinDeg = 0;
    this.earthSpinPlaying = false;
    const speed = $('#solar-speed');
    if (speed) {
      speed.value = String(speedToSlider(1));
      paintSlider(speed);
    }
    for (const id of ['#toggle-rotation', '#toggle-revolution', '#toggle-orbits', '#toggle-labels', '#toggle-belt']) {
      const input = $(id);
      if (input) input.checked = true;
    }
    this.rotationOn = true;
    this.revolutionOn = true;
    this.orbitsVisible = true;
    this.labelsVisible = true;
    this.beltVisible = true;
    if (this.scene) {
      this.scene.rotationOn = true;
      this.scene.revolutionOn = true;
      this.scene.orbitsVisible = true;
      this.scene.setLabelsVisible(true);
      this.scene.belt.visible = true;
      this.scene.overviewCamera();
      this.scene.setSimDays(0);
      this.scene.resetEarthMarker?.();
    }
    this.updatePauseUI();
    this.updateSpeedUI();
    this.updateClock();
    this.selectBody('earth', { fly: false, keepSection: true });
    $('#solar-info')?.classList.add('hidden');
    toast(t('app.reset') + ' ✓');
  }

  updatePauseUI() {
    $$('#btn-solar-pause').forEach((btn) => {
      btn.querySelector('.ico-pause')?.classList.toggle('hidden', this.paused);
      btn.querySelector('.ico-play')?.classList.toggle('hidden', !this.paused);
      const span = btn.querySelector('span');
      if (span) span.textContent = this.paused ? t('app.resume') : t('app.pause');
    });
    const topPause = $('#btn-pause-top .ico-pause');
    const topPlay = $('#btn-pause-top .ico-play');
    if (topPause) topPause.classList.toggle('hidden', this.paused);
    if (topPlay) topPlay.classList.toggle('hidden', !this.paused);
  }

  _bindKeyboard() {
    this._keyHandler = (e) => {
      if (!this.labActive || isTypingTarget(e.target)) return;
      if (e.key === ' ' || e.code === 'Space') {
        if (e.target.closest('input,button,select,textarea')) return;
        e.preventDefault();
        this.togglePause();
      } else if (e.key === 'r' || e.key === 'R') {
        if (!e.metaKey && !e.ctrlKey) this.reset();
      }
    };
    window.addEventListener('keydown', this._keyHandler);
  }

  /* ---------------------------------------------------------------- */
  /* Planet selector                                                  */
  /* ---------------------------------------------------------------- */
  _bindPlanetList() {
    const list = $('#planet-list');
    if (!list) return;
    list.innerHTML = '';
    const add = (body, sub) => {
      const btn = document.createElement('button');
      btn.className = 'planet-item';
      btn.dataset.body = body.id;
      btn.innerHTML = `
        <span class="planet-thumb" style="background:${body.swatch}"></span>
        <span class="planet-item-txt">
          <span class="planet-item-name">${escapeHtml(t(body.nameKey))}</span>
          <span class="planet-item-sub">${escapeHtml(sub)}</span>
        </span>`;
      btn.addEventListener('click', () => this.selectBody(body.id, { fly: true }));
      list.appendChild(btn);
    };
    add(SUN, t('s.type.star'));
    for (const p of PLANETS) add(p, t(p.typeKey));
    add(MOON, t('s.type.moon'));
    this.refreshPlanetList();
  }

  refreshPlanetList() {
    $$('#planet-list .planet-item').forEach((btn) => {
      const body = getPlanet(btn.dataset.body);
      if (!body) return;
      btn.querySelector('.planet-item-name').textContent = t(body.nameKey);
      const sub = body.id === 'sun' ? t('s.type.star') : body.id === 'moon' ? t('s.type.moon') : t(body.typeKey);
      btn.querySelector('.planet-item-sub').textContent = sub;
      btn.classList.toggle('is-active', btn.dataset.body === this.selectedId);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Selection + information panel                                    */
  /* ---------------------------------------------------------------- */
  selectBody(id, { fly = true, keepSection = false } = {}) {
    const body = getPlanet(id);
    if (!body) return;
    this.selectedId = id;
    this.refreshPlanetList();
    this.showInfo(id);
    if (fly && this.scene) this.scene.focusBody(id);
    if (!keepSection) this.onSectionChange('scene');
  }

  showInfo(id) {
    const body = getPlanet(id);
    if (!body) return;
    const card = $('#solar-info');
    if (!card) return;
    card.classList.remove('hidden');

    $('#info-swatch').style.background = body.swatch;
    $('#info-name').textContent = t(body.nameKey);
    $('#info-type').textContent =
      id === 'sun' ? t('s.type.star') : id === 'moon' ? t('s.type.moon') : t(body.typeKey);

    const facts = $('#info-facts');
    const rows = [];
    if (id === 'moon') {
      rows.push(['s.fact.diameter', body.facts.diameter]);
      rows.push(['s.fact.distance', body.facts.distance]);
      rows.push(['s.fact.orbit', body.facts.orbit]);
      rows.push(['s.fact.rotation', body.facts.rotation]);
      rows.push(['s.fact.tilt', body.facts.tilt]);
    } else if (id === 'sun') {
      rows.push([null, `${t('s.fact.diameter')}: ${formatNumber(body.diameterKm)} km`]);
      rows.push([null, `${t('s.fact.diameterEarth', { x: (body.diameterKm / 12756).toFixed(1) })}`]);
      rows.push([null, `${t('s.fact.rotation')}: ${body.rotationDays.toFixed(2)} Earth days`]);
      rows.push([null, `${t('s.fact.tilt')}: ${body.tiltDeg.toFixed(2)}°`]);
      rows.push([null, `${t('s.fact.distance')}: — (centre of the system)`]);
    } else {
      rows.push(['s.fact.diameter', `${formatNumber(body.diameterKm)} km`]);
      rows.push(['s.fact.diameterEarth', `${body.relativeRadius.toFixed(2)} ×`]);
      rows.push(['s.fact.orbit', body.facts.orbit]);
      rows.push([
        's.fact.rotation',
        body.rotationDays < 0
          ? `${Math.abs(body.rotationDays * 24).toFixed(1)} h · ${t('s.fact.retrograde')}`
          : body.rotationDays < 2
            ? `${(body.rotationDays * 24).toFixed(1)} h`
            : `${body.rotationDays.toFixed(1)} Earth days`,
      ]);
      rows.push(['s.fact.distance', `${formatNumber(body.distanceMkm, 1)} million km`]);
      rows.push(['s.fact.tilt', `${body.tiltDeg.toFixed(2)}°`]);
      rows.push(['s.fact.moons', body.facts.moons]);
    }

    facts.innerHTML = rows
      .map(([labelKey, value]) => {
        const label = labelKey ? t(labelKey) : '';
        return label
          ? `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`
          : `<div><dt></dt><dd>${escapeHtml(value)}</dd></div>`;
      })
      .join('');

    const factEl = $('#info-fact');
    factEl.innerHTML = `<strong style="display:block;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;color:#8fa6cc;margin-bottom:3px">${escapeHtml(t('s.fact.fact'))}</strong>${escapeHtml(body.facts?.note || t(body.factKey))}`;

    const focusBtn = $('#info-focus');
    if (focusBtn) {
      focusBtn.textContent = t('s.focus', { name: t(body.nameKey) });
      focusBtn.style.display = id === 'sun' ? 'none' : '';
    }
  }

  /* ---------------------------------------------------------------- */
  /* Camera buttons                                                   */
  /* ---------------------------------------------------------------- */
  _bindCameraButtons() {
    $$('.cam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.cam;
        $$('.cam-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (mode === 'size') $('#solar-info')?.classList.add('hidden');
        if (mode === 'overview') this.scene?.overviewCamera();
        else if (mode === 'earthmoon') {
          this.scene?.earthMoonCamera();
          this.showInfo('earth');
        } else if (mode === 'size') {
          this.scene?.sizeComparisonCamera();
          const card = $('#solar-info');
          if (card) card.classList.add('hidden');
        }
        if (mode !== 'size') this.onSectionChange('scene');
      });
    });
  }

  /* ---------------------------------------------------------------- */
  /* Earth Lab                                                        */
  /* ---------------------------------------------------------------- */
  /** Sun direction in world space (from Earth towards the Sun). */
  earthSunDirection() {
    const earthPos = this.scene ? this.scene.getBodyWorldPosition('earth') : { x: 32, y: 0, z: 0 };
    const dir = { x: -earthPos.x, y: -earthPos.y, z: -earthPos.z };
    const len = Math.hypot(dir.x, dir.y, dir.z) || 1;
    return { x: dir.x / len, y: dir.y / len, z: dir.z / len };
  }

  /**
   * Work out whether the marker is in daylight.
   * The marker's longitude gives its position around the spinning Earth;
   * Earth's axial rotation is added from the simulation clock.
   */
  computeEarthState() {
    const earth = this.planets_earth || (this.planets_earth = getPlanet('earth'));
    // Total spin of Earth in degrees at this moment.
    const spin = (this.simDays / earth.rotationDays) * 360 + this.earthSpinDeg;
    // Marker's angle measured from the Earth–Sun line.
    const markerAngle = (this.earthMarker.lon + spin) * DEG2RAD;
    const sun = this.earthSunDirection();
    // Earth-centred sun azimuth in the XZ plane.
    const sunAzimuth = Math.atan2(sun.z, sun.x);
    // Compare the marker direction with the sunlight direction.
    const cosAngle = Math.cos(markerAngle - sunAzimuth);
    // cos > 0.02 : daylight, < -0.02 : night, in between : twilight
    let state = 'day';
    if (cosAngle < -0.03) state = 'night';
    else if (Math.abs(cosAngle) <= 0.03) state = 'twilight';

    // Local solar time: 12:00 when the marker faces the Sun.
    const timeFromNoon = (() => {
      // angle between marker and the sub-solar point, in degrees (0..180)
      const dot = clamp(cosAngle, -1, 1);
      const angle = (Math.acos(dot) * 180) / Math.PI;
      // Which side of noon are we on? Use the sign of the cross product.
      const cross = Math.sin(markerAngle - sunAzimuth);
      return cross >= 0 ? angle : -angle;
    })();
    let localHours = (12 + timeFromNoon / 15 + 24) % 24;

    // Sun height above the horizon (simple, latitude-only approximation).
    const latRad = this.earthMarker.lat * DEG2RAD;
    const altRad = Math.asin(clamp(Math.cos(latRad) * cosAngle, -1, 1));
    const sunAltitude = (altRad * 180) / Math.PI;

    return { state, localHours, sunAltitude, cosAngle, spin };
  }

  setEarthMarker(lon, lat) {
    this.earthMarker.lon = ((lon % 360) + 360) % 360;
    this.earthMarker.lat = clamp(lat, -85, 85);
    this.scene?.setEarthMarker?.(this.earthMarker.lon, this.earthMarker.lat);
    this.refreshEarthPanel();
  }

  refreshEarthPanel() {
    const panel = $('#earth-status');
    if (!panel) return;
    const s = this.computeEarthState();
    panel.classList.toggle('is-night', s.state === 'night');
    panel.classList.toggle('is-twilight', s.state === 'twilight');
    const h = Math.floor(s.localHours);
    const m = Math.floor((s.localHours % 1) * 60);
    const hh = String(h).padStart(2, '0');
    const mm = String(m).padStart(2, '0');
    panel.querySelector('h4').textContent = t(`s.earth.state.${s.state}`);
    panel.querySelector('.earth-time').textContent = `${t('s.earth.localTime')}: ${hh}:${mm}`;
    panel.querySelector('.earth-alt').textContent =
      `${t('s.earth.sunAltitude')}: ${s.sunAltitude >= 0 ? '+' : '−'}${Math.abs(s.sunAltitude).toFixed(0)}°`;
    const icon = panel.querySelector('.status-dot');
    if (icon) {
      icon.innerHTML =
        s.state === 'night'
          ? '<svg viewBox="0 0 24 24" style="width:17px;height:17px"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>'
          : s.state === 'twilight'
            ? '<svg viewBox="0 0 24 24" style="width:17px;height:17px"><path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 4v3M5 8l2 2M19 8l-2 2"/></svg>'
            : '<svg viewBox="0 0 24 24" style="width:17px;height:17px"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M19.1 4.9l-1.9 1.9M6.8 17.2l-1.9 1.9"/></svg>';
    }
  }

  /* ---------------------------------------------------------------- */
  /* Frame update                                                     */
  /* ---------------------------------------------------------------- */
  update(dt) {
    if (!this.labActive) return;

    if (!this.paused) {
      this.simDays += BASE_DAYS_PER_SECOND * this.speed * dt;
      if (this.earthSpinPlaying) this.earthSpinDeg = (this.earthSpinDeg + dt * 24) % 360;
    }

    if (this.scene) {
      this.scene.setSimDays(this.simDays);
      this.scene.update(dt, { showBelt: this.beltVisible });
    }

    this.clockTimer = (this.clockTimer || 0) + dt;
    if (this.clockTimer > 0.1) {
      this.clockTimer = 0;
      this.updateClock();
      if (this.earthPanelVisible) this.refreshEarthPanel();
    }
  }

  updateClock() {
    const days = this.simDays;
    const clock = $('#solar-clock-text');
    if (clock) {
      clock.textContent = `Day ${formatNumber(Math.floor(days))}`;
    }
    const big = $('#solar-time-big');
    if (big) big.textContent = `Day ${formatNumber(Math.floor(days))}`;
    const years = $('#solar-time-years');
    if (years) years.textContent = t('s.ctrl.earthYears', { years: (days / 365.25).toFixed(2) });
  }

  /* ---------------------------------------------------------------- */
  _bindLanguage() {
    onLanguageChange(() => {
      this.scene?.setLabelTexts(this.labelNames());
      this.refreshPlanetList();
      this.updateSpeedUI();
      this.updatePauseUI();
      if (this.selectedId) this.showInfo(this.selectedId);
      applyTranslations(document);
      if (this.earthPanelVisible) this.refreshEarthPanel();
    });
  }

  setActive(active) {
    this.labActive = active;
    if (active) requestAnimationFrame(() => this.resizeScene());
  }

  resizeScene() {
    if (this.scene) this.scene.resize.apply();
  }

  setQuality(quality) {
    this.quality = quality;
    this.scene?.setQuality(quality);
    const label = $('#solar-quality-text');
    if (label) label.textContent = quality === 'low' ? t('app.low') : t('app.high');
  }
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
