// Pictures of the real page: node dev/play.mjs <outdir> [url]
import { chromium } from 'playwright';
const [out, url = 'http://localhost:5199/'] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: 1112, height: 834 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
const p = await c.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log(m.text()); });
await p.goto(url); await p.waitForSelector('.go'); await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/p1.png` });
await p.tap('.go'); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/p2.png` });
await p.tap('.sheet .go'); await p.waitForTimeout(4000); await p.screenshot({ path: `${out}/p3.png` });
await p.evaluate(() => window.game.robot(true)); await p.waitForTimeout(40000); await p.screenshot({ path: `${out}/p4.png` });
console.log(await p.evaluate(() => { const w = window.game.world(); return [w.t, w.kills, w.hero.x, w.hero.z, w.phase]; }));
await b.close();
