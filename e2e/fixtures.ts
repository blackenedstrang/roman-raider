import { expect, test as base, type Page } from '@playwright/test';

/** Pages whose server is away on purpose. The browser itself writes an error for each call that fails there. */
const away = new WeakSet<Page>();
export async function serverAway(page: Page): Promise<void> { away.add(page); await page.route('**/api/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"no_database"}' })); }
export async function serverBack(page: Page): Promise<void> { await page.unroute('**/api/**'); }

/** Every test fails if the page writes an error. */
export function watch(page: Page): string[] {
  const bad: string[] = [];
  page.on('pageerror', (e) => bad.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !(away.has(page) && m.location().url.includes('/api/'))) bad.push(m.text()); });
  return bad;
}
export const test = base.extend<{ page: Page }>({ page: async ({ page }, use) => { const bad = watch(page); await use(page); expect(bad).toEqual([]); } });
export { expect };

/** Two pages that draw at the same time are too slow for the tests, so one of them can rest. Its storage stays. */
export const rest = (page: Page) => page.goto('about:blank');
/** Opens the title page. The player has a name already, or comes for the first time if `name` is null. */
export async function open(page: Page, name: string | null = 'Brave Iron Eagle'): Promise<void> {
  if (name) await page.addInitScript((n) => { if (location.protocol === 'http:') localStorage.getItem('roman-raider-online-v1') ?? localStorage.setItem('roman-raider-online-v1', JSON.stringify({ name: n })); }, name);
  await start(page);
}
export async function start(page: Page): Promise<void> {
  await page.goto('/?low');
  await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 });
}
