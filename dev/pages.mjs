// Pictures of the map, the armory, and the barracks with some progress: node dev/pages.mjs <outdir> [width] [height]
import { chromium } from 'playwright';
const [out, w = 1112, h = 834] = process.argv.slice(2);
const save = { v: 1, seen: ['story:night'], gold: 1480, stars: { bandits: 3, gauls: 2, night: 1, carthage: 3, egypt: 2 }, owned: ['spatha', 'chain', 'lion', 'axe', 'round', 'purple', 'c-blue', 'snow', 'mail'], worn: { weapon: 'axe', armor: 'chain', helmet: 'lion', shield: 'round', cape: 'purple', color: 'c-blue', horse: 'snow', barding: 'mail' }, army: { legion: 12, archers: 4, riders: 2, level: 2 } };
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
await c.addInitScript((s) => localStorage.setItem('roman-raider', s), JSON.stringify(save));
await c.addInitScript(() => localStorage.setItem('roman-raider-online-v1', '{"name":"Brave Iron Eagle"}'));
const p = await c.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log(m.text()); });
const pic = (n) => p.screenshot({ path: `${out}/${n}.png` });
await p.goto('http://localhost:5199/?low'); await p.waitForSelector('.title .go'); await p.tap('.title .go'); await p.waitForTimeout(800); await pic('map');
await p.tap('.bar2 .btn2:not(.quiet)'); await p.waitForTimeout(5000); await pic('shop-weapon');
for (const [n, k, i] of [['helmet', 'Helmets', 'Dragon helmet'], ['shield', 'Shields', 'Sun shield'], ['cape', 'Capes', 'Wings of Victory'], ['horse', 'Horses', 'Pegasus'], ['armor', 'Armor', 'Golden armor'], ['color', 'Colors', 'Pure gold']]) { await p.tap(`.tab[aria-label="${k}"]`); await p.waitForTimeout(1500); await p.locator(`.ware[aria-label="${i}"]`).tap(); await p.waitForTimeout(3500); await pic(`shop-${n}`); }
await p.tap('.tab[aria-label="Army"]'); await p.waitForTimeout(2000); await pic('shop-army');
await b.close();
