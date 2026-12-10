/* =====================================================================
   main.js — the application shell
   ---------------------------------------------------------------------
   Responsibilities
   • pick which lab is on screen and build it lazily
   • run ONE animation loop that drives whichever lab is active
   • header buttons: pause, reset, language, help, fullscreen, quality
   • drawers: experiments, compare, Earth Lab
   • modal: quiz, help, about
   • guided exhibition tours
   • loading progress + WebGL fallback
   ===================================================================== */

import * as THREE from 'three';
import './style.css';
import { t, setLanguage, getLanguage, toggleLanguage, applyTranslations, onLanguageChange } from './shared/i18n.js';
import {
  $, $$, toast, openDrawer, closeDrawer, isDrawerOpen, openModal, closeModal, isModalOpen,
  toggleFullscreen, isFullscreen, paintAllSliders, announce, escapeHtml,
} from './shared/ui.js';
import { createLoop } from './shared/renderer.js';
import { clamp, formatNumber, DEG2RAD } from './shared/utils.js';
import { WaterLab } from './water/lab.js';
import { SolarLab } from './solar/lab.js';
import { PLANETS, ALL_BODIES, getPlanet, SUN, MOON } from './solar/planets.js';

/* ------------------------------------------------------------------ */
/* App state                                                           */
/* ------------------------------------------------------------------ */

const app = {
  lab: 'water',
  quality: localStorage.getItem('jalchakra.quality') || 'high',
  water: null,
  solar: null,
  section: { water: 'scene', solar: 'scene' },
  loaderDone: false,
};

/* ------------------------------------------------------------------ */
/* Loader                                                             */
/* ------------------------------------------------------------------ */

const loader = {
  el: $('#loader'),
  bar: $('#loader-bar'),
  pct: $('#loader-pct'),
  text: $('#loader-text'),
  title: $('#loader-title'),
  set(percent, message, title) {
    const p = clamp(Math.round(percent), 0, 100);
    if (this.bar) this.bar.style.width = `${p}%`;
    if (this.pct) this.pct.textContent = `${p}%`;
    if (message && this.text) this.text.textContent = message;
    if (title && this.title) this.title.textContent = title;
    this.el?.setAttribute('aria-valuenow', String(p));
  },
  hide() {
    if (!this.el) return;
    this.el.classList.add('is-out');
    setTimeout(() => this.el?.remove(), 600);
    app.loaderDone = true;
  },
};

/* Steps that actually happen, so the progress bar is honest. */
const LOAD_STEPS = [
  { pct: 8, key: 'app.loadingAssets' },
  { pct: 26, key: 'app.loadingAssets' },
  { pct: 48, key: 'app.loadingModels' },
  { pct: 72, key: 'app.loadingModels' },
  { pct: 92, key: 'app.loadingModels' },
];

function stepLoader(index, message) {
  const step = LOAD_STEPS[Math.min(index, LOAD_STEPS.length - 1)];
  loader.set(step.pct, message || t(step.key));
}

/* ------------------------------------------------------------------ */
/* Boot                                                              */
/* ------------------------------------------------------------------ */

let loop = null;

async function boot() {
  applyTranslations(document);
  document.body.dataset.lab = app.lab;
  loader.set(5, t('app.loadingAssets'));

  // Give the browser one frame to paint the loader before heavy work.
  await nextFrame();
  stepLoader(0);
  await nextFrame();

  // Create the two labs (the solar one is built lazily but its data is cheap).
  app.water = new WaterLab({ onSectionChange: (s) => setSection(s) });
  app.water.quality = app.quality;
  stepLoader(1);
  await nextFrame();

  app.water.createScene();
  stepLoader(2);
  await nextFrame();

  app.solar = new SolarLab({ onSectionChange: (s) => setSection(s) });
  app.solar.quality = app.quality;
  stepLoader(3);
  await nextFrame();

  app.solar.createScene();
  stepLoader(4);
  await nextFrame();

  wireHeader();
  wireLabSwitch();
  wireDrawerAndModal();
  wireTabs();
  wireTours();
  wireMisc();
  applyQuality(app.quality, { silent: true });

  // Open the lab chosen by the link (#solar / #water) or remembered last time.
  setLab(app.lab, { instant: true });
  stepLoader(5, t('app.loadingModels'));
  await nextFrame();

  // Start the single shared animation loop.
  loop = createLoop({
    update: (dt) => {
      if (app.lab === 'water') app.water.update(dt);
      else app.solar.update(dt);
    },
    render: () => {},
  });

  // Pause the loop's simulation while the tab is hidden (battery friendly);
  // the renderer's own skip is handled inside createLoop.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Nothing to do: createLoop checks document.hidden already.
    }
  });

  loader.set(100, t('app.loadingModels'));
  setTimeout(() => loader.hide(), 260);
  revealApp();
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function revealApp() {
  $('#app').classList.remove('hidden');
  requestAnimationFrame(() => {
    app.water.resizeScene();
    app.solar.resizeScene();
  });
}

/* ------------------------------------------------------------------ */
/* Lab switching                                                      */
/* ------------------------------------------------------------------ */

const LAB_TEXT = {
  water: { title: 'app.brand.water', sub: 'app.brand.waterSub', other: 'app.switchToSolar' },
  solar: { title: 'app.brand.solar', sub: 'app.brand.solarSub', other: 'app.switchToWater' },
};

function setLab(name, { instant = false } = {}) {
  if (!LAB_TEXT[name]) return;
  app.lab = name;
  document.body.dataset.lab = name;
  localStorage.setItem('jalchakra.lab', name);

  $('#lab-water').classList.toggle('hidden', name !== 'water');
  $('#lab-solar').classList.toggle('hidden', name !== 'solar');

  // header text + switch button
  $('#brand-title').textContent = t(LAB_TEXT[name].title);
  $('#brand-sub').textContent = t(LAB_TEXT[name].sub);
  $('#btn-lab-switch').textContent = t(LAB_TEXT[name].other);

  // nav buttons for the right lab
  $$('.topnav .nav-btn').forEach((btn) => {
    const isThisLab = btn.dataset.lab === name;
    btn.classList.toggle('hidden', !isThisLab);
    if (isThisLab) btn.classList.toggle('is-active', btn.dataset.section === app.section[name]);
  });

  app.water.setActive(name === 'water');
  app.solar.setActive(name === 'solar');
  if (name === 'water') {
    requestAnimationFrame(() => app.water.resizeScene());
    app.water.updatePauseUI();
  } else {
    requestAnimationFrame(() => app.solar.resizeScene());
    app.solar.updatePauseUI();
    app.solar.updateSpeedUI();
  }
  closeMobileSheet();
  if (!instant) announce(t(LAB_TEXT[name].title));
}

function wireLabSwitch() {
  $('#btn-lab-switch')?.addEventListener('click', () => {
    const next = app.lab === 'water' ? 'solar' : 'water';
    setLab(next);
    setSection('scene');
  });
}

/* ------------------------------------------------------------------ */
/* Header                                                             */
/* ------------------------------------------------------------------ */

function wireHeader() {
  $('#btn-pause-top')?.addEventListener('click', () => {
    if (app.lab === 'water') app.water.togglePause();
    else app.solar.togglePause();
  });
  $('#btn-reset-top')?.addEventListener('click', () => {
    if (app.lab === 'water') app.water.reset();
    else app.solar.reset();
  });
  $('#btn-lang')?.addEventListener('click', () => {
    const lang = toggleLanguage();
    const btn = $('#btn-lang');
    if (btn) btn.textContent = lang.toUpperCase();
    $('#brand-title').textContent = t(LAB_TEXT[app.lab].title);
    $('#brand-sub').textContent = t(LAB_TEXT[app.lab].sub);
    $('#btn-lab-switch').textContent = t(LAB_TEXT[app.lab].other);
    // Re-render any open panel content in the new language.
    refreshOpenPanels();
    toast(getLanguage() === 'hi' ? 'भाषा: हिन्दी' : 'Language: English');
  });
  $('#btn-help')?.addEventListener('click', () => openHelp());
  $('#btn-fullscreen')?.addEventListener('click', () => {
    toggleFullscreen();
  });
  document.addEventListener('fullscreenchange', () => {
    document.body.classList.toggle('is-fullscreen', isFullscreen());
    const btn = $('#btn-fullscreen');
    if (btn) btn.setAttribute('aria-label', isFullscreen() ? t('app.exitFullscreen') : t('app.fullscreen'));
  });
  $('#btn-menu')?.addEventListener('click', () => {
    const left = app.lab === 'water' ? $('#water-left') : $('#solar-left');
    left?.classList.toggle('is-open');
  });
  $$('.rail-close').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeRail)?.classList.remove('is-open');
    });
  });

  // quality chips
  $('#water-quality')?.addEventListener('click', () => cycleQuality());
  $('#solar-quality')?.addEventListener('click', () => cycleQuality());
  $('#water-camreset')?.addEventListener('click', () => app.water.scene?.resetCamera());
  $('#solar-camreset')?.addEventListener('click', () => {
    app.solar.scene?.overviewCamera();
    $$('.cam-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.cam === 'overview'));
  });

  wireFullscreenLikeKeys();
}

function cycleQuality() {
  const next = app.quality === 'high' ? 'low' : 'high';
  applyQuality(next);
  toast(`${t('app.quality')}: ${next === 'high' ? t('app.high') : t('app.low')}`);
}

function applyQuality(quality, { silent = false } = {}) {
  app.quality = quality;
  localStorage.setItem('jalchakra.quality', quality);
  app.water?.setQuality(quality);
  app.solar?.setQuality(quality);
  const wq = $('#water-quality-text');
  const sq = $('#solar-quality-text');
  if (wq) wq.textContent = quality === 'low' ? t('app.low') : t('app.high');
  if (sq) sq.textContent = quality === 'low' ? t('app.low') : t('app.high');
  if (!silent) announce(`${t('app.quality')}: ${quality}`);
}

/* ------------------------------------------------------------------ */
/* Sections + nav                                                     */
/* ------------------------------------------------------------------ */

function setSection(section) {
  const lab = app.lab;
  if (!['scene', 'experiments', 'quiz', 'compare', 'earthlab'].includes(section)) return;
  // Sections that are drawers/modals still mark the nav button.
  app.section[lab] = section;
  $$('.topnav .nav-btn').forEach((btn) => {
    if (btn.dataset.lab !== lab) return;
    btn.classList.toggle('is-active', btn.dataset.section === section);
  });

  if (section === 'scene') {
    if (isDrawerOpen()) closeDrawer();
    if (isModalOpen()) closeModal();
    closeMobileSheet();
    return;
  }
  if (section === 'experiments') {
    openExperiments();
  } else if (section === 'quiz') {
    openQuiz();
  } else if (section === 'compare') {
    openCompare();
  } else if (section === 'earthlab') {
    openEarthLab();
  }
}

function wireTabs() {
  $$('.topnav .nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lab !== app.lab) return;
      setSection(btn.dataset.section);
      closeMobileSheet();
    });
  });
  $$('[data-open="about"]').forEach((btn) => {
    btn.addEventListener('click', () => openAbout());
  });

  // Mobile bottom-sheet tabs
  $$('#mobile-tabs button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.mobile;
      const isSolar = app.lab === 'solar';
      let rail;
      if (isSolar) {
        rail = target === 'views' ? $('#solar-left') : $('#solar-right');
      } else {
        rail = target === 'views' ? $('#water-left') : target === 'controls' ? $('#water-right') : $('#water-right');
      }
      const alreadyOpen = rail?.classList.contains('is-open');
      const sameTab = btn.classList.contains('is-active');
      closeMobileSheet();
      if (!alreadyOpen || !sameTab) {
        rail?.classList.add('is-open');
        if (rail) rail.scrollTop = 0;
        btn.classList.add('is-active');
        // Show only the part of the rail this tab is about. Groups are marked
        // in index.html with data-mobile-section="controls" or "data".
        if (rail) {
          const want = target === 'views' ? null : target;
          $$('[data-mobile-section]', rail).forEach((el) => {
            el.classList.toggle('is-mobile-hidden', !!want && el.dataset.mobileSection !== want);
          });
          // The sheet title follows the tab you tapped.
          const title = rail.querySelector('.rail-head h2');
          if (title && want) {
            const key = isSolar
              ? want === 'data' ? 'app.time' : 's.panel.time'
              : want === 'data' ? 'w.panel.dashboard' : 'w.panel.controls';
            title.textContent = t(key);
          }
        }
      }
    });
  });
}

function closeMobileSheet() {
  $$('.rail').forEach((r) => r.classList.remove('is-open'));
  $$('#mobile-tabs button').forEach((b) => b.classList.remove('is-active'));
  // Put every rail group back, so the desktop layout is never left filtered.
  $$('[data-mobile-section]').forEach((el) => el.classList.remove('is-mobile-hidden'));
}

/* ------------------------------------------------------------------ */
/* Drawer + modal plumbing                                            */
/* ------------------------------------------------------------------ */

function wireDrawerAndModal() {
  $('#drawer-close')?.addEventListener('click', () => {
    closeDrawer();
    setSection('scene');
  });
  $('#drawer-scrim')?.addEventListener('click', () => {
    closeDrawer();
    setSection('scene');
  });
  $('#modal-close')?.addEventListener('click', () => {
    closeModal();
    resetSectionIfPanel();
  });
  $('#modal-scrim')?.addEventListener('click', () => {
    closeModal();
    resetSectionIfPanel();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (isDrawerOpen()) {
      closeDrawer();
      setSection('scene');
    } else if (isModalOpen()) {
      closeModal();
      resetSectionIfPanel();
    } else {
      closeMobileSheet();
      $$('.info-card').forEach((c) => c.id !== 'solar-info' && c.remove());
    }
  });
}

function resetSectionIfPanel() {
  if (app.section[app.lab] === 'quiz') setSection('scene');
}

function refreshOpenPanels() {
  if (isDrawerOpen()) {
    const title = $('#drawer-title').textContent;
    closeDrawer();
    // Re-open the section the reader was in.
    setSection(app.section[app.lab]);
  }
  if (isModalOpen()) {
    closeModal();
    // The quiz/help/about will be rebuilt by the language listeners of the labs.
  }
  $$('.info-card').forEach((c) => c.id !== 'solar-info' && c.remove());
}

/* ------------------------------------------------------------------ */
/* Experiments (water)                                                */
/* ------------------------------------------------------------------ */

function openExperiments() {
  if (app.lab !== 'water') return;
  openDrawer(t('w.exp.title'), (body) => {
    const lab = app.water;
    return lab.buildExperimentsPanel(body);
  }, {
    onClose: () => {
      if (app.section.water === 'experiments') app.section.water = 'scene';
      $$('.topnav .nav-btn[data-lab="water"]').forEach((b) =>
        b.classList.toggle('is-active', b.dataset.section === 'scene')
      );
      closeMobileSheet();
    },
  });
}

/* ------------------------------------------------------------------ */
/* Quiz (both labs)                                                   */
/* ------------------------------------------------------------------ */

const QUIZZES = {
  water: {
    heading: 'w.quiz.title',
    intro: 'w.quiz.intro',
    questions: [1, 2, 3, 4, 5].map((n) => ({
      q: `w.quiz.q${n}`,
      answers: Array.from({ length: n === 1 ? 3 : n === 4 ? 3 : 4 }, (_, i) => `w.quiz.q${n}.a${i}`),
      correct: { 1: 1, 2: 1, 3: 0, 4: 1, 5: 1 }[n],
      explanation: `w.quiz.q${n}.e`,
    })),
    finals: ['w.quiz.final.poor', 'w.quiz.final.mid', 'w.quiz.final.great'],
  },
  solar: {
    heading: 's.quiz.title',
    intro: 's.quiz.intro',
    questions: [1, 2, 3, 4, 5].map((n) => ({
      q: `s.quiz.q${n}`,
      answers: Array.from({ length: 4 }, (_, i) => `s.quiz.q${n}.a${i}`),
      correct: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 2 }[n],
      explanation: `s.quiz.q${n}.e`,
    })),
    finals: ['s.quiz.final.poor', 's.quiz.final.mid', 's.quiz.final.great'],
  },
};

function openQuiz() {
  const quiz = QUIZZES[app.lab];
  if (!quiz) return;
  openModal(t(quiz.heading), '', {
    onBuild: (body) => buildQuiz(body, quiz),
  });
}

function buildQuiz(container, quiz) {
  let index = 0;
  let score = 0;
  const answers = [];

  const render = () => {
    if (index >= quiz.questions.length) {
      const pct = Math.round((score / quiz.questions.length) * 100);
      const finalKey = pct >= 80 ? quiz.finals[2] : pct >= 50 ? quiz.finals[1] : quiz.finals[0];
      container.innerHTML = `
        <div class="quiz-wrap">
          <div class="quiz-result">
            <div class="score-big">${score}/${quiz.questions.length}</div>
            <div class="score-sub">${escapeHtml(t('app.score'))} · ${pct}%</div>
            <p>${escapeHtml(t(finalKey))}</p>
            <button class="btn btn-primary" data-restart>${escapeHtml(t('app.tryAgain'))}</button>
          </div>
        </div>`;
      container.querySelector('[data-restart]').addEventListener('click', () => {
        index = 0;
        score = 0;
        answers.length = 0;
        render();
      });
      return;
    }

    const q = quiz.questions[index];
    container.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-head">
          <h3 style="font-family:var(--font-sans);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-mute);margin:0">${escapeHtml(t(quiz.heading))}</h3>
          <span class="quiz-progress">${index + 1} / ${quiz.questions.length}</span>
        </div>
        <div class="quiz-bar">
          ${quiz.questions
            .map((_, i) => {
              const cls = i < answers.length ? (answers[i] ? 'is-done' : 'is-miss') : i === index ? 'is-current' : '';
              return `<i class="${cls}"></i>`;
            })
            .join('')}
        </div>
        <h4 class="quiz-q">${escapeHtml(t(q.q))}</h4>
        <div class="quiz-opts">
          ${q.answers
            .map(
              (key, i) => `<button class="quiz-opt" data-answer="${i}">
                <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                <span>${escapeHtml(t(key))}</span>
              </button>`
            )
            .join('')}
        </div>
        <div class="quiz-explain hidden" id="quiz-explain">
          <strong>${escapeHtml(t('app.explanation'))}</strong>
          <span></span>
        </div>
        <div class="quiz-footer">
          <span class="quiz-score-pill">${escapeHtml(t('app.score'))}: ${score}</span>
          <button class="btn btn-primary btn-sm" data-next disabled>${index === quiz.questions.length - 1 ? escapeHtml(t('app.finish')) : escapeHtml(t('app.next'))}</button>
        </div>
      </div>`;

    const opts = Array.from(container.querySelectorAll('.quiz-opt'));
    const explain = container.querySelector('#quiz-explain');
    const nextBtn = container.querySelector('[data-next]');
    let answered = false;

    opts.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const isCorrect = i === q.correct;
        if (isCorrect) score += 1;
        answers[index] = isCorrect;
        opts.forEach((b, j) => {
          b.disabled = true;
          if (j === q.correct) b.classList.add('is-correct');
          else if (j === i) b.classList.add('is-wrong');
        });
        explain.classList.remove('hidden');
        explain.querySelector('span').textContent = t(q.explanation);
        nextBtn.disabled = false;
        nextBtn.focus({ preventScroll: true });
        container.querySelector('.quiz-score-pill').textContent = `${t('app.score')}: ${score}`;
      });
    });

    nextBtn.addEventListener('click', () => {
      index += 1;
      render();
      container.scrollTop = 0;
      container.parentElement.scrollTop = 0;
    });
  };

  render();
  return null;
}

/* ------------------------------------------------------------------ */
/* Compare (solar)                                                    */
/* ------------------------------------------------------------------ */

function openCompare() {
  if (app.lab !== 'solar') return;
  openDrawer(t('s.compare.title'), (body) => buildCompare(body), {
    onClose: () => {
      if (app.section.solar === 'compare') app.section.solar = 'scene';
      $$('.topnav .nav-btn[data-lab="solar"]').forEach((b) =>
        b.classList.toggle('is-active', b.dataset.section === 'scene')
      );
    },
  });
}

function buildCompare(body) {
  const state = { a: 'earth', b: 'jupiter' };
  body.innerHTML = `
    <div class="compare-wrap">
      <p class="quiz-intro">${escapeHtml(t('s.compare.intro'))}</p>
      <div class="compare-pickers">
        <select class="compare-select" id="cmp-a"></select>
        <span class="compare-vs">vs</span>
        <select class="compare-select" id="cmp-b"></select>
      </div>
      <div class="compare-stage">
        <div class="compare-bubble">
          <div class="bubble-wrap"><div class="bubble" id="bubble-a"></div></div>
          <strong id="cmp-a-name"></strong>
          <span id="cmp-a-dia"></span>
        </div>
        <div class="compare-bubble">
          <div class="bubble-wrap"><div class="bubble" id="bubble-b"></div></div>
          <strong id="cmp-b-name"></strong>
          <span id="cmp-b-dia"></span>
        </div>
      </div>
      <p class="compare-note" id="cmp-ratio"></p>
      <table class="compare-table">
        <thead><tr><th></th><th id="th-a"></th><th id="th-b"></th></tr></thead>
        <tbody id="cmp-rows"></tbody>
      </table>
      <button class="btn btn-soft btn-block" id="cmp-3d">${escapeHtml(t('s.compare.view3d'))}</button>
    </div>`;

  const selA = body.querySelector('#cmp-a');
  const selB = body.querySelector('#cmp-b');
  const options = ALL_BODIES.filter((b) => b.id !== 'moon');
  for (const sel of [selA, selB]) {
    sel.innerHTML = options
      .map((b) => `<option value="${b.id}">${escapeHtml(t(b.nameKey))}</option>`)
      .join('');
  }
  selA.value = state.a;
  selB.value = state.b;

  const render = () => {
    const a = getPlanet(state.a);
    const b = getPlanet(state.b);
    const maxDia = 142984;
    // Bubble sizes use the square root of the diameter so the smaller
    // planet is still clearly visible on screen.
    const sizeA = clamp(Math.sqrt(a.diameterKm / maxDia) * 120, 12, 120);
    const sizeB = clamp(Math.sqrt(b.diameterKm / maxDia) * 120, 12, 120);
    const bubbleA = body.querySelector('#bubble-a');
    const bubbleB = body.querySelector('#bubble-b');
    bubbleA.style.width = `${sizeA}px`;
    bubbleA.style.height = `${sizeA}px`;
    bubbleA.style.background = a.swatch;
    bubbleB.style.width = `${sizeB}px`;
    bubbleB.style.height = `${sizeB}px`;
    bubbleB.style.background = b.swatch;

    body.querySelector('#cmp-a-name').textContent = t(a.nameKey);
    body.querySelector('#cmp-b-name').textContent = t(b.nameKey);
    body.querySelector('#cmp-a-dia').textContent = `${formatNumber(a.diameterKm)} km`;
    body.querySelector('#cmp-b-dia').textContent = `${formatNumber(b.diameterKm)} km`;
    body.querySelector('#th-a').textContent = t(a.nameKey);
    body.querySelector('#th-b').textContent = t(b.nameKey);

    const ratio = a.diameterKm / b.diameterKm;
    const ratioEl = body.querySelector('#cmp-ratio');
    if (state.a === state.b) {
      ratioEl.textContent = t('s.compare.more');
    } else if (Math.abs(ratio - 1) < 0.02) {
      ratioEl.textContent = t('s.compare.equal');
    } else if (ratio > 1) {
      ratioEl.textContent = t('s.compare.ratio', {
        a: t(a.nameKey),
        b: t(b.nameKey),
        ratio: ratio.toFixed(2),
      });
    } else {
      ratioEl.textContent = t('s.compare.ratio', {
        a: t(b.nameKey),
        b: t(a.nameKey),
        ratio: (1 / ratio).toFixed(2),
      });
    }

    const rowDefs = [
      ['s.compare.diameter', (p) => `${formatNumber(p.diameterKm)} km`],
      ['s.fact.diameterEarth', (p) => `${p.relativeRadius.toFixed(2)} ×`],
      ['s.compare.orbit', (p) => p.facts?.orbit || (p.orbitDays ? `${formatNumber(p.orbitDays)} days` : '—')],
      ['s.compare.rotation', (p) => (p.rotationDays < 0 ? `${Math.abs(p.rotationDays).toFixed(1)} d (retrograde)` : p.rotationDays < 2 ? `${(p.rotationDays * 24).toFixed(1)} h` : `${p.rotationDays.toFixed(1)} d`)],
      ['s.compare.distance', (p) => (p.distanceMkm ? `${formatNumber(p.distanceMkm, 1)} M km` : '—')],
      ['s.compare.tilt', (p) => `${p.tiltDeg.toFixed(2)}°`],
      ['s.compare.moons', (p) => (p.moons === null || p.moons === undefined ? '—' : `${p.moons}`)],
    ];
    body.querySelector('#cmp-rows').innerHTML = rowDefs
      .map(
        ([labelKey, getter]) =>
          `<tr><td>${escapeHtml(t(labelKey))}</td><td>${escapeHtml(getter(a))}</td><td>${escapeHtml(getter(b))}</td></tr>`
      )
      .join('');
  };

  selA.addEventListener('change', () => {
    state.a = selA.value;
    render();
  });
  selB.addEventListener('change', () => {
    state.b = selB.value;
    render();
  });

  body.querySelector('#cmp-3d').addEventListener('click', () => {
    closeDrawer();
    app.section.solar = 'scene';
    app.solar.scene?.sizeComparisonCamera();
    $$('.cam-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.cam === 'size'));
    toast(t('s.compare.view3d') + ' · ' + t('s.ctrl.scale'), 'warn', 5200);
  });

  render();
  return null;
}

/* ------------------------------------------------------------------ */
/* Earth Lab                                                          */
/* ------------------------------------------------------------------ */

function openEarthLab() {
  if (app.lab !== 'solar') return;
  openDrawer(t('s.earth.title'), (body) => buildEarthLab(body), {
    onClose: () => {
      app.solar.earthPanelVisible = false;
      app.solar.scene?.setRaycastEnabled(true);
      if (app.section.solar === 'earthlab') app.section.solar = 'scene';
      $$('.topnav .nav-btn[data-lab="solar"]').forEach((b) =>
        b.classList.toggle('is-active', b.dataset.section === 'scene')
      );
    },
  });
}

function buildEarthLab(body) {
  const lab = app.solar;
  lab.earthPanelVisible = true;
  // Move the camera to the Earth–Moon view so students can see the globe.
  lab.scene?.earthMoonCamera();
  $$('.cam-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.cam === 'earthmoon'));
  lab.showInfo('earth');

  body.innerHTML = `
    <div class="earthlab-wrap">
      <p class="quiz-intro">${escapeHtml(t('s.earth.intro'))}</p>
      <div class="earth-status" id="earth-status">
        <span class="status-dot"></span>
        <div>
          <h4>${escapeHtml(t('s.earth.state.day'))}</h4>
          <p><span class="earth-time"></span> · <span class="earth-alt"></span></p>
        </div>
      </div>
      <div class="earth-controls">
        <div class="ctrl">
          <label for="earth-lon"><span>${escapeHtml(t('s.earth.marker'))}</span><b id="earth-lon-out">${Math.round(lab.earthMarker.lon)}° E</b></label>
          <input type="range" id="earth-lon" min="0" max="359" step="1" value="${lab.earthMarker.lon}" />
        </div>
        <div class="ctrl">
          <label for="earth-lat"><span>${escapeHtml(t('s.earth.latitude'))}</span><b id="earth-lat-out">${lab.earthMarker.lat.toFixed(0)}°</b></label>
          <input type="range" id="earth-lat" min="-80" max="80" step="1" value="${lab.earthMarker.lat}" />
        </div>
        <div class="ctrl">
          <label><span>${escapeHtml(t('s.earth.spin'))}</span><b id="earth-spin-out">${Math.round(lab.earthSpinDeg)}°</b></label>
          <input type="range" id="earth-spin" min="0" max="359" step="1" value="${Math.round(lab.earthSpinDeg)}" />
        </div>
        <div class="btn-row">
          <button class="btn btn-soft" id="earth-play">${escapeHtml(t('s.earth.play'))}</button>
          <button class="btn btn-quiet" id="earth-reset">${escapeHtml(t('s.earth.reset'))}</button>
        </div>
      </div>
      <p class="earth-tip">${escapeHtml(t('s.earth.hint'))}</p>
      <p class="earth-note">${escapeHtml(t('s.earth.seasonNote'))}</p>
      <p class="exp-intro" style="margin-top:-4px">${escapeHtml(t('s.earth.rotationNote'))}</p>
    </div>`;

  const lon = body.querySelector('#earth-lon');
  const lat = body.querySelector('#earth-lat');
  const spin = body.querySelector('#earth-spin');
  const lonOut = body.querySelector('#earth-lon-out');
  const latOut = body.querySelector('#earth-lat-out');
  const spinOut = body.querySelector('#earth-spin-out');
  const playBtn = body.querySelector('#earth-play');
  paintAllSliders(body);

  const sync = () => {
    lonOut.textContent = `${Math.round(lab.earthMarker.lon)}° E`;
    latOut.textContent = `${lab.earthMarker.lat.toFixed(0)}°`;
    spinOut.textContent = `${Math.round(lab.earthSpinDeg)}°`;
    lab.refreshEarthPanel();
  };

  lon.addEventListener('input', () => {
    lab.setEarthMarker(Number(lon.value), lab.earthMarker.lat);
    lonOut.textContent = `${Math.round(lab.earthMarker.lon)}° E`;
  });
  lat.addEventListener('input', () => {
    lab.setEarthMarker(lab.earthMarker.lon, Number(lat.value));
    latOut.textContent = `${lab.earthMarker.lat.toFixed(0)}°`;
  });
  spin.addEventListener('input', () => {
    lab.earthSpinDeg = Number(spin.value);
    spinOut.textContent = `${Math.round(lab.earthSpinDeg)}°`;
    lab.refreshEarthPanel();
  });

  playBtn.addEventListener('click', () => {
    lab.earthSpinPlaying = !lab.earthSpinPlaying;
    playBtn.textContent = lab.earthSpinPlaying ? `${t('app.pause')}` : t('s.earth.play');
    playBtn.classList.toggle('is-on', lab.earthSpinPlaying);
  });
  body.querySelector('#earth-reset').addEventListener('click', () => {
    lab.earthSpinDeg = 0;
    lab.earthSpinPlaying = false;
    playBtn.textContent = t('s.earth.play');
    lab.setEarthMarker(78, 25);
    lon.value = String(Math.round(lab.earthMarker.lon));
    lat.value = String(Math.round(lab.earthMarker.lat));
    spin.value = '0';
    paintAllSliders(body);
    sync();
  });

  // Stop the simulation clock's spin interfering: mark Earth marker drag active.
  lab.scene?.setRaycastEnabled(false);

  // Let students drag the marker straight on the 3D globe.
  const attachDrag = () => {
    const canvas = document.querySelector('#solar-canvas');
    if (!canvas || canvas.dataset.markerDrag) return;
    canvas.dataset.markerDrag = '1';
    const move = (e) => {
      if (!lab.earthDragging) return;
      const coords = lab.scene?.screenToEarthCoords(e.clientX, e.clientY);
      if (coords) {
        lab.setEarthMarker(coords.lon, coords.lat);
        if (lon) lon.value = String(Math.round(lab.earthMarker.lon));
        if (lat) lat.value = String(Math.round(lab.earthMarker.lat));
        lonOut.textContent = `${Math.round(lab.earthMarker.lon)}° E`;
        latOut.textContent = `${lab.earthMarker.lat.toFixed(0)}°`;
      }
    };
    const up = () => {
      if (lab.earthDragging) {
        lab.earthDragging = false;
        canvas.style.cursor = '';
      }
    };
    canvas.addEventListener('pointerdown', (e) => {
      if (app.section.solar !== 'earthlab' || e.button !== 0) return;
      lab.earthDragging = true;
      canvas.style.cursor = 'grabbing';
      lab.scene.controls.enabled = false;
    });
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };
  attachDrag();
  // Restore orbit controls when leaving the section.
  const restore = () => {
    if (lab.scene) lab.scene.controls.enabled = true;
    lab.earthDragging = false;
  };
  const interval = setInterval(() => {
    if (!document.querySelector('#earth-status')) {
      clearInterval(interval);
      restore();
      lab.scene?.setRaycastEnabled(true);
    } else {
      sync();
    }
  }, 120);

  sync();
  return null;
}

/* ------------------------------------------------------------------ */
/* Help + About                                                       */
/* ------------------------------------------------------------------ */

function openHelp() {
  const isWater = app.lab === 'water';
  const prefix = isWater ? 'w.help' : 's.help';
  const html = `
    <h3>${escapeHtml(t(`${prefix}.title`))}</h3>
    <ul>
      <li>${escapeHtml(t(`${prefix}.drag`))}</li>
      ${isWater
        ? `<li>${escapeHtml(t('w.help.labels'))}</li>
           <li>${escapeHtml(t('w.help.sliders'))}</li>
           <li>${escapeHtml(t('w.help.presets'))}</li>
           <li>${escapeHtml(t('w.help.rain'))}</li>
           <li>${escapeHtml(t('w.help.experiments'))}</li>
           <li>${escapeHtml(t('w.help.reset'))}</li>`
        : `<li>${escapeHtml(t('s.help.click'))}</li>
           <li>${escapeHtml(t('s.help.speed'))}</li>
           <li>${escapeHtml(t('s.help.motion'))}</li>
           <li>${escapeHtml(t('s.help.labels'))}</li>
           <li>${escapeHtml(t('s.help.earth'))}</li>`}
    </ul>
    <h3>${escapeHtml(t('app.keyboard'))}</h3>
    <p>${escapeHtml(t(`${prefix}.keys`))}</p>
    <h3>${escapeHtml(t('app.aboutScience'))}</h3>
    <p>${escapeHtml(isWater ? t('w.about.p5') : t('s.about.p4'))}</p>
    <div class="callout">${escapeHtml(t('app.offlineNote'))}</div>
  `;
  openModal(t('app.help'), html);
}

function openAbout() {
  const isWater = app.lab === 'water';
  const srcs = isWater
    ? [
        [t('w.about.src1'), 'https://www.usgs.gov/water-science-school/water-cycle'],
        [t('w.about.src2'), 'https://www.usgs.gov/special-topics/water-science-school/science/water-cycle-schools'],
        [t('w.about.src3'), 'https://www.nasa.gov/water-cycle/'],
        [t('w.about.src4'), 'https://gpm.nasa.gov/education/water-cycle'],
      ]
    : [
        [t('s.about.src1'), 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'],
        [t('s.about.src2'), 'https://science.nasa.gov/solar-system/planets/'],
        [t('s.about.src3'), 'https://science.nasa.gov/sun/'],
        [t('s.about.src4'), 'https://science.nasa.gov/moon/'],
      ];
  const paragraphs = isWater
    ? ['w.about.p1', 'w.about.p2', 'w.about.p3', 'w.about.p4', 'w.about.p5']
    : ['s.about.p1', 's.about.p2', 's.about.p3', 's.about.p4', 's.about.p5'];
  const html = `
    <h3>${escapeHtml(t('app.aboutScience'))}</h3>
    ${paragraphs.map((p) => `<p>${escapeHtml(t(p))}</p>`).join('')}
    ${!isWater ? `<p class="exp-intro">${escapeHtml(t('s.about.moonNote'))}</p>` : ''}
    <div class="callout">${escapeHtml(isWater ? t('app.illustrative') : t('s.ctrl.scale'))}</div>
    <h3>${escapeHtml(t('app.sources'))}</h3>
    <ul class="source-list">
      ${srcs
        .map(
          ([label, url]) =>
            `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a><span>${escapeHtml(url)}</span></li>`
        )
        .join('')}
    </ul>
    <div class="callout" style="margin-top:12px">${escapeHtml(t('app.offlineNote'))}</p>
  `;
  openModal(t('app.about'), html);
}

/* ------------------------------------------------------------------ */
/* Guided tours                                                       */
/* ------------------------------------------------------------------ */

const TOURS = {
  water: {
    steps: [1, 2, 3, 4, 5, 6].map((n) => ({ title: `w.tour.s${n}.title`, text: `w.tour.s${n}.text` })),
    enter: (step) => {
      const lab = app.water;
      switch (step) {
        case 0:
          lab.scene?.flyTo('overview');
          lab.paused = false;
          lab.updatePauseUI();
          break;
        case 1: {
          lab.scene?.flyTo('evaporation');
          lab.sim.setControls({ sunlight: 100, cooling: 4 });
          lab.controlInputs.sunlight.value = '100';
          lab.controlInputs.cooling.value = '4';
          paintAllSliders($('#water-right'));
          lab.renderControlReadouts();
          lab.syncPresetHighlight(null);
          lab.paused = false;
          lab.updatePauseUI();
          break;
        }
        case 2: {
          lab.scene?.flyTo('clouds');
          lab.sim.setControls({ sunlight: 70, temperature: 28, humidity: 88, cooling: 13 });
          for (const k of ['sunlight', 'temperature', 'humidity', 'cooling']) {
            lab.controlInputs[k].value = String(lab.sim.controls[k]);
          }
          paintAllSliders($('#water-right'));
          lab.renderControlReadouts();
          break;
        }
        case 3:
          lab.scene?.flyTo('rain');
          // Make sure there is cloud water to fall; then trigger the demo.
          if (lab.sim.stores.cloud < 60) lab.sim.stores.cloud = 90;
          lab.triggerRain();
          break;
        case 4:
          lab.scene?.flyTo('underground');
          lab.showStage('infiltration');
          break;
        case 5:
          lab.scene?.flyTo('cycle');
          lab.paused = false;
          lab.updatePauseUI();
          break;
        default:
          break;
      }
    },
    exit: () => {},
  },
  solar: {
    steps: [1, 2, 3, 4, 5].map((n) => ({ title: `s.tour.s${n}.title`, text: `s.tour.s${n}.text` })),
    enter: (step) => {
      const lab = app.solar;
      switch (step) {
        case 0:
          lab.scene?.overviewCamera();
          lab.speed = 1;
          lab.paused = false;
          lab.updateSpeedUI();
          break;
        case 1:
          lab.scene?.overviewCamera();
          lab.speed = 30;
          lab.updateSpeedUI();
          $('#solar-speed').value = String(Math.round((Math.log(30 / 0.25) / Math.log(400)) * 100));
          paintAllSliders($('#solar-right'));
          break;
        case 2:
          lab.selectBody('earth', { fly: true });
          lab.speed = 3;
          lab.updateSpeedUI();
          $('#solar-speed').value = String(Math.round((Math.log(3 / 0.25) / Math.log(400)) * 100));
          paintAllSliders($('#solar-right'));
          break;
        case 3:
          lab.selectBody('jupiter', { fly: true });
          setSection('compare');
          break;
        case 4:
          if (isDrawerOpen()) closeDrawer();
          lab.scene?.overviewCamera();
          break;
        default:
          break;
      }
    },
    exit: () => {},
  },
};

let tourState = null;

function wireTours() {
  $('#tour-next')?.addEventListener('click', () => tourNext());
  $('#tour-prev')?.addEventListener('click', () => tourPrev());
  $('#tour-exit')?.addEventListener('click', () => stopTour());
  $('#tour-pause')?.addEventListener('click', () => {
    if (!tourState) return;
    tourState.paused = !tourState.paused;
    const btn = $('#tour-pause');
    if (btn) btn.textContent = tourState.paused ? t('app.resume') : t('app.pause');
    // A paused tour pauses the simulation too, so students can read.
    if (app.lab === 'water') app.water.togglePause(tourState.paused);
    else app.solar.togglePause(tourState.paused);
  });
}

function startTour() {
  const def = TOURS[app.lab];
  if (!def) return;
  tourState = { step: 0, total: def.steps.length, paused: false, autoTimer: null };
  $('#tour-bar')?.classList.remove('hidden');
  $('#tour-pause') && ($('#tour-pause').textContent = t('app.pause'));
  if (app.lab === 'water') app.water.togglePause(false);
  else app.solar.togglePause(false);
  renderTourStep();
}

function renderTourStep() {
  if (!tourState) return;
  const def = TOURS[app.lab];
  const step = def.steps[tourState.step];
  $('#tour-step').textContent = t('app.tourStep', { n: tourState.step + 1, total: tourState.total });
  $('#tour-title').textContent = t(step.title);
  $('#tour-text').textContent = t(step.text);
  $('#tour-prev').disabled = tourState.step === 0;
  $('#tour-next').textContent =
    tourState.step === tourState.total - 1 ? t('app.finish') : t('app.next');
  def.enter(tourState.step);
}

function tourNext() {
  if (!tourState) return;
  if (tourState.step >= tourState.total - 1) {
    stopTour();
    toast(t('app.tour') + ' ✓');
    return;
  }
  tourState.step += 1;
  renderTourStep();
}

function tourPrev() {
  if (!tourState || tourState.step === 0) return;
  tourState.step -= 1;
  renderTourStep();
}

function stopTour() {
  if (!tourState) return;
  const def = TOURS[app.lab];
  def?.exit?.();
  tourState = null;
  $('#tour-bar')?.classList.add('hidden');
  if (isDrawerOpen()) closeDrawer();
}

/* ------------------------------------------------------------------ */
/* Misc wiring                                                        */
/* ------------------------------------------------------------------ */

function wireFullscreenLikeKeys() {
  document.addEventListener('keydown', (e) => {
    if (isTypingTarget(e.target)) return;
    const key = e.key.toLowerCase();
    if (key === 'f') {
      if (!e.metaKey && !e.ctrlKey) toggleFullscreen();
    } else if (key === 'l') {
      $('#btn-lang')?.click();
    } else if (key === '?' || (key === '/' && e.shiftKey)) {
      openHelp();
    } else if (key === 'p' || key === ' ') {
      // Space or P pauses the lab you are looking at.
      const lab = app.lab === 'solar' ? app.solar : app.water;
      if (lab && lab.togglePause) {
        e.preventDefault();
        lab.togglePause();
      }
    }
  });
}

function wireMisc() {
  // Tour start buttons
  app.water.onStartTour = () => startTour();
  app.solar.onStartTour = () => startTour();

  // Keep buttons' labels in sync when the language changes.
  onLanguageChange(() => {
    applyTranslations(document);
    $('#btn-lab-switch').textContent = t(LAB_TEXT[app.lab].other);
    $('#btn-lang').textContent = getLanguage().toUpperCase();
    if (tourState) renderTourStep();
    const q = $('#solar-quality-text');
    if (q) q.textContent = app.quality === 'low' ? t('app.low') : t('app.high');
    const wq = $('#water-quality-text');
    if (wq) wq.textContent = app.quality === 'low' ? t('app.low') : t('app.high');
    if (app.lab === 'solar') {
      app.solar.updateSpeedUI();
    }
  });

  // Debug/test hook: lets automated tests and curious students inspect
  // the live state from the browser console (e.g. __labs.water.sim.total).
  window.__labs = { water: app.water, solar: app.solar, app };

  // A gentle hint on first visit.
  if (!localStorage.getItem('jalchakra.seenHint')) {
    localStorage.setItem('jalchakra.seenHint', '1');
    setTimeout(() => {
      toast(t('app.help') + ': ' + t(app.lab === 'water' ? 'w.help.drag' : 's.help.drag'), 'info', 6500);
    }, 1600);
  }

  // Announce stage changes to screen readers
  window.__arena_announce = announce;

  // Fix slider fills when the language changes (labels change width).
  paintAllSliders(document);
}

function isTypingTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/* ------------------------------------------------------------------ */
/* WebGL failure handling                                             */
/* ------------------------------------------------------------------ */

/** True when this browser can create a WebGL context at all. */
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function showWebGLFallback() {
  const fallback = $('#webgl-fallback');
  if (!fallback) return;
  fallback.classList.remove('hidden');
  $('#fallback-title').textContent = t('app.webglTitle');
  $('#fallback-body').textContent = t('app.webglBody');
  $('#btn-retry-webgl').textContent = t('app.retry');
  loader.hide();
}

/* ------------------------------------------------------------------ */
/* Go!                                                               */
/* ------------------------------------------------------------------ */

window.addEventListener('error', (e) => {
  if (!app.loaderDone) {
    console.error(e.error || e.message);
  }
});

// Which lab opens first? A link can ask for one directly:  #solar  or  #water .
// Otherwise the last choice is remembered, and the water lab is the default.
const urlLab = (window.location.hash || '').replace('#', '').toLowerCase();
if (urlLab === 'solar' || urlLab === 'water') {
  app.lab = urlLab;
  localStorage.setItem('jalchakra.lab', urlLab);
} else {
  const savedLab = localStorage.getItem('jalchakra.lab');
  if (savedLab === 'solar' || savedLab === 'water') app.lab = savedLab;
}

$('#btn-retry-webgl')?.addEventListener('click', () => window.location.reload());

// Catch browsers with WebGL switched off *before* building the scene, so
// the visitor gets the friendly message instead of a stack trace.
if (!hasWebGL()) {
  showWebGLFallback();
}

boot().catch((err) => {
  console.error('Boot failed:', err);
  if (String(err).toLowerCase().includes('webgl') || !hasWebGL()) {
    showWebGLFallback();
  } else {
    toast('Something went wrong while starting the lab. Try reloading.', 'error', 8000);
    loader.hide();
  }
});
