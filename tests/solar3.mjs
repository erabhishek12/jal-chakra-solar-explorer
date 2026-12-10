import pw from '/tmp/pw/node_modules/playwright/index.js';
const { chromium } = pw;
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
await page.goto('http://localhost:5199/');
await page.waitForSelector('#loader', { state: 'detached', timeout: 60000 }).catch(()=>{});
await page.waitForTimeout(900);
await page.click('#btn-lab-switch');
await page.waitForTimeout(2600);
await page.evaluate(() => document.querySelectorAll('.toast').forEach(t=>t.remove()));
await page.screenshot({ path: 'tests/s-01-overview.png' });
// click a planet in the list -> info card
await page.click('#planet-list .planet-item[data-body="saturn"]');
await page.waitForTimeout(2400);
await page.screenshot({ path: 'tests/s-02-saturn.png' });
console.log('card:', await page.evaluate(() => {
  const c = document.querySelector('#solar-info');
  return { hidden: c.classList.contains('hidden'), name: document.querySelector('#info-name').textContent,
    rows: document.querySelectorAll('#info-facts div').length, fact: document.querySelector('#info-fact').textContent.slice(0,60) };
}));
console.log('ERRORS:', errors.length ? errors.join('\n') : '(none)');
await browser.close();
