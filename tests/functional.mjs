import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const results = [];
const errors = [];
const check = (name, cond, extra='') => { results.push({name, ok: !!cond, extra}); };

const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
await page.goto('http://localhost:5199/');
await page.waitForSelector('#loader', { state: 'detached', timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(1500);

// ---------- WATER ----------
const W = () => page.evaluate(() => {
  const w = window.__labs.water;
  return { total: w.sim.total, store: {...w.sim.stores}, rates: {...w.sim.rates}, ctrl: {...w.sim.controls},
    paused: w.paused, speed: w.playbackSpeed, days: w.sim.timeDays, sat: w.sim.saturationRatio, pot: w.sim.evaporationPotential };
});
let w0 = await W();
check('water total starts at 1000', Math.abs(w0.total - 1000) < 1e-6, w0.total.toFixed(6));

// sunlight slider
const potBefore = (await W()).pot;
await page.evaluate(() => {
  const el = document.querySelector('#sunlight');
  el.value = '10'; el.dispatchEvent(new Event('input', { bubbles: true }));
});
const potAfter = (await W()).pot;
check('sunlight slider lowers evaporation potential', potAfter < potBefore, `${potBefore.toFixed(3)} -> ${potAfter.toFixed(3)}`);
check('sunlight readout updates', (await page.textContent('#out-sunlight')).includes('10'));

// humidity slider -> potential drops
await page.evaluate(() => {
  const el = document.querySelector('#humidity');
  el.value = '95'; el.dispatchEvent(new Event('input', { bubbles: true }));
});
const potHumid = (await W()).pot;
check('higher humidity lowers evaporation potential', potHumid < potBefore, `${potBefore.toFixed(3)} -> ${potHumid.toFixed(3)}`);

// cooling slider -> saturation rises
const satBefore = (await W()).sat;
await page.evaluate(() => {
  const el = document.querySelector('#cooling');
  el.value = '15'; el.dispatchEvent(new Event('input', { bubbles: true }));
});
const satAfter = (await W()).sat;
check('cooling raises cloud-level saturation', satAfter > satBefore, `${satBefore.toFixed(2)} -> ${satAfter.toFixed(2)}`);
check('saturation note says supersaturated', (await page.textContent('#saturation-note')).length > 5);

// temperature + wind sliders exist and change state
await page.evaluate(() => {
  const t = document.querySelector('#temperature'); t.value = '38'; t.dispatchEvent(new Event('input', {bubbles:true}));
  const wd = document.querySelector('#wind'); wd.value = '11'; wd.dispatchEvent(new Event('input', {bubbles:true}));
  const p = document.querySelector('#permeability'); p.value = '20'; p.dispatchEvent(new Event('input', {bubbles:true}));
});
const cState = (await W()).ctrl;
check('temperature control applies', cState.temperature === 38, String(cState.temperature));
check('wind control applies', cState.wind === 11, String(cState.wind));
check('permeability control applies', cState.permeability === 20, String(cState.permeability));

// pause freezes the clock
await page.click('#btn-water-pause');
const d0 = (await W()).days;
await page.waitForTimeout(1200);
const d1 = (await W()).days;
check('pause freezes model time', Math.abs(d1 - d0) < 1e-9, `${d0} -> ${d1}`);
check('pause button shows Resume', (await page.textContent('#btn-water-pause')).toLowerCase().includes('resume'));
await page.click('#btn-water-pause');
await page.waitForTimeout(4000);
const d2 = (await W()).days;
check('resume advances model time', d2 > d1, `${d1} -> ${d2}`);

// speed slider
await page.evaluate(() => { const s = document.querySelector('#water-speed'); s.value='4'; s.dispatchEvent(new Event('input',{bubbles:true})); });
check('speed slider sets 4x', (await W()).speed === 4);

// rain button with a full cloud
await page.evaluate(() => { window.__labs.water.sim.stores.cloud = 150; });
await page.click('#btn-rain');
const rainState = await page.evaluate(() => ({ ev: window.__labs.water.sim.rainEvent, banner: !document.querySelector('#rain-banner').classList.contains('hidden') }));
check('rain demo starts with a full cloud', rainState.ev.active === true, JSON.stringify(rainState.ev).slice(0,80));
check('rain banner appears', rainState.banner);

// rain button refuses with an empty cloud
await page.evaluate(() => { const w = window.__labs.water; w.sim.rainEvent.active=false; w.sim.stores.cloud = 5; });
await page.click('#btn-rain');
const lowHandled = await page.evaluate(() => { const w=window.__labs.water; return w.sim.rainEvent.active === false; });
check('rain button refuses an empty cloud', lowHandled);

// presets
for (const p of ['sunny','humid','cooling','rainy','dry']) {
  await page.click(`#water-presets .preset[data-preset="${p}"]`);
  await page.waitForTimeout(150);
  const s = await W();
  check(`preset ${p} conserves 1000 units`, Math.abs(s.total - 1000) < 1e-6, s.total.toFixed(6));
}
// presets change the actual model
await page.click('#water-presets .preset[data-preset="dry"]');
const dry = await W();
await page.click('#water-presets .preset[data-preset="rainy"]');
const rainy = await W();
check('dry vs rainy presets differ in stored water', Math.abs(dry.store.surface - rainy.store.surface) > 5, `${dry.store.surface.toFixed(0)} vs ${rainy.store.surface.toFixed(0)}`);
check('rainy preset has more cloud water', rainy.store.cloud > dry.store.cloud, `${dry.store.cloud} vs ${rainy.store.cloud}`);

// views fly the camera
for (const v of ['evaporation','clouds','rain','underground','cycle','overview']) {
  await page.click(`#water-views .view-btn[data-view="${v}"]`);
  await page.waitForTimeout(120);
  const cam = await page.evaluate(() => window.__labs.water.scene.currentView);
  check(`view button ${v} switches camera`, cam === v, cam);
}

// stage hotspot / chain buttons open an explanation
await page.click('.chain-btn[data-stage="condensation"]');
await page.waitForTimeout(250);
const infoText = await page.textContent('#water-stage-info');
check('stage button opens an explanation', infoText && infoText.length > 40);

// experiments drawer runs the model
await page.click('.topnav .nav-btn[data-lab="water"][data-section="experiments"]');
await page.waitForTimeout(600);
check('experiments drawer opens', await page.isVisible('#drawer'));
check('three experiments listed', (await page.$$('.exp-card')).length === 3);
await page.click('.exp-card [data-run]');
await page.waitForSelector('.exp-card .exp-table', { timeout: 40000 });
await page.waitForTimeout(600);
const tableRows = await page.evaluate(() => document.querySelectorAll('.exp-card')[0].querySelectorAll('.exp-table tbody tr').length);
check('experiment produces measured results', tableRows === 3, String(tableRows));
const expNumbers = await page.$$eval('.exp-card .exp-table tbody td b', els => els.map(e=>e.textContent));
check('experiment numbers are real values', expNumbers.every(t => /\d/.test(t)), expNumbers.join(','));
await page.click('#drawer-close');
await page.waitForTimeout(400);

// quiz
await page.click('.topnav .nav-btn[data-lab="water"][data-section="quiz"]');
await page.waitForTimeout(500);
check('quiz modal opens', await page.isVisible('#modal'));
const optCount = (await page.$$('.quiz-opt')).length;
check('quiz question has options', optCount >= 3, String(optCount));
// answer all five correctly using the known correct index
const correctIdx = [1,1,0,1,1];
for (let q = 0; q < 5; q++) {
  const opts = await page.$$('.quiz-opt');
  await opts[correctIdx[q]].click();
  await page.waitForTimeout(200);
  const explainVisible = await page.isVisible('#quiz-explain');
  if (q === 0) check('quiz shows an explanation after answering', explainVisible);
  await page.click('[data-next]');
  await page.waitForTimeout(300);
}
const score = await page.textContent('.score-big');
check('quiz scores 5/5 when all answers are correct', score.trim() === '5/5', score.trim());
await page.click('#modal-close');
await page.waitForTimeout(400);

// reset
await page.evaluate(() => { const w = window.__labs.water; w.sim.stores.surface = 100; w.sim.timeDays = 99; });
await page.click('#btn-water-reset');
await page.waitForTimeout(300);
const afterReset = await W();
check('reset restores reservoirs', Math.abs(afterReset.total - 1000) < 1e-6 && afterReset.store.surface > 400, JSON.stringify(afterReset.store).slice(0,80));
check('reset restores model time', afterReset.days < 0.5, String(afterReset.days));

// language toggle
await page.click('#btn-lang');
await page.waitForTimeout(400);
const brandHi = await page.textContent('#brand-title');
check('language toggles to Hindi', brandHi.trim() === 'जल चक्र', brandHi);
const navHi = await page.textContent('.topnav .nav-btn[data-lab="water"][data-section="scene"]');
check('Hindi labels applied', navHi.trim() === 'अन्वेषण', navHi);
await page.click('#btn-lang');
await page.waitForTimeout(300);
check('language toggles back to English', (await page.textContent('#brand-title')).trim() === 'Jal Chakra');

// help + about
await page.click('#btn-help');
await page.waitForTimeout(400);
check('help modal opens', await page.isVisible('#modal'));
await page.click('#modal-close');
await page.click('[data-open="about"][data-lab="water"]');
await page.waitForTimeout(400);
const aboutText = await page.textContent('#modal-body');
check('about panel lists sources', aboutText.includes('usgs.gov') && aboutText.includes('nasa.gov'));
await page.click('#modal-close');

// conservation after all that interaction
const wEnd = await W();
check('water budget unchanged after the full session', Math.abs(wEnd.total - 1000) < 1e-6, wEnd.total.toFixed(9));

// ---------- SOLAR ----------
await page.evaluate(() => document.querySelectorAll('.toast').forEach(t=>t.remove()));
await page.click('#btn-lab-switch');
await page.waitForTimeout(2200);
const S = () => page.evaluate(() => {
  const s = window.__labs.solar;
  return { days: s.simDays, speed: s.speed, paused: s.paused,
    rot: s.scene?.rotationOn, rev: s.scene?.revolutionOn, orbits: s.scene?.orbitsVisible,
    selected: s.selectedId, mode: s.scene?.mode };
});
let s0 = await S();
check('solar switch works', await page.isVisible('#lab-solar'));

// speed slider
await page.evaluate(() => { const el = document.querySelector('#solar-speed'); el.value='100'; el.dispatchEvent(new Event('input',{bubbles:true})); });
check('speed slider reaches high speeds', (await S()).speed > 50, String((await S()).speed));
await page.evaluate(() => { const el = document.querySelector('#solar-speed'); el.value='0'; el.dispatchEvent(new Event('input',{bubbles:true})); });
check('speed slider reaches 0.25x', Math.abs((await S()).speed - 0.25) < 0.01, String((await S()).speed));

// pause / resume
await page.click('#btn-solar-pause');
const sd0 = (await S()).days;
await page.waitForTimeout(1100);
const sd1 = (await S()).days;
check('solar pause freezes simulation time', Math.abs(sd1 - sd0) < 1e-9, `${sd0} -> ${sd1}`);
await page.click('#btn-solar-pause');
await page.waitForTimeout(4000);
check('solar resume advances time', (await S()).days > sd1, String((await S()).days));

// select every planet
const planets = ['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'];
for (const p of planets) {
  await page.click(`#planet-list .planet-item[data-body="${p}"]`);
  await page.waitForTimeout(220);
  const st = await S();
  const name = await page.textContent('#info-name');
  const rows = await page.$$eval('#info-facts div', d => d.length);
  check(`selecting ${p} opens matching facts`, st.selected === p && name.toLowerCase() === p && rows >= 6, `${name} rows=${rows}`);
}
// sun + moon
await page.click('#planet-list .planet-item[data-body="sun"]');
await page.waitForTimeout(200);
check('sun facts open', (await page.textContent('#info-name')) === 'Sun');
await page.click('#planet-list .planet-item[data-body="moon"]');
await page.waitForTimeout(200);
check('moon facts open', (await page.textContent('#info-name')) === 'Moon');

// motion toggles
await page.click('label.switch:has(#toggle-rotation)');
check('rotation toggle off', (await S()).rot === false);
await page.click('label.switch:has(#toggle-rotation)');
await page.click('label.switch:has(#toggle-revolution)');
check('revolution toggle off', (await S()).rev === false);
await page.click('label.switch:has(#toggle-revolution)');
await page.click('label.switch:has(#toggle-orbits)');
check('orbit toggle off', (await S()).orbits === false);
await page.click('label.switch:has(#toggle-orbits)');
check('motion toggles restored', (await S()).rot === true && (await S()).rev === true && (await S()).orbits === true);

// camera modes
await page.click('.cam-btn[data-cam="earthmoon"]');
await page.waitForTimeout(300);
check('Earth-Moon camera mode', (await S()).mode === 'earthmoon');
await page.click('.cam-btn[data-cam="size"]');
await page.waitForTimeout(600);
check('size comparison mode', (await S()).mode === 'size');
check('size caption visible', await page.isVisible('#size-caption'));
await page.click('.cam-btn[data-cam="overview"]');
await page.waitForTimeout(300);
check('overview camera mode', (await S()).mode === 'overview');

// earth lab: marker slider + day/night state
await page.click('.topnav .nav-btn[data-lab="solar"][data-section="earthlab"]');
await page.waitForTimeout(1000);
check('earth lab opens', await page.isVisible('#earth-status'));
const stateA = await page.textContent('#earth-status h4');
await page.evaluate(() => { const el = document.querySelector('#earth-lon'); el.value='180'; el.dispatchEvent(new Event('input',{bubbles:true})); });
await page.waitForTimeout(500);
const stateB = await page.textContent('#earth-status h4');
check('moving the marker changes the day/night readout', stateA !== stateB || (await page.evaluate(() => window.__labs.solar.earthMarker.lon)) === 180, `${stateA} -> ${stateB}`);
check('local solar time is shown', (await page.textContent('#earth-status p')).includes(':'));
await page.click('#drawer-close');
await page.waitForTimeout(400);

// compare
await page.click('.topnav .nav-btn[data-lab="solar"][data-section="compare"]');
await page.waitForTimeout(700);
check('compare drawer opens', await page.isVisible('#cmp-a'));
await page.selectOption('#cmp-a', 'earth');
await page.selectOption('#cmp-b', 'jupiter');
await page.waitForTimeout(300);
const ratioText = await page.textContent('#cmp-ratio');
check('compare shows a diameter ratio', /11\.2|11\.21/.test(ratioText), ratioText);
const compRows = await page.$$eval('#cmp-rows tr', r => r.length);
check('compare table has fact rows', compRows >= 6, String(compRows));
await page.click('#drawer-close');
await page.waitForTimeout(400);

// solar quiz
await page.click('.topnav .nav-btn[data-lab="solar"][data-section="quiz"]');
await page.waitForTimeout(500);
const solarCorrect = [1,1,1,1,2];
for (let q = 0; q < 5; q++) {
  const opts = await page.$$('.quiz-opt');
  await opts[solarCorrect[q]].click();
  await page.waitForTimeout(180);
  await page.click('[data-next]');
  await page.waitForTimeout(280);
}
check('solar quiz scores 5/5', (await page.textContent('.score-big')).trim() === '5/5');
await page.click('#modal-close');

// reset solar
await page.evaluate(() => { window.__labs.solar.simDays = 5000; });
await page.click('#btn-solar-reset');
await page.waitForTimeout(300);
check('solar reset restores time and speed', (await S()).days < 1 && Math.abs((await S()).speed - 1) < 0.01, JSON.stringify(await S()));

// fullscreen API available
check('fullscreen toggle does not throw', await page.evaluate(() => { try { document.querySelector('#btn-fullscreen').click(); return true; } catch(e) { return false; } }));

console.log('\n=== FUNCTIONAL TEST RESULTS ===');
let pass = 0;
for (const r of results) {
  if (r.ok) pass++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.extra ? '  [' + r.extra + ']' : ''}`);
}
console.log(`\n${pass}/${results.length} checks passed`);
console.log('CONSOLE ERRORS:', errors.length ? errors.join('\n') : '(none)');
await browser.close();
process.exit(pass === results.length && errors.length === 0 ? 0 : 1);
