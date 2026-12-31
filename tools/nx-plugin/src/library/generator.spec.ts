import { readJson, readProjectConfiguration, Tree, updateJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import libraryGenerator from './generator';

const purpose = 'Formats the dates that the shop shows.';
const existingAlias = { '@boktor-apps/shop/ui/order-card': ['./libs/shop/ui/order-card/src/index.ts'] };

const createWorkspace = (): Tree => {
  const tree = createTreeWithEmptyWorkspace();
  tree.write('.prettierrc', '{ "singleQuote": true, "proseWrap": "always" }');
  tree.write('libs/shop/CLAUDE.md', '# shop\n');
  tree.write('libs/shared/CLAUDE.md', '# shared\n');
  updateJson(tree, 'tsconfig.base.json', (config) => ({ ...config, compilerOptions: { paths: existingAlias } }));
  return tree;
};

const changedPaths = (tree: Tree): string[] =>
  tree
    .listChanges()
    .map(({ path }) => path)
    .sort();

describe('library generator', () => {
  it('creates the files of a library, without a README', async () => {
    const tree = createWorkspace();
    const before = changedPaths(tree);
    await libraryGenerator(tree, { name: 'date-format', product: 'shop', folder: 'utils', purpose });

    const root = 'libs/shop/utils/date-format';
    expect(changedPaths(tree).filter((path) => !before.includes(path))).toEqual([
      `${root}/CLAUDE.md`,
      `${root}/jest.config.ts`,
      `${root}/project.json`,
      `${root}/src/index.ts`,
      `${root}/src/lib/date-format.spec.ts`,
      `${root}/src/lib/date-format.ts`,
      `${root}/tsconfig.json`,
      `${root}/tsconfig.lib.json`,
      `${root}/tsconfig.spec.json`,
    ]);
  });

  it('adds its alias after the aliases that exist', async () => {
    const tree = createWorkspace();
    await libraryGenerator(tree, { name: 'date-format', product: 'shop', folder: 'utils', purpose });

    expect(readJson(tree, 'tsconfig.base.json').compilerOptions.paths).toEqual({
      ...existingAlias,
      '@boktor-apps/shop/utils/date-format': ['./libs/shop/utils/date-format/src/index.ts'],
    });
  });

  it.each(['package.json', 'nx.json'])('does not change %s', async (path) => {
    const tree = createWorkspace();
    const original = readJson(tree, path);
    await libraryGenerator(tree, { name: 'order-list', product: 'shop', folder: 'features', purpose });

    expect(readJson(tree, path)).toEqual(original);
  });

  it('keeps a long purpose on one line, because the module index reads only one line', async () => {
    const tree = createWorkspace();
    const longPurpose = `${'A long purpose '.repeat(20)}ends here.`;
    await libraryGenerator(tree, { name: 'date-format', product: 'shop', folder: 'utils', purpose: longPurpose });

    expect(tree.read('libs/shop/utils/date-format/CLAUDE.md', 'utf8')).toBe(`# shop/utils/date-format\n\n${longPurpose}\n`);
  });

  it.each([
    { folder: 'features', type: 'feature', runtime: 'web', source: 'OrderList.tsx' },
    { folder: 'ui', type: 'ui', runtime: 'web', source: 'OrderList.tsx' },
    { folder: 'data-access', type: 'data-access', runtime: 'web', source: 'order-list.ts' },
    { folder: 'utils', type: 'util', runtime: 'agnostic', source: 'order-list.ts' },
    { folder: 'types', type: 'types', runtime: 'agnostic', source: 'order-list.ts' },
    { folder: 'infra', type: 'infra', runtime: 'node', source: 'order-list.ts' },
  ])('gives a library in $folder its name, tags and starter code', async ({ folder, type, runtime, source }) => {
    const tree = createWorkspace();
    await libraryGenerator(tree, { name: 'order-list', product: 'shop', folder, purpose });

    const { tags } = readProjectConfiguration(tree, `shop-${type}-order-list`);
    expect(tags).toEqual(['scope:shop', `type:${type}`, `runtime:${runtime}`]);
    expect(tree.exists(`libs/shop/${folder}/order-list/src/lib/${source}`)).toBe(true);
  });

  it('gives a types library no tests, because it has no code that runs', async () => {
    const tree = createWorkspace();
    await libraryGenerator(tree, { name: 'order', product: 'shop', folder: 'types', purpose });

    expect(tree.children('libs/shop/types/order')).not.toContain('jest.config.ts');
    expect(tree.children('libs/shop/types/order')).not.toContain('tsconfig.spec.json');
  });

  it.each([
    { runtime: 'web' as const, types: ['node', '@nx/react/typings/cssmodule.d.ts', '@nx/react/typings/image.d.ts'] },
    { runtime: 'node' as const, types: ['node'] },
    { runtime: 'agnostic' as const, types: [] },
  ])('gives the runtime $runtime only the global types that it has', async ({ runtime, types }) => {
    const tree = createWorkspace();
    await libraryGenerator(tree, { name: 'orders', product: 'shop', folder: 'data-access', runtime, purpose });

    expect(readProjectConfiguration(tree, 'shop-data-access-orders').tags).toContain(`runtime:${runtime}`);
    expect(readJson(tree, 'libs/shop/data-access/orders/tsconfig.lib.json').compilerOptions.types).toEqual(types);
  });

  it.each([
    { product: 'bakery', folder: 'ui', message: 'The product "bakery" does not exist. Use one of: ' },
    { product: 'shop', folder: 'models', message: 'The folder "models" is not valid. Use one of: features, ui, ' },
    { product: 'shared', folder: 'ui-new', message: './tools/nx-plugin:element' },
    { product: 'shared', folder: 'ui', message: './tools/nx-plugin:element' },
    { product: 'shop', folder: 'ui', runtime: 'node' as const, message: 'cannot have the runtime "node". Use one of: web.' },
    { product: 'shop', folder: 'infra', runtime: 'web' as const, message: 'cannot have the runtime "web". Use one of: node.' },
    { product: 'shop', folder: 'features', runtime: 'agnostic' as const, message: 'Use one of: web, node.' },
  ])('rejects $product/$folder with the runtime $runtime, and makes no files', async ({ message, ...options }) => {
    const tree = createWorkspace();
    const before = changedPaths(tree);

    await expect(libraryGenerator(tree, { name: 'order-list', purpose, ...options })).rejects.toThrow(message);
    expect(changedPaths(tree)).toEqual(before);
  });

  it('does not replace a library that exists', async () => {
    const tree = createWorkspace();
    tree.write('libs/shop/ui/order-card/src/index.ts', 'original');
    const before = changedPaths(tree);

    await expect(libraryGenerator(tree, { name: 'order-card', product: 'shop', folder: 'ui', purpose })).rejects.toThrow(
      'exists already in libs/shop/ui/order-card',
    );
    expect(changedPaths(tree)).toEqual(before);
    expect(tree.read('libs/shop/ui/order-card/src/index.ts', 'utf8')).toBe('original');
  });
});
