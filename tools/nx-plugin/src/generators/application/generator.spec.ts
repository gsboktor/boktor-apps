import { addProjectConfiguration, readJson, readProjectConfiguration, Tree, writeJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import applicationGenerator from './generator';

const purpose = 'An app that the test makes.';
const reactRules = { files: ['apps/shop/**'], plugins: ['react', 'jsx-a11y'] };
const boundaryRules = {
  files: ['**/*.ts'],
  rules: { '@nx/enforce-module-boundaries': ['error', { depConstraints: [{ sourceTag: 'scope:shop' }, { sourceTag: 'type:app' }] }] },
};

const createWorkspace = (): Tree => {
  const tree = createTreeWithEmptyWorkspace();
  writeJson(tree, '.oxlintrc.json', { overrides: [boundaryRules, reactRules] });
  addProjectConfiguration(tree, 'shop', { root: 'apps/shop' });
  return tree;
};

describe('application generator', () => {
  it('makes an app with the tags, the document and the shared Vite configuration', async () => {
    const tree = createWorkspace();

    await applicationGenerator(tree, { name: 'shop-admin', purpose, port: 4300 });

    expect(readProjectConfiguration(tree, 'shop-admin').tags).toEqual(['scope:shop', 'type:app', 'runtime:web']);
    expect(tree.read('apps/shop-admin/CLAUDE.md', 'utf8')).toContain(purpose);
    expect(tree.read('apps/shop-admin/index.html', 'utf8')).toContain(`<meta name="description" content="${purpose}" />`);
    expect(tree.read('apps/shop-admin/vite.config.mts', 'utf8')).toContain("reactAppConfig({ name: 'shop-admin', port: 4300 })");
  });

  it('adds the app to the React lint rules only', async () => {
    const tree = createWorkspace();

    await applicationGenerator(tree, { name: 'shop-admin', purpose });

    expect(readJson(tree, '.oxlintrc.json').overrides).toEqual([
      boundaryRules,
      { ...reactRules, files: ['apps/shop/**', 'apps/shop-admin/**'] },
    ]);
  });

  it('does not change the packages or the Nx settings', async () => {
    const tree = createWorkspace();
    const packageJson = readJson(tree, 'package.json');
    const nxJson = readJson(tree, 'nx.json');

    await applicationGenerator(tree, { name: 'shop-admin', purpose });

    expect(readJson(tree, 'package.json')).toEqual(packageJson);
    expect(readJson(tree, 'nx.json')).toEqual(nxJson);
  });

  it('rejects a name that does not start with a product, and makes no files', async () => {
    const tree = createWorkspace();

    await expect(applicationGenerator(tree, { name: 'shopping', purpose })).rejects.toThrow(
      'must start with the name of a product: shop.',
    );
    expect(tree.exists('apps/shopping')).toBe(false);
  });
});
