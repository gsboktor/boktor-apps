import { NxJsonConfiguration, readJson, readJsonFile, readProjectConfiguration, Tree, workspaceRoot, writeJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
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

const importedFiles = (tree: Tree, path: string): string[] =>
  [...(tree.read(path, 'utf8') ?? '').matchAll(/@import '(.+)';/g)].map(([, file]) => posix.join(posix.dirname(path), file));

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
      expect(tree.read('apps/shop-admin/CLAUDE.md', 'utf8')).toContain(`# shop-admin\n\n${purpose}\n`);
      expect(tree.read('apps/shop-admin/index.html', 'utf8')).toContain(`<meta name="description" content="${purpose}" />`);
      expect(tree.read('apps/shop-admin/vite.config.mts', 'utf8')).toContain("reactAppConfig({ name: 'shop-admin', port: 4300 })");
    });

    it('starts with a page of the design system', () => {
      expect(tree.read('apps/shop-admin/src/app/app.tsx', 'utf8')).toContain("from '@boktor-apps/shared/ui-new/primitives'");
      expect(tree.read('apps/shop-admin/src/main.tsx', 'utf8')).toContain("import './styles.css'");
    });

    it('does not import styled-components, which lint rejects', () => {
      expect(tree.read('apps/shop-admin/src/app/app.tsx', 'utf8')).not.toContain('styled-components');
    });

    it('imports the tokens and the font from files that exist, and then the empty theme of the app', () => {
      const imports = importedFiles(tree, 'apps/shop-admin/src/styles.css');

      expect(imports).toEqual([
        'libs/shared/ui-new/tokens/src/styles.css',
        'libs/shared/ui-new/tokens/src/public-sans.css',
        'apps/shop-admin/src/theme.css',
      ]);
      expect(imports.slice(0, 2).filter((path) => !existsSync(join(workspaceRoot, path)))).toEqual([]);
      expect(tree.read('apps/shop-admin/src/theme.css', 'utf8')).toBe(':root {\n}\n');
    });

    it('has a robots.txt, because a server can send the page for a missing file', () => {
      expect(tree.read('apps/shop-admin/public/robots.txt', 'utf8')).toBe('User-agent: *\nAllow: /\n');
    });

    it('lets Tailwind find the classes in the libraries of the product', () => {
      expect(tree.read('apps/shop-admin/src/styles.css', 'utf8')).toContain("@source '../../../libs/shop/**/*.{ts,tsx}';");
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

  it('gets a build without a cache, because a cached build can contain old NX_PUBLIC_ values', () => {
    const { targetDefaults } = readJsonFile<NxJsonConfiguration>(join(workspaceRoot, 'nx.json'));

    expect(targetDefaults?.build).toHaveProperty('cache', false);
  });

  it('gets a build that depends on tools/vite, because the app takes its configuration from there', () => {
    const { targetDefaults } = readJsonFile<NxJsonConfiguration>(join(workspaceRoot, 'nx.json'));

    expect(targetDefaults?.build?.inputs).toContain('{workspaceRoot}/tools/vite/**/*');
  });

  it('rejects a name that does not start with a product, and makes no files', async () => {
    const tree = createWorkspace();

    await expect(applicationGenerator(tree, { name: 'shopping', purpose })).rejects.toThrow(
      'must start with the name of a product: shop.',
    );
    expect(tree.exists('apps/shopping')).toBe(false);
  });
});
