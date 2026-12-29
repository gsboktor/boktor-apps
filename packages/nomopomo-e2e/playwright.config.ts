import { workspaceRoot } from '@nx/devkit';
import { nxE2EPreset } from '@nx/playwright/preset';
import { defineConfig, devices } from '@playwright/test';
import { z } from 'zod';

const port = z.coerce.number().int().positive().default(4451).parse(process.env['NOMOPOMO_E2E_PORT']);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  ...nxE2EPreset(__filename, { testDir: './src', openHtmlReport: 'never' }),
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  webServer: {
    command: `bunx nx build nomopomo && bunx vite preview --outDir dist/packages/nomopomo --port ${port} --strictPort`,
    url: baseURL,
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
