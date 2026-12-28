// Pictures of the story and of the endless battle: node dev/story.mjs <outdir> [width] [height]
import { chromium } from 'playwright';
const [out, w = 1112, h = 834] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
await c.addInitScript(() => localStorage.setItem('roman-raider-online-v1', '{"name":"Brave Iron Eagle"}'));
const p = await c.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log(m.text()); });
const pic = (n) => p.screenshot({ path: `${out}/${n}.png` });
await p.goto('http://localhost:5199/?low'); await p.waitForSelector('.title .go');
await p.tap('.title .go'); await p.waitForTimeout(3000); await pic('st-1'); await p.tap('.talk'); await p.waitForTimeout(1500); await pic('st-2'); await p.tap('.talk'); await p.waitForTimeout(1500); await pic('st-3'); await p.tap('.skip');
await p.evaluate(() => { for (const m of ['bandits', 'gauls', 'night', 'carthage', 'egypt', 'siege', 'sparta', 'vikings', 'persia', 'dark']) window.game.save.stars[m] = 3; });
await p.tap('.bar1 .btn2'); await p.waitForSelector('.title .go'); await p.tap('.title .go'); await p.waitForTimeout(1500);
for (const n of [1, 2, 3, 4, 5, 6]) { await p.waitForTimeout(1800); await pic(`cr-${n}`); await p.tap('.talk'); }
await p.waitForTimeout(800); await pic('fo-map'); await p.getByRole('button', { name: 'Defend your kingdom' }).tap(); await p.waitForTimeout(500); await pic('fo-brief'); await p.tap('.sheet .go'); await p.waitForTimeout(1500);
await p.evaluate(() => { const w = window.game.world(); w.waveOn = true; w.wave = 3; }); await p.waitForSelector('.card', { timeout: 60000 }); await p.waitForTimeout(800); await pic('fo-gift');
await p.tap('.card'); await p.waitForTimeout(9000); await pic('fo-boss'); await p.evaluate(() => { const w = window.game.world(); w.king.hp = 0; w.finish('lost'); }); await p.waitForSelector('.waves', { timeout: 60000 }); await p.waitForTimeout(600); await pic('fo-end');
await b.close();
