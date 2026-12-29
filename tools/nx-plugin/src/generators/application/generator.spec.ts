import { addProjectConfiguration, readJson, readProjectConfiguration, Tree, writeJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import applicationGenerator from './generator';

const GENERATION_TIMEOUT = 60_000;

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
  describe('with the name of a product', () => {
    const original = createWorkspace();
    const tree = createWorkspace();

    beforeAll(() => applicationGenerator(tree, { name: 'shop-admin', purpose, port: 4300 }), GENERATION_TIMEOUT);

    it('makes an app with the tags, the document and the shared Vite configuration', () => {
      expect(readProjectConfiguration(tree, 'shop-admin').tags).toEqual(['scope:shop', 'type:app', 'runtime:web']);
      expect(tree.read('apps/shop-admin/CLAUDE.md', 'utf8')).toContain(purpose);
      expect(tree.read('apps/shop-admin/index.html', 'utf8')).toContain(`<meta name="description" content="${purpose}" />`);
      expect(tree.read('apps/shop-admin/vite.config.mts', 'utf8')).toContain("reactAppConfig({ name: 'shop-admin', port: 4300 })");
    });

    it('adds the app to the React lint rules only', () => {
      expect(readJson(tree, '.oxlintrc.json').overrides).toEqual([
        boundaryRules,
        { ...reactRules, files: ['apps/shop/**', 'apps/shop-admin/**'] },
      ]);
    });

    it.each(['package.json', 'nx.json'])('does not change %s', (path) => {
      expect(readJson(tree, path)).toEqual(readJson(original, path));
    });
  });

  it('rejects a name that does not start with a product, and makes no files', async () => {
    const tree = createWorkspace();

    await expect(applicationGenerator(tree, { name: 'shopping', purpose })).rejects.toThrow(
      'must start with the name of a product: shop.',
    );
    expect(tree.exists('apps/shopping')).toBe(false);
  });
});
