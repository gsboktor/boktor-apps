import { formatFiles, generateFiles, readProjectConfiguration, Tree, updateProjectConfiguration } from '@nx/devkit';
import { applicationGenerator as nxApplicationGenerator } from '@nx/react';
import { join } from 'node:path';
import { addToReactRules } from './react-lint-rules';

const DEFAULT_PORT = 4200;
const PROTECTED_FILES = ['package.json', 'nx.json'];

interface ApplicationOptions {
  name: string;
  purpose: string;
  port?: number;
}

type StarterContent = Required<ApplicationOptions> & { product: string };

const findProduct = (tree: Tree, name: string): string => {
  const products = tree.children('libs');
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

const generateNxApp = (tree: Tree, name: string, product: string, root: string) =>
  nxApplicationGenerator(tree, {
    directory: root,
    name,
    tags: `scope:${product},type:app,runtime:web`,
    bundler: 'vite',
    style: 'none',
    linter: 'none',
    unitTestRunner: 'none',
    e2eTestRunner: 'none',
    minimal: true,
    useProjectJson: true,
    skipFormat: true,
  });

/** Replaces the starter files of Nx, because they break our lint rules and TypeScript 7 rejects their configuration. */
const replaceStarterFiles = (tree: Tree, root: string, content: StarterContent): void => {
  tree.delete(`${root}/src`);
  generateFiles(tree, join(__dirname, 'files'), root, content);
};

const addLighthouseTarget = (tree: Tree, name: string): void => {
  const project = readProjectConfiguration(tree, name);
  updateProjectConfiguration(tree, name, { ...project, targets: { ...project.targets, lighthouse: {} } });
};

export default async function applicationGenerator(
  tree: Tree,
  { name, purpose, port = DEFAULT_PORT }: ApplicationOptions,
): Promise<void> {
  const root = `apps/${name}`;
  const product = findProduct(tree, name);

  await withProtectedFiles(tree, () => generateNxApp(tree, name, product, root));
  replaceStarterFiles(tree, root, { name, product, purpose, port });
  addLighthouseTarget(tree, name);
  addToReactRules(tree, root);
  await formatFiles(tree);
}
