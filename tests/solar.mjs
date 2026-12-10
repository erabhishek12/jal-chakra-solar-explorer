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
await page.click('#btn-lab-switch');
await page.waitForTimeout(2500);
await page.evaluate(() => document.querySelectorAll('.toast').forEach(t=>t.remove()));
await page.screenshot({ path: 'tests/s-01-overview.png' });
console.log('ok overview');

// focus a planet
await page.evaluate(() => window.__labs.solar.selectBody('saturn', { fly: false }));
await page.evaluate(() => window.__labs.solar.scene.focusBody('saturn', { instant: true }));
await page.waitForTimeout(1800);
await page.screenshot({ path: 'tests/s-02-saturn.png' });
console.log('ok saturn');

// earth lab
await page.click('.topnav .nav-btn[data-lab="solar"][data-section="earthlab"]');
await page.waitForTimeout(2200);
await page.screenshot({ path: 'tests/s-03-earthlab.png' });
console.log('ok earthlab');

// compare
await page.click('#drawer-close');
await page.waitForTimeout(600);
await page.click('.topnav .nav-btn[data-lab="solar"][data-section="compare"]');
await page.waitForTimeout(1200);
await page.screenshot({ path: 'tests/s-04-compare.png' });
console.log('ok compare');

// size comparison
await page.click('#drawer-close');
await page.waitForTimeout(500);
await page.evaluate(() => { const s = window.__labs.solar; s.scene.mode='size'; s.scene.sizeComparisonCamera({instant:true}); });
await page.waitForTimeout(1600);
await page.screenshot({ path: 'tests/s-05-size.png' });
console.log('ok size');

// quiz
await page.click('.topnav .nav-btn[data-lab="solar"][data-section="quiz"]');
await page.waitForTimeout(900);
await page.screenshot({ path: 'tests/s-06-quiz.png' });
console.log('ok quiz');

console.log('ERRORS:', errors.length ? errors.join('\n') : '(none)');
await browser.close();
