import type { Page } from '@playwright/test';
import { expect, open, rest, serverAway, serverBack, start, test, watch } from './fixtures';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const online = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('roman-raider-online-v1')!) as { code: string | null; dirty: boolean; on: boolean });
const mine = (page: Page) => page.evaluate(() => { const s = window.game.save; return { stars: s.stars, gold: s.gold, owned: s.owned, legion: s.army.legion }; });
/** Wins the battle at once and goes to the map. */
async function win(page: Page, id: string): Promise<void> {
  await page.evaluate((m) => { window.game.start(m); (window.game.world() as unknown as { finish(p: string): void }).finish('won'); }, id);
  await page.keyboard.press('Escape');
  await expect(page.locator('.sheet h2')).toHaveText('Victory!');
  await page.locator('.sheet .go').tap();
  await expect(page.locator('.map')).toBeVisible();
}

test('a new player types a name, is in the story at once, and stands in the list after the first victory', async ({ page }) => {
  await open(page, null);
  await expect(page.locator('.hail')).toHaveCount(0);
  await button(page, 'Play').tap();
  const field = page.locator('.namefield'), ok = button(page, 'OK');
  await expect(page.locator('.hint')).toHaveText('Pick a fun name. Do not use your real name.');
  await expect(ok).toBeDisabled();
  // Safari makes the page larger when a field has small letters, and it does not let anybody type into a field without selection.
  expect(await field.evaluate((e: HTMLInputElement) => [parseFloat(getComputedStyle(e).fontSize) >= 16, getComputedStyle(e).userSelect, e.autocomplete, e.spellcheck])).toEqual([true, 'text', 'off', false]);
  // The keyboard of a tablet covers the lower half.
  const low = (await button(page, 'I have a code').boundingBox())!; expect(low.y + low.height).toBeLessThan(250);
  await field.tap();
  await page.keyboard.type('5tupid');
  await expect(page.locator('.hint')).toHaveText('Please pick another name.');
  await page.keyboard.press('Enter');
  await expect(field).toBeVisible();
  await button(page, 'A random name').tap();
  expect(await field.inputValue()).toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+$/);
  await field.fill('');
  // Each of these letters is also a key of the game.
  await page.keyboard.type('Jade  PWas Keks');
  await page.keyboard.press('Enter');
  // A slow device is busy for some seconds while the room of the king loads. The answer of the server must not get lost.
  await page.evaluate(() => { const t = performance.now(); while (performance.now() - t < 7000); });
  await expect(page.locator('.talk')).toContainText('I am the king of Rome');
  await expect.poll(async () => (await online(page)).code).toMatch(/^ROMA(-[A-Z2-9]{4}){3}$/);
  await button(page, 'Skip').tap();
  await win(page, 'bandits');
  await button(page, 'Best Romans').tap();
  await expect(page.locator('.board .me')).toContainText('Jade PWas Keks');
  await expect(page.locator('.board .me')).toContainText('1/10');
  await button(page, 'Kingdom').tap();
  await expect(page.locator('.board')).toContainText('Win the crown first!');
  await button(page, 'Back').tap();
  await button(page, 'Back').tap();
  await expect(page.locator('.hail')).toHaveText('Hail, Jade PWas Keks!');
  await page.locator('.hail').tap();
  await field.fill('Max');
  await ok.tap();
  await expect(page.locator('.hail')).toHaveText('Hail, Max!');
});

test('a second device gets the progress with the code, both share it, and deleted online data stays deleted', async ({ page, browser }) => {
  // The game starts six times here.
  test.setTimeout(360_000);
  await open(page);
  await page.evaluate(() => { const s = window.game.save; Object.assign(s, { gold: 345, owned: ['spatha'], stars: { bandits: 3 }, seen: ['story:start'] }); s.army.legion = 12; });
  await button(page, 'Settings').tap();
  await button(page, 'Hard').tap();
  await expect(page.locator('.online code')).toHaveText(/^ROMA(-[A-Z2-9]{4}){3}$/);
  const signs = (await page.locator('.online code').innerText()).slice(5).replaceAll('-', '');
  await expect.poll(async () => (await online(page)).dirty).toBe(false);

  const origin = new URL(page.url()).origin;
  await rest(page);
  const second = await (await browser.newContext({ baseURL: origin, viewport: page.viewportSize(), hasTouch: true })).newPage(), bad = watch(second);
  await open(second, null);
  await button(second, 'Play').tap();
  await button(second, 'I have a code').tap();
  const key = (s: string) => second.locator('.keys32').getByRole('button', { name: s, exact: true }).tap();
  await expect(second.locator('.codeboxes')).toBeVisible();
  // The page takes a real keyboard, too. A wrong last sign first: the page says it in plain words. The browser writes an error for the answer 401.
  await second.keyboard.type(signs.slice(0, 11).toLowerCase());
  await key(signs[11] === 'A' ? 'B' : 'A');
  await button(second, 'Use it').tap();
  await expect(second.locator('.hint')).toHaveText('No Roman has this code. Look at each letter again.');
  expect(bad.splice(0).every((t) => t.includes('401'))).toBe(true);
  await button(second, 'Delete one').tap();
  await key(signs[11]!);
  await button(second, 'Use it').tap();
  await expect(second.locator('.map')).toBeVisible();
  await expect(second.locator('.place:not([disabled])')).toHaveCount(2);
  expect(await mine(second)).toEqual({ stars: { bandits: 3 }, gold: 345, owned: ['spatha'], legion: 12 });
  await win(second, 'gauls');
  await expect.poll(async () => (await online(second)).dirty).toBe(false);

  // The first device has the victory after its next start.
  await rest(second);
  await start(page);
  await expect.poll(async () => Object.keys((await mine(page)).stars)).toEqual(['bandits', 'gauls']);
  await button(page, 'Settings').tap();
  await button(page, 'Delete my online data').tap();
  await button(page, 'Yes, delete it').tap();
  await expect(page.locator('.online')).toContainText('Your online data is deleted.');
  const first = [(await online(page)).code, Object.keys((await mine(page)).stars)];
  await button(page, 'Save it online').tap();
  await expect(page.locator('.online code')).toHaveText(/^ROMA-/);
  await rest(page);
  // The other device hears about it at its next call and sends nothing any more. The progress stays on both.
  await start(second);
  await button(second, 'Settings').tap();
  await button(second, 'Normal').tap();
  await expect(second.locator('.online')).toContainText('Your progress is only on this device', { timeout: 15_000 });
  bad.splice(0, bad.length, ...bad.filter((t) => !t.includes('401')));
  expect(first).toEqual([null, ['bandits', 'gauls']]);
  expect([(await online(second)).code, Object.keys((await mine(second)).stars)]).toEqual(first);
  await second.context().close();
  expect(bad).toEqual([]);
});

test('the first start works without the internet, and the player is made later', async ({ page, context }) => {
  await open(page, null);
  await page.waitForFunction(async () => (await navigator.serviceWorker.ready).active?.state === 'activated');
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
  await button(page, 'Play').tap();
  await page.locator('.namefield').fill('Bold Storm Lion');
  await button(page, 'OK').tap();
  await expect(page.locator('.talk')).toContainText('I am the king of Rome');
  await button(page, 'Skip').tap();
  await button(page, 'Best Romans').tap();
  await expect(page.locator('.board')).toContainText('You can still play.');
  expect((await online(page)).code).toBe(null);
  await context.setOffline(false);
  await expect.poll(async () => (await online(page)).code).toMatch(/^ROMA-/);
});

test('the game plays the same when the server is away, and keeps the progress for later', async ({ page }) => {
  await serverAway(page);
  await open(page);
  await button(page, 'Play').tap();
  await button(page, 'Skip').tap();
  await win(page, 'bandits');
  await button(page, 'Best Romans').tap();
  await expect(page.locator('.board')).toContainText('You can still play.');
  await button(page, 'Back').tap();
  await expect(page.locator('.place:not([disabled])')).toHaveCount(2);
  await serverBack(page);
  await page.reload();
  await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
  await expect.poll(async () => { const o = await online(page); return [o.code?.slice(0, 5), o.dirty]; }).toEqual(['ROMA-', false]);
});
