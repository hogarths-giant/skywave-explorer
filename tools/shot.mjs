// Headless screenshot + smoke test for SkyWave Explorer pages.
import { createRequire } from 'module';
import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright-core'); } catch { pw = require('/private/tmp/claude-501/s/998355895423/scratchpad/node_modules/playwright-core'); }
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const args = process.argv.slice(2);
const hash = args[0] || 'askaroo.com/'; const out = args[1] || 'shot.png';
let w = 844, h = 390, wait = 1500; const actions = [];
for (let i = 2; i < args.length; i++) {
  const a = args[i];
  if (a === '--w') w = +args[++i]; else if (a === '--h') h = +args[++i];
  else if (a === '--wait') actions.push({ wait: +args[++i] });
  else if (a === '--tap') { const [x, y] = args[++i].split(',').map(Number); actions.push({ tap: [x, y] }); }
  else if (a === '--eval') actions.push({ eval: args[++i] });
  else if (a === '--shot') actions.push({ shot: args[++i] });
}
const browser = await pw.chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: false });
const errs = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', e => errs.push('pageerror: ' + e.message));
await page.goto('file://' + root + '/index.html?nointro#' + hash);
await page.waitForTimeout(wait);
for (const a of actions) {
  if (a.wait) await page.waitForTimeout(a.wait);
  if (a.tap) { await page.mouse.click(a.tap[0], a.tap[1]); await page.waitForTimeout(250); }
  if (a.eval) { const r = await page.evaluate(a.eval); if (r !== undefined) console.log('eval:', JSON.stringify(r)); }
  if (a.shot) await page.screenshot({ path: a.shot });
}
await page.screenshot({ path: out });
console.log(errs.length ? errs.join('\n') : 'no console errors');
await browser.close();
