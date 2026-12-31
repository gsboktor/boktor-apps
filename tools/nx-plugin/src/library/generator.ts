import { addProjectConfiguration, formatFiles, generateFiles, names, Tree, updateJson } from '@nx/devkit';
import { join } from 'node:path';
import { FOLDERS, isFolder, selectRuntime } from './folders';
import type { Folder, Runtime } from './folders';

interface LibraryOptions {
  name: string;
  product: string;
  folder: string;
  purpose: string;
  runtime?: Runtime;
}

interface Library {
  name: string;
  projectName: string;
  root: string;
  alias: string;
  tags: string[];
  runtime: Runtime;
  starter: string;
}

interface BaseTsConfig {
  compilerOptions: { paths?: Record<string, string[]> };
}

const checkProduct = (tree: Tree, product: string): void => {
  const products = tree.children('libs');
  if (products.includes(product)) return;

  throw new Error(`The product "${product}" does not exist. Use one of: ${products.join(', ')}. A new product needs approval first.`);
};

const parseFolder = (product: string, folder: string): Folder => {
  if (folder === 'ui-new' || (product === 'shared' && folder === 'ui')) {
    throw new Error(
      'The shared UI is the design system. Create an element of it with ' +
        '`bunx nx g ./tools/nx-plugin:element <name> --layer=primitive|component`.',
    );
  }
  if (!isFolder(folder)) throw new Error(`The folder "${folder}" is not valid. Use one of: ${Object.keys(FOLDERS).join(', ')}.`);

  return folder;
};

const describeLibrary = ({ name, product, folder: requestedFolder, runtime: requestedRuntime }: LibraryOptions): Library => {
  const folder = parseFolder(product, requestedFolder);
  const { type } = FOLDERS[folder];
  const { runtime, starter } = selectRuntime(folder, requestedRuntime);
  const path = `${product}/${folder}/${name}`;

  return {
    name,
    projectName: `${product}-${type}-${name}`,
    root: `libs/${path}`,
    alias: `@boktor-apps/${path}`,
    tags: [`scope:${product}`, `type:${type}`, `runtime:${runtime}`],
    runtime,
    starter,
  };
};

const writeCode = (tree: Tree, { name, projectName, root, runtime, starter }: Library): void => {
  const hasTests = starter !== 'types';
  const { className } = names(name);
  const templates = ['project', join('starters', starter), ...(hasTests ? ['tests'] : [])];

  templates.forEach((template) =>
    generateFiles(tree, join(__dirname, 'files', template), root, { name, projectName, root, runtime, className, hasTests }),
  );
};

const addAlias = (tree: Tree, { alias, root }: Library): void => {
  updateJson<BaseTsConfig>(tree, 'tsconfig.base.json', (config) => ({
    ...config,
    compilerOptions: {
      ...config.compilerOptions,
      paths: { ...config.compilerOptions.paths, [alias]: [`./${root}/src/index.ts`] },
    },
  }));
};

/**
 * Formats the code before it writes the document and the alias. Prettier would wrap a long purpose, but the module index reads only
 * one line. It would also change every alias in `tsconfig.base.json`.
 */
export default async function libraryGenerator(tree: Tree, options: LibraryOptions): Promise<void> {
  checkProduct(tree, options.product);
  const library = describeLibrary(options);
  const { root, projectName, tags } = library;
  if (tree.exists(root)) throw new Error(`The library "${options.name}" exists already in ${root}.`);

  addProjectConfiguration(tree, projectName, { root, sourceRoot: `${root}/src`, projectType: 'library', tags, targets: {} });
  writeCode(tree, library);
  await formatFiles(tree);
  tree.write(`${root}/CLAUDE.md`, `# ${root.replace('libs/', '')}\n\n${options.purpose}\n`);
  addAlias(tree, library);
}
