/* Check the DEPLOYED GitHub Pages site (both labs) in a real browser. */
import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const base = 'https://erabhi.in/jal-chakra-solar-explorer';
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const ctx = await browser.newContext({ viewport: { width: 1400, height: 880 } });

async function check(path, wantLab, shot) {
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(`${path}: ${m.text()}`); });
  page.on('pageerror', e => errors.push(`${path}: PAGEERROR ${e.message}`));
  page.on('requestfailed', r => errors.push(`${path}: FAILED ${r.url()}`));
  const res = await page.goto(base + path, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#loader', { state: 'detached', timeout: 90000 }).catch(() => {});
  await page.waitForTimeout(3500);
  const state = await page.evaluate(() => {
    const c = [...document.querySelectorAll('canvas.scene-canvas')].find((el) => el.offsetParent !== null);
    return {
      lab: document.body.dataset.lab,
      title: document.querySelector('#brand-title')?.textContent?.trim(),
      hash: location.hash,
      canvas: c ? `${c.width}x${c.height}` : null,
      water: window.__labs?.water?.sim?.total,
      planets: window.__labs?.solar?.scene?.planets?.length,
    };
  });
  await page.evaluate(() => document.querySelectorAll('.toast').forEach(t => t.remove()));
  await page.screenshot({ path: shot });
  console.log(`${path} HTTP ${res.status()}`, JSON.stringify(state), wantLab === state.lab ? 'OK' : `EXPECTED ${wantLab}`);
  await page.close();
  return state;
}

const landing = await ctx.newPage();
const lr = await landing.goto(base + '/', { waitUntil: 'load' });
console.log('/ HTTP', lr.status(), await landing.title());
await landing.screenshot({ path: 'tests/live-00-landing.png' });
await landing.close();

await check('/water/', 'water', 'tests/live-01-water.png');
await check('/solar/', 'solar', 'tests/live-02-solar.png');

// switching labs inside the deployed app must still work
const page = await ctx.newPage();
page.on('pageerror', e => errors.push(`switch: PAGEERROR ${e.message}`));
await page.goto(base + '/water/', { waitUntil: 'load' });
await page.waitForSelector('#loader', { state: 'detached', timeout: 90000 }).catch(() => {});
await page.waitForTimeout(2000);
await page.click('#btn-lab-switch');
await page.waitForTimeout(3000);
console.log('after in-app switch -> lab =', await page.evaluate(() => document.body.dataset.lab));
await page.close();

console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : '(none)');
await browser.close();
