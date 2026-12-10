import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
await page.goto('http://localhost:5199/');
await page.waitForSelector('#loader', { state: 'detached', timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(1200);
// hide toast + tour helper to see the scene
await page.evaluate(() => { document.querySelectorAll('.toast').forEach(t=>t.remove()); });

const views = ['overview','evaporation','clouds','rain','underground','cycle'];
for (const v of views) {
  await page.evaluate((view) => {
    const w = window.__labs.water;
    w.scene.flyTo(view, { instant: true });
    document.querySelectorAll('.toast').forEach(t=>t.remove());
  }, v);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `tests/v-${v}.png` });
  console.log('shot', v);
}
console.log('state:', await page.evaluate(() => {
  const s = window.__labs.water.sim;
  return { total: s.total, stores: s.stores, evap: s.rates.evaporation, sat: s.saturationRatio };
}));
console.log('ERRORS:', errors.length ? errors.join('\n') : '(none)');
await browser.close();
