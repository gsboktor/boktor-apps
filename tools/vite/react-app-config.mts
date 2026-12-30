import { workspaceRoot } from '@nx/devkit';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import type { PluginOption, UserConfigFnObject } from 'vite';
import { preloadFont } from './preload-font.mjs';
import { svgComponents } from './svg-components.mjs';

const PUBLIC_VARIABLE_PREFIX = 'NX_PUBLIC_';

interface ReactAppOptions {
  name: string;
  port: number;
  plugins?: PluginOption[];
}

const readPublicVariables = () =>
  Object.fromEntries(Object.entries(process.env).filter(([name]) => name.startsWith(PUBLIC_VARIABLE_PREFIX)));

/**
 * The Vite configuration that all React apps share. Nx loads the `.env` files into `process.env`, and `define` puts only the
 * `NX_PUBLIC_` variables in the browser code. `assetsInlineLimit` is 0 because styles use SVG addresses in `url()` without quotes, and
 * an inline SVG address contains quotes.
 */
export const reactAppConfig =
  ({ name, port, plugins = [] }: ReactAppOptions): UserConfigFnObject =>
  ({ mode }) => ({
    root: resolve(workspaceRoot, 'apps', name),
    cacheDir: resolve(workspaceRoot, 'node_modules/.vite/apps', name),
    define: { 'process.env': readPublicVariables() },
    server: { port, host: 'localhost' },
    plugins: [react(), nxViteTsPaths(), svgComponents(), tailwindcss(), preloadFont(), ...plugins],
    build: {
      outDir: resolve(workspaceRoot, 'dist/apps', name),
      emptyOutDir: true,
      assetsInlineLimit: 0,
      sourcemap: mode !== 'production',
    },
  });
