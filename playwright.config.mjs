import { defineConfig } from '@playwright/test';

const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
const port = Number(process.env.TEST_PORT || '4321');
const origin = 'http://localhost:' + port;

export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 60000,
  use: {
    baseURL: origin + base + '/',
    launchOptions: { executablePath: process.env.BROWSER_EXECUTABLE || undefined },
  },
  webServer: {
    command: 'node ./node_modules/astro/astro.js preview --host localhost --port ' + port,
    url: origin + base + '/',
    reuseExistingServer: process.env.TEST_REUSE_SERVER === "1",
    timeout: 30000,
  },
});