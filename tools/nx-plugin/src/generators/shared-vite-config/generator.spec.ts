import { addProjectConfiguration, readNxJson, Tree, updateNxJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import sharedViteConfigGenerator from './generator';

const WEB_APP = ['type:app', 'runtime:web'];
const OWN_CONFIG = 'export default { server: { port: 4321 } };\n';

const addApp = (tree: Tree, name: string, tags: string[]) => {
  addProjectConfiguration(tree, name, { root: `apps/${name}`, tags });
  tree.write(`apps/${name}/vite.config.mts`, OWN_CONFIG);
};

const readConfig = (tree: Tree, name: string) => tree.read(`apps/${name}/vite.config.mts`, 'utf8');

describe('shared-vite-config generator', () => {
  it('replaces the own configuration of a web app, keeps its port and names the app', () => {
    const tree = createTreeWithEmptyWorkspace();
    addApp(tree, 'shop', WEB_APP);

    expect(sharedViteConfigGenerator(tree)).toEqual({
      outOfSyncMessage: 'These apps do not use the shared Vite configuration: shop.',
    });
    expect(readConfig(tree, 'shop')).toContain("reactAppConfig({ name: 'shop', port: 4321 })");
  });

  it('reports nothing when each web app uses the shared configuration', () => {
    const tree = createTreeWithEmptyWorkspace();
    addApp(tree, 'shop', WEB_APP);
    sharedViteConfigGenerator(tree);

    expect(sharedViteConfigGenerator(tree)).toEqual({});
  });

  it('does not change an app that runs in Node or an app that nx.json excludes', () => {
    const tree = createTreeWithEmptyWorkspace();
    addApp(tree, 'api', ['type:app', 'runtime:node']);
    addApp(tree, 'old-shop', WEB_APP);
    updateNxJson(tree, {
      ...readNxJson(tree),
      sync: { generatorOptions: { '@boktor-apps/nx-plugin:shared-vite-config': { exclude: ['old-shop'] } } },
    });

    expect(sharedViteConfigGenerator(tree)).toEqual({});
    expect(readConfig(tree, 'api')).toBe(OWN_CONFIG);
    expect(readConfig(tree, 'old-shop')).toBe(OWN_CONFIG);
  });
});
