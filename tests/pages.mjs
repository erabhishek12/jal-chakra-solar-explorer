/* Verify the two GitHub-Pages folders work on a plain static server. */
import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const base = 'http://localhost:5200';
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const ctx = await browser.newContext({ viewport: { width: 1400, height: 880 } });

async function open(path, expectLab, shot) {
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(`${path}: ${m.text()}`); });
  page.on('pageerror', e => errors.push(`${path}: PAGEERROR ${e.message}`));
  page.on('requestfailed', r => errors.push(`${path}: FAILED ${r.url()}`));
  const res = await page.goto(base + path, { waitUntil: 'load' });
  const status = res.status();
  await page.waitForSelector('#loader', { state: 'detached', timeout: 90000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const lab = await page.evaluate(() => document.body.dataset.lab);
  const hash = await page.evaluate(() => location.hash);
  const canvasOk = await page.evaluate(() => {
    const c = [...document.querySelectorAll('canvas.scene-canvas')].find((el) => el.offsetParent !== null);
    const visible = !!c;
    return !!c && visible && c.width > 100 && c.height > 100;
  });
  await page.evaluate(() => document.querySelectorAll('.toast').forEach(t => t.remove()));
  await page.screenshot({ path: shot });
  console.log(`${path} -> HTTP ${status}, lab=${lab}, hash="${hash}", canvas=${canvasOk}`);
  return { page, lab, canvasOk };
}

// 1. landing page
const landing = await ctx.newPage();
landing.on('pageerror', e => errors.push(`/: PAGEERROR ${e.message}`));
const lr = await landing.goto(base + '/', { waitUntil: 'load' });
await landing.screenshot({ path: 'tests/p-00-landing.png' });
const links = await landing.$$eval('a.card', as => as.map(a => a.getAttribute('href')));
console.log(`/ -> HTTP ${lr.status()}, cards: ${links.join(' ')}`);
await landing.close();

// 2. water folder
const w = await open('/water/', 'water', 'tests/p-01-water.png');
const waterOk = await w.page.evaluate(() => ({
  days: window.__labs?.water?.sim?.timeDays,
  budget: Number((window.__labs?.water?.sim?.total ?? 0).toFixed(3)),
  paused: window.__labs?.water?.sim?.paused,
  views: document.querySelectorAll('[data-view]').length,
}));
console.log('   water state:', JSON.stringify(waterOk));
await w.page.close();

// 3. solar folder
const s = await open('/solar/', 'solar', 'tests/p-02-solar.png');
const solarOk = await s.page.evaluate(() => ({
  bodies: window.__labs?.solar?.scene?.planets?.length,
  days: window.__labs?.solar?.sim?.days,
}));
console.log('   solar state:', JSON.stringify(solarOk));
await s.page.close();

// 4. deep link inside the water folder
const d = await ctx.newPage();
d.on('pageerror', e => errors.push(`/water/#solar: PAGEERROR ${e.message}`));
await d.goto(base + '/water/#solar', { waitUntil: 'load' });
await d.waitForSelector('#loader', { state: 'detached', timeout: 90000 }).catch(() => {});
await d.waitForTimeout(1500);
console.log('   /water/#solar opens lab =', await d.evaluate(() => document.body.dataset.lab));
await d.close();

console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : '(none)');
await browser.close();
