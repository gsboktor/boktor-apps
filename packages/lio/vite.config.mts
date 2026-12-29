/// <reference types='vitest/config' />
import { nxCopyAssetsPlugin } from '@nx/vite/plugins/nx-copy-assets.plugin';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/packages/lio',
  server: {
    port: 4202,
    host: 'localhost',
  },
  preview: {
    port: 4300,
    host: 'localhost',
  },
  plugins: [react(), nxViteTsPaths(), tailwindcss({ optimize: { minify: true } }), nxCopyAssetsPlugin(['*.md', '*.png'])],
  build: {
    outDir: '../../dist/packages/lio',
    emptyOutDir: true,
    sourcemap: true,
    reportCompressedSize: true,
    assetsDir: './assets',
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  test: {
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../coverage/packages/lio',
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
    },
  },
});
