import { Tree } from '@nx/devkit';

const SHARED_CONFIG = 'reactAppConfig(';
const PORT = /\bport:\s*(\d+)/;

export const DEFAULT_PORT = 4200;

interface ViteApp {
  name: string;
  root: string;
}

const viteConfigPath = (root: string) => `${root}/vite.config.mts`;

const readViteConfig = (tree: Tree, root: string) => tree.read(viteConfigPath(root), 'utf8') ?? '';

export const usesSharedViteConfig = (tree: Tree, root: string): boolean => readViteConfig(tree, root).includes(SHARED_CONFIG);

export const readPort = (tree: Tree, root: string): number => Number(PORT.exec(readViteConfig(tree, root))?.[1] ?? DEFAULT_PORT);

export const writeSharedViteConfig = (tree: Tree, { name, root }: ViteApp, port: number): void =>
  tree.write(
    viteConfigPath(root),
    `import { defineConfig } from 'vite';
import { reactAppConfig } from '../../tools/vite/react-app-config.mjs';

export default defineConfig(reactAppConfig({ name: '${name}', port: ${port} }));
`,
  );
