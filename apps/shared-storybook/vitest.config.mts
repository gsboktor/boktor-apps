import { workspaceRoot } from '@nx/devkit';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import type { BrowserContextOptions } from 'playwright';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

const inChromium = (name: string, contextOptions: BrowserContextOptions) => ({
  browser: 'chromium' as const,
  name,
  provider: playwright({ contextOptions }),
});

const projectRoot = join(workspaceRoot, 'apps/shared-storybook');

export default defineConfig({
  root: projectRoot,
  cacheDir: join(workspaceRoot, 'node_modules/.vite/apps/shared-storybook'),
  plugins: [storybookTest({ configDir: join(projectRoot, '.storybook') })],
  test: {
    name: 'storybook',
    watch: false,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [
        inChromium('light', { colorScheme: 'light' }),
        inChromium('dark', { colorScheme: 'dark' }),
        inChromium('phone', { hasTouch: true, isMobile: true }),
      ],
    },
  },
});
