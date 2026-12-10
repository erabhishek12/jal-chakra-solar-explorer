import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const URL = process.env.URL || 'http://localhost:5199/';
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })).newPage();
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
await page.goto(URL, { waitUntil: 'load' });
await page.waitForSelector('#loader', { state: 'detached', timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(1800);

const shot = async (name) => { await page.screenshot({ path: `tests/shot-${name}.png` }); console.log('shot', name); };
await shot('01-overview');

// views
for (const v of ['evaporation','clouds','rain','underground','cycle']) {
  await page.click(`#water-views .view-btn[data-view="${v}"]`);
  await page.waitForTimeout(2200);
  const name = `02-view-${v}`;
  await shot(name);
}
await browser.close();
console.log('\nERRORS:', errors.length ? errors.join('\n') : '(none)');
