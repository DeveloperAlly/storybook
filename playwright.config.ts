import { defineConfig, devices } from '@playwright/test';

const port = 4173;
// Served from a sub-path to prove relative assets and hash routing work there.
const baseURL = `http://localhost:${port}/preview/sub/path/`;

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL,
    ...devices['Desktop Chrome'],
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  },
  webServer: {
    command: `node e2e/serve.mjs ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
