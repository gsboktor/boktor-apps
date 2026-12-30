import { formatFiles, generateFiles, names, Tree } from '@nx/devkit';
import { join } from 'node:path';

const DESIGN_SYSTEM = 'libs/shared/ui-new';

interface ElementOptions {
  name: string;
  layer: 'primitive' | 'component';
  part?: string;
}

const describePrimitive = (name: string) => {
  const { className: elementName, propertyName } = names(name);

  return {
    module: `${DESIGN_SYSTEM}/primitives`,
    templates: ['element'],
    indexExports: [
      `export { ${elementName} } from './${name}/${elementName}';`,
      `export type { ${elementName}Props } from './${name}/${elementName}';`,
    ],
    substitutions: {
      name,
      elementName,
      reactName: elementName,
      jsxName: elementName,
      stylesName: `${propertyName}Styles`,
      storyFolder: 'Primitives',
      storyImport: `{ ${elementName} }`,
      storySource: elementName,
    },
  };
};

const describeComponent = (name: string, part: string) => {
  const { className: elementName } = names(name);
  const { className: partName, propertyName } = names(part);

  return {
    module: `${DESIGN_SYSTEM}/components`,
    templates: ['element', 'parts'],
    indexExports: [`export * as ${elementName} from './${name}/parts';`],
    substitutions: {
      name,
      elementName,
      partName,
      reactName: `${elementName}${partName}`,
      jsxName: `${elementName}.${partName}`,
      stylesName: `${propertyName}Styles`,
      storyFolder: 'Components',
      storyImport: `* as ${elementName}`,
      storySource: 'parts',
    },
  };
};

const addToIndex = (tree: Tree, module: string, exports: string[]): void => {
  const path = `${module}/src/index.ts`;
  tree.write(path, `${tree.read(path, 'utf8') ?? ''}${exports.join('\n')}\n`);
};

export default async function elementGenerator(tree: Tree, { name, layer, part = 'root' }: ElementOptions): Promise<void> {
  const { module, templates, indexExports, substitutions } =
    layer === 'primitive' ? describePrimitive(name) : describeComponent(name, part);
  const folder = `${module}/src/${name}`;
  if (tree.exists(folder)) throw new Error(`The element "${name}" exists already in ${folder}.`);

  templates.forEach((template) => generateFiles(tree, join(__dirname, 'files', template), folder, substitutions));
  addToIndex(tree, module, indexExports);
  await formatFiles(tree);
}
