import pw from '/tmp/pw/node_modules/playwright/index.js'; const { chromium } = pw;

const URL = process.env.URL || 'http://localhost:5199/';
const errors = [];
const logs = [];

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.on('console', (msg) => {
  const txt = msg.text();
  logs.push(`[${msg.type()}] ${txt}`);
  if (msg.type() === 'error') errors.push(txt);
});
page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

await page.goto(URL, { waitUntil: 'load' });
// wait for loader to go away
await page.waitForSelector('#loader', { state: 'detached', timeout: 60000 }).catch(() => {});
await page.waitForTimeout(2500);

const appVisible = await page.isVisible('#app');
console.log('app visible:', appVisible);
console.log('webgl fallback visible:', await page.isVisible('#webgl-fallback'));

// canvas has real pixels?
const canvasInfo = await page.evaluate(() => {
  const c = document.querySelector('#water-canvas');
  if (!c) return null;
  const gl = c.getContext('webgl2') || c.getContext('webgl');
  return { w: c.width, h: c.height, hasGL: !!gl };
});
console.log('water canvas:', JSON.stringify(canvasInfo));

console.log('\n--- console errors ---');
console.log(errors.length ? errors.join('\n') : '(none)');
console.log('\n--- last logs ---');
console.log(logs.slice(-25).join('\n'));

await page.screenshot({ path: 'tests/shot-water-overview.png' });
await browser.close();
