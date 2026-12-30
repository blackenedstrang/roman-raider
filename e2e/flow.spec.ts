import { expect, open, test } from './fixtures';

test('a finger starts the first battle, moves the hero, and swings the sword', async ({ page }) => {
  await open(page);
  await page.tap('.title .go');
  // The king speaks first.
  await expect(page.locator('.talk')).toContainText('I am the king of Rome');
  for (let i = 0; i < 5; i++) await page.tap('.talk');
  // On the map only the first place is open.
  await expect(page.locator('.place:not([disabled])')).toHaveCount(1);
  await page.locator('.place:not([disabled]) i').tap();
  await expect(page.locator('.sheet h2')).toHaveText('The Bandit Fort');
  await page.tap('.sheet .go');
  await expect(page.locator('.hud.on')).toBeVisible();
  const z = await page.evaluate(() => window.game.world().hero.z);
  // Real touches: the left thumb pushes the stick forward, then the right thumb holds the sword button.
  const cdp = await page.context().newCDPSession(page);
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: { x: number; y: number; id: number }[]) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  await touch('touchStart', [{ x: 120, y: 380, id: 1 }]);
  await touch('touchMove', [{ x: 120, y: 300, id: 1 }]);
  await expect.poll(() => page.evaluate(() => window.game.world().hero.z)).toBeGreaterThan(z + 2);
  const b = (await page.locator('.btn.attack').boundingBox())!;
  await touch('touchStart', [{ x: 120, y: 300, id: 1 }, { x: b.x + b.width / 2, y: b.y + b.height / 2, id: 2 }]);
  await expect.poll(() => page.evaluate(() => window.game.world().hero.act), { intervals: [20] }).toBe('windup');
  await touch('touchEnd', []);
});

test('the pause page stops the battle and goes on', async ({ page }) => {
  await open(page);
  await page.evaluate(() => window.game.start('bandits'));
  await page.keyboard.press('Escape');
  await expect(page.locator('.sheet h2')).toHaveText('Pause');
  const t = await page.evaluate(() => window.game.world().t);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.game.world().t)).toBe(t);
  await page.getByRole('button', { name: 'Go on' }).tap();
  await expect.poll(() => page.evaluate(() => window.game.world().t)).toBeGreaterThan(t);
});

test('a victory gives stars and gold, and the browser keeps them', async ({ page }) => {
  await open(page);
  await page.evaluate(() => window.game.start('bandits'));
  await page.evaluate(() => window.game.win());
  await expect(page.locator('.sheet h2')).toHaveText('Victory!', { timeout: 60_000 });
  const gold = await page.evaluate(() => window.game.save.gold);
  expect(gold).toBeGreaterThan(100);
  await page.locator('.sheet .go').tap();
  // This test began in the battle, so the first scene of the story still waits.
  await page.tap('.skip');
  await expect(page.locator('.place:not([disabled])')).toHaveCount(2);
  await page.reload();
  await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
  expect(await page.evaluate(() => [window.game.save.gold, window.game.save.stars.bandits])).toEqual([gold, expect.any(Number)]);
});

test('the armory sells a sword and trains the army', async ({ page }) => {
  await open(page);
  await page.evaluate(() => { window.game.save.gold = 400; });
  await page.tap('.title .go');
  await page.tap('.skip');
  await page.getByRole('button', { name: 'Armory' }).tap();
  await expect(page.locator('.ware')).toHaveCount(11);
  await page.locator('.ware[aria-label="Fire sword"]').tap();
  await expect(page.locator('.about')).toContainText('The Riders of Persia');
  await page.locator('.ware[aria-label="Long sword"]').tap();
  await page.getByRole('button', { name: 'Buy for 250' }).tap();
  await expect(page.locator('.ware[aria-label="Long sword"] .worn')).toBeVisible();
  await page.getByRole('tab', { name: 'Army' }).tap();
  await page.getByRole('button', { name: 'Legionaries for 120 gold' }).tap();
  await expect(page.locator('.troop h3').first()).toHaveText('Legionaries: 10');
  expect(await page.evaluate(() => { const s = window.game.save; window.game.start('bandits'); const w = window.game.world(); return [s.gold, s.owned, w.stats.dmg, w.army.legion]; })).toEqual([30, ['spatha'], 19, 10]);
});

test('every mission of the campaign starts and draws its first pictures', async ({ page }) => {
  await open(page);
  for (const id of ['gauls', 'night', 'carthage', 'egypt', 'siege', 'sparta', 'vikings', 'persia', 'dark']) {
    await page.evaluate((m) => window.game.start(m), id);
    await expect.poll(() => page.evaluate(() => window.game.world().t)).toBeGreaterThan(0.2);
  }
});

test('the old king gives the crown, and the kingdom stands until the eagle falls', async ({ page }) => {
  await open(page);
  await page.evaluate(() => { for (const m of ['bandits', 'gauls', 'night', 'carthage', 'egypt', 'siege', 'sparta', 'vikings', 'persia', 'dark']) window.game.save.stars[m] = 1; });
  await page.tap('.title .go');
  await expect(page.locator('.talk')).toContainText('Malachar has fallen');
  for (let i = 0; i < 3; i++) await page.tap('.talk');
  await expect(page.locator('.talk')).toContainText('Take my crown');
  for (let i = 0; i < 3; i++) await page.tap('.talk');
  await expect(page.locator('.rank')).toHaveText('King of Rome');
  expect(await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('roman-raider')!); return [s.king, s.worn.helmet, s.owned]; })).toEqual([true, 'crown', ['crown']]);
  await page.getByRole('button', { name: 'Defend your kingdom' }).tap();
  await page.locator('.sheet .go').tap();
  // The test beats the first wave at once, takes a gift, and lets the eagle fall.
  await page.evaluate(() => { const w = window.game.world(); w.waveT = 0; });
  await expect.poll(() => page.evaluate(() => window.game.world().waveOn)).toBe(true);
  await page.evaluate(() => { for (const u of window.game.world().units) if (u.side === 1) u.gone = true; });
  await expect(page.locator('.card')).toHaveCount(3);
  // The browser keeps the gold and the record after each wave, so nobody loses them when the page closes.
  const early = await page.evaluate(() => { const g = window.game, s = JSON.parse(localStorage.getItem('roman-raider')!); return { best: s.best.normal, gold: s.gold, rest: s.gold - g.world().gold }; });
  expect(early.best).toBe(1); expect(early.gold).toBeGreaterThan(0);
  await page.locator('.card').first().tap();
  await expect.poll(() => page.evaluate(() => window.game.state())).toBe('play');
  await page.evaluate(() => { const w = window.game.world(), k = w.king!; w.hurt(k, 1e6, 0, 0, { heavy: false, knock: 0, by: null }); });
  await expect(page.locator('.sheet h2')).toHaveText('The eagle has fallen');
  await expect(page.locator('.waves b')).toHaveText('1');
  expect(await page.evaluate(() => window.game.save.best.normal)).toBe(1);
  expect(await page.evaluate(() => window.game.save.gold - window.game.world().gold)).toBe(early.rest);
  // A new start from the pause page keeps the gold and the record, also when the player changes the difficulty in between.
  await page.getByRole('button', { name: 'Defend again' }).tap();
  const gold = await page.evaluate(() => { const g = window.game; g.save.hard = true; g.world().wave = 5; g.world().waveT = 99; g.world().gold = 500; return g.save.gold; });
  await page.locator('.pause').tap();
  await page.getByRole('button', { name: 'Start again' }).tap();
  expect(await page.evaluate(() => [window.game.save.gold, window.game.save.best, window.game.world().wave])).toEqual([gold + 500 + 310, { normal: 6, hard: 0 }, -1]);
});

test('the list of versions opens, and each old version starts', async ({ page, request }) => {
  await open(page);
  await page.tap('.ver');
  const links = page.locator('.versions a:not([aria-current])');
  for (const href of await links.evaluateAll((a) => a.map((q) => (q as HTMLAnchorElement).href))) {
    expect(await (await request.get(href)).text()).toContain('Roman Raider');
    await page.goto(`${href}?low`);
    await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
  }
});

test('the game starts without the internet after the first visit', async ({ page, context }) => {
  await open(page);
  await page.waitForFunction(async () => { const r = await navigator.serviceWorker.ready; return r.active?.state === 'activated'; });
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
  await context.setOffline(false);
});

test('a mouse swings, blocks, and lets go', async ({ page }) => {
  await open(page);
  await page.evaluate(() => window.game.start('bandits'));
  const hero = () => page.evaluate(() => ({ act: window.game.world().hero.act, blocking: window.game.world().hero.blocking }));
  await page.mouse.move(400, 200);
  const yaw = await page.evaluate(() => window.game.yaw());
  await page.mouse.down();
  await expect.poll(async () => (await hero()).act, { intervals: [20] }).toBe('windup');
  await page.mouse.up();
  await expect.poll(async () => (await hero()).act).toBe('idle');
  // The first click locks the mouse. The browser reports a jump then, and the camera must not follow it.
  expect(await page.evaluate(() => !!document.pointerLockElement)).toBe(true);
  expect(Math.abs(await page.evaluate(() => window.game.yaw()) - yaw)).toBeLessThan(0.3);
  const t = await page.evaluate(() => window.game.world().t);
  await expect.poll(() => page.evaluate(() => window.game.world().t)).toBeGreaterThan(t + 1);
  expect((await hero()).act).toBe('idle');
  await page.mouse.down({ button: 'right' });
  await expect.poll(async () => (await hero()).blocking).toBe(true);
  await page.mouse.up({ button: 'right' });
  await expect.poll(async () => (await hero()).blocking).toBe(false);
});

test('a device that turns upright stops the battle', async ({ page }) => {
  await open(page);
  await page.evaluate(() => window.game.start('bandits'));
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(page.locator('.sheet h2')).toHaveText('Pause');
});

test('nobody loses a victory with the pause button', async ({ page }) => {
  await open(page);
  await page.evaluate(() => window.game.start('bandits'));
  await page.evaluate(() => { const w = window.game.world() as unknown as { finish(p: string): void }; w.finish('won'); });
  await page.keyboard.press('Escape');
  await expect(page.locator('.sheet h2')).toHaveText('Victory!');
  expect(await page.evaluate(() => window.game.save.gold)).toBeGreaterThan(100);
});
