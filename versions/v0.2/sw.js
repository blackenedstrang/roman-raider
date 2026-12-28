/*
 * Roman Raider service worker. vite.config.ts fills in the version and the file list.
 * "new" is the newest version of the game at the main address. Old versions live in folders such as /v0.1/
 * with their own service worker and their own store (see tools/archive.mjs).
 */
const CACHE = 'roman-raider@0.2-7a259df558d0';
const FILES = ["./","./assets/cinzel-latin-700-normal-T8u2Zdor.woff2","./assets/cinzel-latin-900-normal-BZv-1tDH.woff2","./assets/index-Cx_AbntB.js","./assets/index-DeTP0yP0.css","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(FILES.map((f) => fetch(f, { cache: 'no-cache' }).then((r) => {
        // Cloudflare answers a missing file with the start page. Such an answer must not get into the store.
        if (!r.ok || (f !== './' && (r.headers.get('content-type') ?? '').includes('text/html'))) throw new Error(`${f}: ${r.status}`);
        return cache.put(f, r);
      }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('roman-raider@0.2-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // The folder of another version is not part of this one.
  if (/^v\d+\.\d+(\/|$)/.test(request.url.slice(self.registration.scope.length))) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = request.mode === 'navigate' ? await cache.match('./', { ignoreVary: true }) : await cache.match(request, { ignoreSearch: true, ignoreVary: true });
    return hit ?? fetch(request);
  })());
});
