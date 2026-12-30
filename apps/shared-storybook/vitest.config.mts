import { workspaceRoot } from '@nx/devkit';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import type { BrowserContextOptions } from 'playwright';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

const BROWSERS = ['chromium', 'webkit'] as const;

const SCREENS: Record<string, BrowserContextOptions> = {
  light: { colorScheme: 'light' },
  dark: { colorScheme: 'dark' },
  phone: { hasTouch: true, isMobile: true },
};

const instances = BROWSERS.flatMap((browser) =>
  Object.entries(SCREENS).map(([screen, contextOptions]) => ({
    browser,
    name: `${browser}-${screen}`,
    provider: playwright({ contextOptions }),
  })),
);

const projectRoot = join(workspaceRoot, 'apps/shared-storybook');

export default defineConfig({
  root: projectRoot,
  cacheDir: join(workspaceRoot, 'node_modules/.vite/apps/shared-storybook'),
  optimizeDeps: { force: true },
  plugins: [storybookTest({ configDir: join(projectRoot, '.storybook') })],
  test: {
    name: 'storybook',
    watch: false,
    maxWorkers: '30%',
    testTimeout: 60_000,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances,
    },
  },
});
