import { formatFiles, generateFiles, Tree } from '@nx/devkit';
import { applicationGenerator as nxApplicationGenerator } from '@nx/react';
import { join } from 'node:path';
import { addToReactRules, readProducts } from '../../lib/lint-config';
import { DEFAULT_PORT, writeSharedViteConfig } from '../../lib/vite-config';

const PROTECTED_FILES = ['package.json', 'nx.json'];

interface ApplicationOptions {
  name: string;
  purpose: string;
  port?: number;
}

const findProduct = (tree: Tree, name: string): string => {
  const products = readProducts(tree);
  const product = products.find((candidate) => name === candidate || name.startsWith(`${candidate}-`));
  if (!product) throw new Error(`The name "${name}" must start with the name of a product: ${products.join(', ')}.`);

  return product;
};

/** Runs a generator and then restores the files that it must not change. Nx upgrades packages and turns on the build cache. */
const withProtectedFiles = async (tree: Tree, generate: () => Promise<unknown>): Promise<void> => {
  const originals = PROTECTED_FILES.map((path) => ({ path, content: tree.read(path) }));
  await generate();
  originals.forEach(({ path, content }) => content && tree.write(path, content));
};

/** Replaces the starter files of Nx, because they break our lint rules and TypeScript 7 rejects their configuration. */
const replaceStarterFiles = (tree: Tree, root: string, content: Pick<ApplicationOptions, 'name' | 'purpose'>): void => {
  tree.delete(`${root}/src`);
  generateFiles(tree, join(__dirname, 'files'), root, content);
};

export default async function applicationGenerator(
  tree: Tree,
  { name, purpose, port = DEFAULT_PORT }: ApplicationOptions,
): Promise<void> {
  const root = `apps/${name}`;
  const product = findProduct(tree, name);

  await withProtectedFiles(tree, () =>
    nxApplicationGenerator(tree, {
      directory: root,
      name,
      tags: `scope:${product},type:app,runtime:web`,
      bundler: 'vite',
      style: 'styled-components',
      linter: 'none',
      unitTestRunner: 'none',
      e2eTestRunner: 'none',
      minimal: true,
      useProjectJson: true,
      skipFormat: true,
    }),
  );

  replaceStarterFiles(tree, root, { name, purpose });
  writeSharedViteConfig(tree, { name, root }, port);
  addToReactRules(tree, root);
  await formatFiles(tree);
}
