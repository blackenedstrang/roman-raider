// Pictures of the online pages, with some players in the list: node dev/online.mjs <outdir> [width] [height]
import { chromium } from 'playwright';
const [out, w = 1112, h = 834] = process.argv.slice(2), HOME = 'http://localhost:5199';
const ALL = ['bandits', 'gauls', 'night', 'carthage', 'egypt', 'siege', 'sparta', 'vikings', 'persia', 'dark'];
const NAMES = ['Brave Iron Eagle', 'Lucky Moon Bear', 'Max', 'Swift Golden Wolf', 'Оленка 7', 'WWWWWWWWWWWWWWWWWW', 'Happy Cloud Fox', 'Rex 2026', 'Bold Storm Lion', 'Zoë', 'Calm River Owl', 'Proud Star Horse'];
for (const [i, name] of [...NAMES, ...NAMES].entries()) {
  const n = 1 + (i * 7) % 10, king = n === 10;
  const save = { stars: Object.fromEntries(ALL.slice(0, n).map((m, k) => [m, 1 + (i + k) % 3]).sort((a, b) => (a[0] < b[0] ? -1 : 1))), best: { normal: king ? 4 + i : 0, hard: king ? i : 0 }, king, seen: [], owned: [], army: { legion: 8, archers: 2, riders: 0, level: 1 }, gold: 0, worn: {}, hard: false, counts: {}, gen: 0, at: 1 };
  const r = await fetch(`${HOME}/api/player`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, save }) });
  if (r.status !== 201) console.log(name, await r.text());
}
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
const p = await c.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log(m.text()); });
const pic = async (n) => { await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${n}.png` }); }, tap = (name) => p.getByRole('button', { name, exact: true }).tap();
await p.goto(`${HOME}/?low`); await p.waitForSelector('.title .go'); await tap('Play'); await pic('name');
await p.fill('.namefield', 'rex.com'); await pic('name-bad'); await tap('I have a code'); for (const s of '7KQM3') await p.locator('.keys32 button', { hasText: s }).tap(); await pic('code'); await tap('Back');
await tap('A random name'); await p.fill('.namefield', 'Noble Bronze Raven'); await tap('OK'); await p.waitForSelector('.talk'); await p.tap('.skip');
await p.evaluate((all) => { const s = window.game.save; all.slice(0, 1).forEach((m) => { s.stars[m] = 1; }); s.kills = 214; s.castles = 1; s.gold = 160; }, ALL); await pic('map');
await tap('Best Romans'); await p.waitForSelector('.board ol'); await pic('board-campaign'); await tap('Kingdom'); await p.waitForSelector('.board ol'); await pic('board-kingdom'); await tap('Back'); await tap('Back'); await pic('title'); await tap('Settings'); await pic('settings');
await p.locator('.online').getByText('Delete my online data').tap(); await pic('settings-ask');
await b.close();
