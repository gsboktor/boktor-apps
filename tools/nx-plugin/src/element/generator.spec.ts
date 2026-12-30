import { Tree } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import elementGenerator from './generator';

const PRIMITIVES = 'libs/shared/ui-new/primitives/src';
const COMPONENTS = 'libs/shared/ui-new/components/src';
const BUTTON_EXPORT = "export { Button } from './button/Button';\n";
const DIALOG_EXPORT = "export * as Dialog from './dialog/parts';\n";

const createWorkspace = (): Tree => {
  const tree = createTreeWithEmptyWorkspace();
  tree.write('.prettierrc', '{ "singleQuote": true }');
  tree.write(`${PRIMITIVES}/index.ts`, BUTTON_EXPORT);
  tree.write(`${COMPONENTS}/index.ts`, DIALOG_EXPORT);
  return tree;
};

describe('element generator', () => {
  it('creates a primitive and exports it with its props', async () => {
    const tree = createWorkspace();
    await elementGenerator(tree, { name: 'page-title', layer: 'primitive' });

    expect(tree.children(`${PRIMITIVES}/page-title`).sort()).toEqual([
      'PageTitle.stories.tsx',
      'PageTitle.tsx',
      'page-title-styles.ts',
    ]);
    expect(tree.read(`${PRIMITIVES}/index.ts`, 'utf8')).toBe(
      `${BUTTON_EXPORT}export { PageTitle } from './page-title/PageTitle';\nexport type { PageTitleProps } from './page-title/PageTitle';\n`,
    );
    expect(tree.read(`${COMPONENTS}/index.ts`, 'utf8')).toBe(DIALOG_EXPORT);
    expect(tree.read(`${PRIMITIVES}/page-title/PageTitle.stories.tsx`, 'utf8')).toContain("import { PageTitle } from './PageTitle';");
  });

  it.each([
    { part: undefined, partName: 'Root' },
    { part: 'popup', partName: 'Popup' },
  ])('creates a component as a namespace with the part $partName', async ({ part, partName }) => {
    const tree = createWorkspace();
    await elementGenerator(tree, { name: 'side-panel', layer: 'component', part });

    expect(tree.children(`${COMPONENTS}/side-panel`).sort()).toEqual([
      'SidePanel.stories.tsx',
      `SidePanel${partName}.tsx`,
      'parts.ts',
      'side-panel-styles.ts',
    ]);
    expect(tree.read(`${COMPONENTS}/side-panel/SidePanel.stories.tsx`, 'utf8')).toContain("import * as SidePanel from './parts';");
    expect(tree.read(`${COMPONENTS}/side-panel/parts.ts`, 'utf8')).toBe(
      `export { SidePanel${partName} as ${partName} } from './SidePanel${partName}';\n`,
    );
    expect(tree.read(`${COMPONENTS}/index.ts`, 'utf8')).toBe(`${DIALOG_EXPORT}export * as SidePanel from './side-panel/parts';\n`);
  });

  it('does not replace an element that exists', async () => {
    const tree = createWorkspace();
    tree.write(`${PRIMITIVES}/button/Button.tsx`, 'original');

    await expect(elementGenerator(tree, { name: 'button', layer: 'primitive' })).rejects.toThrow('exists already');
    expect(tree.read(`${PRIMITIVES}/button/Button.tsx`, 'utf8')).toBe('original');
    expect(tree.read(`${PRIMITIVES}/index.ts`, 'utf8')).toBe(BUTTON_EXPORT);
  });
});
