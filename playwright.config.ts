import { defineConfig, devices } from '@playwright/test';

// Point at an already running dashboard with E2E_BASE_URL=http://localhost:3100, or let Playwright start `npm run dev`.
const external = process.env.E2E_BASE_URL;
const baseURL = external ?? 'http://localhost:3000';

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  workers: 3,
  reporter: [['list']],
  use: { baseURL, trace: 'retain-on-failure', viewport: { width: 1280, height: 800 } },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } }],
  webServer: external ? undefined : { command: 'npm run dev', url: baseURL, reuseExistingServer: true, timeout: 120_000 },
});
