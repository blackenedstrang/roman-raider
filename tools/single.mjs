// Puts the whole game into one HTML file: npm run single. The file opens with a double click and needs no server.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'vite';

const made = await build({
  mode: 'single', logLevel: 'warn', configFile: false, base: './',
  define: { __VERSION__: JSON.stringify(JSON.parse(readFileSync('package.json', 'utf8')).version.split('.').slice(0, 2).join('.')), __OLD_VERSIONS__: '[]' },
  build: { write: false, target: 'es2022', assetsInlineLimit: 1e8, chunkSizeWarningLimit: 5000, copyPublicDir: false },
});
const files = (Array.isArray(made) ? made[0] : made).output;
const css = files.filter((f) => f.fileName.endsWith('.css')).map((f) => String(f.source)).join('\n');
const js = files.filter((f) => f.type === 'chunk').map((f) => f.code).join('\n').replaceAll('</script', '<\\/script');
let html = String(files.find((f) => f.fileName === 'index.html').source);
// The file has no neighbors, so the lines that load other files go away. Vite writes each of them on its own line.
html = html.split('\n').filter((l) => !['<script', '<link'].some((t) => l.trimStart().startsWith(t))).join('\n').replace('%VERSION%', '');
html = html.replace('</head>', () => `<style>${css}</style></head>`).replace('</body>', () => `<script type="module">${js}</script></body>`);
if (/(?:src|href)="\.?\//.test(html.slice(0, html.indexOf('<style>')))) throw new Error('A link to another file is left');
html = html.replace('</title>', '</title><meta name="claude:search" content="Roman Raider, a 3D action game in the browser. The player is a Roman soldier with a horse and an army, raids castles, defends the king, buys armor in an armory, and becomes the king. It has touch buttons for a tablet and also works with keyboard and mouse.">');
mkdirSync('single', { recursive: true });
writeFileSync('single/roman-raider.html', html);
console.log(`single/roman-raider.html is ready: ${Math.round(html.length / 1024)} KB`);
