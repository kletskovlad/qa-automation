import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;
const useBlob = !!process.env.PW_BLOB_REPORT;

export default defineConfig({
  testDir: './tests/lab9',
  testMatch: '**/*.spec.ts',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : 4,
  outputDir: 'test-results-lab9',
  reporter: useBlob
    ? [['blob'], ['allure-playwright']]
    : [
        ['list'],
        ['html', { outputFolder: 'playwright-report-lab9', open: 'never' }],
        ['allure-playwright', { resultsDir: 'allure-results' }],
        ['json', { outputFile: 'test-results-lab9/results.json' }],
      ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/standard.json',
      },
      dependencies: ['setup'],
    },
  ],
});
