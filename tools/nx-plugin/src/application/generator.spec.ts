import { readJson, readProjectConfiguration, Tree, writeJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import applicationGenerator from './generator';

const GENERATION_TIMEOUT = 60_000;

const purpose = 'An app that the test makes.';
const reactRules = { files: ['apps/shop/**'], plugins: ['react', 'jsx-a11y'] };
const otherRules = { files: ['**/*.ts'], plugins: ['typescript'] };

const createWorkspace = (): Tree => {
  const tree = createTreeWithEmptyWorkspace();
  writeJson(tree, '.oxlintrc.json', { overrides: [otherRules, reactRules] });
  tree.write('libs/shop/CLAUDE.md', '# shop\n');
  return tree;
};

describe('application generator', () => {
  describe('with the name of a product', () => {
    const original = createWorkspace();
    const tree = createWorkspace();

    beforeAll(() => applicationGenerator(tree, { name: 'shop-admin', purpose, port: 4300 }), GENERATION_TIMEOUT);

    it('sets the three tags and the lighthouse target', () => {
      const { tags, targets } = readProjectConfiguration(tree, 'shop-admin');

      expect(tags).toEqual(['scope:shop', 'type:app', 'runtime:web']);
      expect(targets).toHaveProperty('lighthouse', {});
    });

    it('writes the purpose, the page description and the shared Vite configuration', () => {
      expect(tree.read('apps/shop-admin/CLAUDE.md', 'utf8')).toBe(`# shop-admin\n\n${purpose}\n`);
      expect(tree.read('apps/shop-admin/index.html', 'utf8')).toContain(`<meta name="description" content="${purpose}" />`);
      expect(tree.read('apps/shop-admin/vite.config.mts', 'utf8')).toContain("reactAppConfig({ name: 'shop-admin', port: 4300 })");
    });

    it('does not import styled-components, which lint rejects', () => {
      expect(tree.read('apps/shop-admin/src/app/app.tsx', 'utf8')).not.toContain('styled-components');
    });

    it('adds the app to the React lint rules only', () => {
      expect(readJson(tree, '.oxlintrc.json').overrides).toEqual([
        otherRules,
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
