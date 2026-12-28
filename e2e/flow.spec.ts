import { expect, open, test } from './fixtures';

test('a finger starts the first battle, moves the hero, and swings the sword', async ({ page }) => {
  await open(page);
  await page.tap('.title .go');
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
  await page.reload();
  await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
  expect(await page.evaluate(() => [window.game.save.gold, window.game.save.stars.bandits])).toEqual([gold, expect.any(Number)]);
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
  await page.mouse.down();
  await expect.poll(async () => (await hero()).act, { intervals: [20] }).toBe('windup');
  await page.mouse.up();
  await expect.poll(async () => (await hero()).act).toBe('idle');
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
