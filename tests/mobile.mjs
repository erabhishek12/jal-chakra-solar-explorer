import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium, devices } = pw;
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
  userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36' });
const page = await ctx.newPage();
page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
await page.goto('http://localhost:5199/');
await page.waitForSelector('#loader', { state: 'detached', timeout: 90000 }).catch(()=>{});
await page.waitForTimeout(2000);
await page.evaluate(() => document.querySelectorAll('.toast').forEach(t=>t.remove()));
await page.screenshot({ path: 'tests/m-01.png' });

const layout = await page.evaluate(() => {
  const canvas = document.querySelector('#water-canvas').getBoundingClientRect();
  const tabs = document.querySelector('#mobile-tabs').getBoundingClientRect();
  const rail = document.querySelector('#water-right').getBoundingClientRect();
  return { canvas: { w: Math.round(canvas.width), h: Math.round(canvas.height) },
    tabs: { h: Math.round(tabs.height), visible: tabs.height > 0 },
    railHidden: rail.top >= window.innerHeight - 5,
    horizontalScroll: document.documentElement.scrollWidth > window.innerWidth + 1 };
});
console.log('layout', JSON.stringify(layout));

// open controls sheet
await page.click('#mobile-tabs button[data-mobile="controls"]');
await page.waitForTimeout(900);
const sheet = await page.evaluate(() => {
  const r = document.querySelector('#water-right'); const b = r.getBoundingClientRect();
  return { open: r.classList.contains('is-open'), top: Math.round(b.top), height: Math.round(b.height),
    maxHeightPct: Math.round(100*b.height/window.innerHeight) };
});
console.log('sheet', JSON.stringify(sheet));
const controlsOnly = await page.evaluate(() => ({
  dashVisible: !!document.querySelector('#water-dashboard')?.offsetParent,
  slidersVisible: !!document.querySelector('#water-controls')?.offsetParent,
}));
console.log('controls tab shows sliders only:', JSON.stringify(controlsOnly));
await page.screenshot({ path: 'tests/m-02-controls.png' });

// change a slider on mobile
await page.evaluate(() => { const el = document.querySelector('#sunlight'); el.value='40'; el.dispatchEvent(new Event('input',{bubbles:true})); });
console.log('sunlight after touch change:', await page.textContent('#out-sunlight'));
// Data tab shows the live numbers instead of the sliders
await page.click('#mobile-tabs button[data-mobile="data"]');
await page.waitForTimeout(900);
const dataOnly = await page.evaluate(() => ({
  dashVisible: !!document.querySelector('#water-dashboard')?.offsetParent,
  slidersVisible: !!document.querySelector('#water-controls')?.offsetParent,
  pauseVisible: !!document.querySelector('#btn-water-pause')?.offsetParent,
}));
console.log('data tab shows dashboard only:', JSON.stringify(dataOnly));
await page.screenshot({ path: 'tests/m-02b-data.png' });
// close sheet
await page.click('.rail-close[data-close-rail="water-right"]');
await page.waitForTimeout(700);
await page.screenshot({ path: 'tests/m-03-closed.png' });

// solar on mobile
await page.click('#btn-lab-switch');
await page.waitForTimeout(2600);
// Software rendering is slow, so jump straight to the settled camera.
await page.evaluate(() => window.__labs.solar.scene.overviewCamera({ instant: true }));
await page.evaluate(() => document.querySelectorAll('.toast').forEach(t=>t.remove()));
await page.screenshot({ path: 'tests/m-04-solar.png' });
// planet list sheet
await page.click('#mobile-tabs button[data-mobile="views"]');
await page.waitForTimeout(800);
await page.screenshot({ path: 'tests/m-05-planets.png' });
const planetVisible = await page.isVisible('#planet-list .planet-item[data-body="mars"]');
console.log('planet list reachable on mobile:', planetVisible);
await page.click('#planet-list .planet-item[data-body="mars"]');
await page.waitForTimeout(1500);
console.log('selected on mobile:', await page.textContent('#info-name'));
await page.screenshot({ path: 'tests/m-06-mars.png' });
console.log('ERRORS:', errors.length ? errors.join('\n') : '(none)');
await browser.close();
