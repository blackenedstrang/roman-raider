import { expect, test as base, type Page } from '@playwright/test';

/** Every test fails if the page writes an error. */
export const test = base.extend<{ page: Page }>({
  page: async ({ page }, use) => {
    const bad: string[] = [];
    page.on('pageerror', (e) => bad.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') bad.push(m.text()); });
    await use(page);
    expect(bad).toEqual([]);
  },
});
export { expect };
export async function open(page: Page): Promise<void> { await page.goto('/?low'); await expect(page.locator('.logo')).toBeVisible({ timeout: 60_000 }); }
