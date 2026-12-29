import { workspaceRoot } from '@nx/devkit';
import { nxE2EPreset } from '@nx/playwright/preset';
import { defineConfig, devices } from '@playwright/test';
import { z } from 'zod';

const port = z.coerce.number().int().positive().default(4450).parse(process.env['BOKTOR_PORTFOLIO_E2E_PORT']);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  ...nxE2EPreset(__filename, { testDir: './src', openHtmlReport: 'never' }),
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  webServer: {
    // vite preview can serve any static folder, and it answers client-side routes with index.html.
    command: `bunx nx build boktor-portfolio && bunx vite preview --outDir dist/packages/boktor-portfolio --port ${port} --strictPort`,
    url: baseURL,
    // If something else already uses the port, the run must stop. It must not test a different app or an old build.
    reuseExistingServer: false,
    timeout: 180_000,
    cwd: workspaceRoot,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
