import { createHash } from 'node:crypto';
import { cpSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, runnerImport, type Plugin } from 'vite';

const { version } = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
const old = JSON.parse(readFileSync('versions/list.json', 'utf8')) as { version: string; date: string; title: string }[];
const short = version.split('.').slice(0, 2).join('.');

/**
 * Writes dist/sw.js, which stores every file of the game at the first visit, so the game also starts without the internet.
 * Then it puts each old version into its own folder, for example dist/v0.1/.
 */
function offline(): Plugin {
  let out = 'dist';
  return {
    name: 'offline',
    apply: 'build',
    configResolved(c) { out = c.build.outDir; },
    closeBundle() {
      const files: string[] = [];
      const walk = (dir: string) => {
        for (const f of readdirSync(dir)) {
          const p = join(dir, f);
          if (statSync(p).isDirectory()) walk(p); else files.push(relative(out, p).replaceAll('\\', '/'));
        }
      };
      walk(out);
      const list = files.filter((f) => f !== 'sw.js' && f !== '_headers').sort();
      const hash = createHash('sha256');
      for (const f of list) hash.update(f).update(readFileSync(join(out, f)));
      const urls = ['./', ...list.filter((f) => f !== 'index.html').map((f) => `./${f}`)];
      const code = readFileSync('tools/sw.template.js', 'utf8').replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(urls));
      writeFileSync(join(out, 'sw.js'), code);
      // The old versions come last, so they are not a part of the offline store of the newest one.
      for (const v of old) cpSync(`versions/v${v.version}`, join(out, `v${v.version}`), { recursive: true });
    },
  };
}

/** Three.js names its objects with Math.random(). The build gives it the secure random numbers of the browser. */
function secureNames(): Plugin {
  let done = false;
  return {
    name: 'secure-names',
    apply: 'build',
    transform(code, id) {
      if (!id.includes('/three/') || !code.includes('function generateUUID()')) return;
      let n = 0;
      const next = code.replace(/const (d[0-3]) = Math\.random\(\) \* 0xffffffff \| 0;/g, (_, d: string) => { n++; return `const ${d} = crypto.getRandomValues( new Int32Array( 1 ) )[ 0 ];`; });
      if (n !== 4) this.error('Three.js makes its names in a new way. Look at generateUUID.');
      done = true;
      return { code: next, map: null };
    },
    buildEnd(e) { if (!e && !done) this.error('Three.js has no generateUUID now. Remove this plugin.'); },
  };
}

/** `npm run dev` and `npm run preview` answer /api/ like the Worker on Cloudflare, with a database in the memory. The build does not load it. */
const localApi = async () => { const { module } = await runnerImport<typeof import('./tools/local-api')>('./tools/local-api.ts'); return module.localApi(); };
const online: Plugin = {
  name: 'online',
  async configureServer(server) { server.middlewares.use(await localApi()); },
  async configurePreviewServer(server) { server.middlewares.use(await localApi()); },
};

export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 2500, assetsInlineLimit: 0 },
  define: { __VERSION__: JSON.stringify(short), __OLD_VERSIONS__: JSON.stringify(old) },
  plugins: [secureNames(), offline(), online, { name: 'version', transformIndexHtml: (html) => html.replace('%VERSION%', `v${short}`) }],
});
