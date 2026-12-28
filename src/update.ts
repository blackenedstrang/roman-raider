/**
 * Keeps the game on the device up to date. The service worker stores the whole game, so without this
 * a new version shows only at the second start. The game looks for a new version at each start,
 * each time it comes back to the front, and every 20 minutes. Then it loads itself again,
 * but never in the middle of a level or a story.
 */
export function keepFresh(url: string, busy: () => boolean): { check(): void } {
  const sw = navigator.serviceWorker;
  let known = !!sw.controller;
  let ready = false;
  const check = () => { if (ready && !busy()) { ready = false; location.reload(); } };
  sw.addEventListener('controllerchange', () => {
    // At the very first visit the page is already the newest version.
    if (!known) { known = true; return; }
    ready = true;
    check();
  });
  sw.register(url, { updateViaCache: 'none' }).then((reg) => {
    const look = () => { if (!document.hidden) void reg.update().catch(() => undefined); };
    document.addEventListener('visibilitychange', look);
    setInterval(look, 20 * 60_000);
  }).catch(() => undefined);
  return { check };
}
