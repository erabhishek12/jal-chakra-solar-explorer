import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
await page.goto('http://localhost:5199/');
await page.waitForSelector('#loader', { state: 'detached', timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(1000);
await page.click('#btn-lab-switch');
await page.waitForTimeout(2600);
await page.evaluate(() => document.querySelectorAll('.toast').forEach(t=>t.remove()));
await page.screenshot({ path: 'tests/s-01-overview.png' });

// verify all planets project inside the stage
const report = await page.evaluate(() => {
  const s = window.__labs.solar.scene;
  const rect = s.canvas.getBoundingClientRect();
  return s.planets.map(p => {
    const wp = p.mesh.getWorldPosition(p.mesh.position.clone());
    const pr = wp.clone().project(s.camera);
    const x = (pr.x*0.5+0.5)*rect.width, y = (-pr.y*0.5+0.5)*rect.height;
    return `${p.data.id}: ${Math.round(x)},${Math.round(y)} inside=${x>0&&x<rect.width&&y>0&&y<rect.height} z=${pr.z.toFixed(2)}`;
  }).join('\n');
});
console.log(report);
await page.evaluate(() => window.__labs.solar.scene.focusBody('saturn', { instant: true }));
await page.waitForTimeout(1800);
await page.screenshot({ path: 'tests/s-02-saturn.png' });
console.log('ERRORS:', errors.length ? errors.join('\n') : '(none)');
await browser.close();
