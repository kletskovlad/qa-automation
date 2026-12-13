import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/lab7',
  testMatch: '**/*.spec.ts',
  outputDir: './test-results-lab7',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: 0,
  workers: 2,
  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report-lab7' }],
    ['list'],
  ],
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
