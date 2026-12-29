import { getProjects, readNxJson, Tree } from '@nx/devkit';
import type { SyncGeneratorResult } from 'nx/src/utils/sync-generators';
import { readPort, usesSharedViteConfig, writeSharedViteConfig } from '../../lib/vite-config';
import { isWebApp } from '../../lib/web-app';

const GENERATOR = '@boktor-apps/nx-plugin:shared-vite-config';

interface SharedViteConfigOptions {
  exclude?: string[];
}

/** Nx does not give a sync generator its options, so the generator reads them from `nx.json`. */
const readExcludedApps = (tree: Tree): string[] => {
  const options: SharedViteConfigOptions = readNxJson(tree)?.sync?.generatorOptions?.[GENERATOR] ?? {};
  return options.exclude ?? [];
};

const findAppsWithOwnConfig = (tree: Tree) => {
  const excludedApps = readExcludedApps(tree);

  return [...getProjects(tree)]
    .map(([name, { root, tags }]) => ({ name, root, tags }))
    .filter(({ name, tags }) => isWebApp(tags) && !excludedApps.includes(name))
    .filter(({ root }) => !usesSharedViteConfig(tree, root));
};

/** A sync generator: `nx sync` applies its changes, and `nx sync:check` fails when it has changes. */
export default function sharedViteConfigGenerator(tree: Tree): SyncGeneratorResult {
  const apps = findAppsWithOwnConfig(tree);
  if (apps.length === 0) return {};

  apps.forEach((app) => writeSharedViteConfig(tree, app, readPort(tree, app.root)));
  return { outOfSyncMessage: `These apps do not use the shared Vite configuration: ${apps.map(({ name }) => name).join(', ')}.` };
}
