// node dev/shot.mjs <path> <out.png> [width] [height] : a picture of a page of the running dev server.
import { chromium } from 'playwright';
const [path, out, w = 1400, h = 620] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.text().slice(0, 600)); }); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:5199' + path); await p.waitForFunction('window.ready', null, { timeout: 35000 }).catch(() => console.log('not ready'));
await p.screenshot({ path: out }); await b.close();
