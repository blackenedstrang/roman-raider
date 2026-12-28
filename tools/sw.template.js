/*
 * Roman Raider service worker. vite.config.ts fills in the version and the file list.
 * "new" is the newest version of the game at the main address. Old versions live in folders such as /v0.1/
 * with their own service worker and their own store (see tools/archive.mjs).
 */
const CACHE = 'roman-raider@new-__VERSION__';
const FILES = __FILES__;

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
      .then((keys) => Promise.all(keys.filter((k) => /^roman-raider(@new)?-/.test(k) && k !== CACHE).map((k) => caches.delete(k))))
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
