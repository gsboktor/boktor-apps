import { workspaceRoot } from '@nx/devkit';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

const inMode = (colorScheme: 'light' | 'dark') => ({
  browser: 'chromium' as const,
  name: colorScheme,
  provider: playwright({ contextOptions: { colorScheme } }),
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
      instances: [inMode('light'), inMode('dark')],
    },
  },
});
