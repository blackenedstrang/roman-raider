import { defineConfig } from '@playwright/test';

/** The page runs with a software renderer in the tests, so the picture is small and the tests move the time themselves. */
const port = Number(process.env.PORT ?? 4173);
export default defineConfig({
  testDir: 'e2e', outputDir: 'test-results', timeout: 180_000, expect: { timeout: 40_000 }, workers: 1, retries: process.env.CI ? 1 : 0, reporter: [['list']],
  use: { baseURL: `http://localhost:${port}`, trace: 'off', viewport: { width: 800, height: 500 }, hasTouch: true, launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } },
  webServer: { command: `npx vite preview --port ${port} --strictPort`, url: `http://localhost:${port}`, reuseExistingServer: true, timeout: 60_000 },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
