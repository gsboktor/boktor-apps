import {
  createNodesFromFiles,
  CreateNodesContextV2,
  CreateNodesResult,
  CreateNodesV2,
  ProjectConfiguration,
  readJsonFile,
  TargetConfiguration,
} from '@nx/devkit';
import { basename, dirname, join } from 'node:path';
import { isWebApp } from './web-app';

const lighthouseTarget = (appRoot: string): TargetConfiguration => ({
  command: 'bunx @lhci/cli@0.18.0 autorun --config=tools/lighthouse/lighthouserc.cjs',
  options: { env: { LIGHTHOUSE_APP_ROOT: appRoot } },
  dependsOn: ['build'],
  inputs: ['default', '^default', '{workspaceRoot}/tools/lighthouse/**/*', '{workspaceRoot}/tools/nx-plugin/src/lib/**/*'],
  outputs: [`{workspaceRoot}/dist/.lighthouse/${basename(appRoot)}`],
});

const inferLighthouseTarget = (projectFile: string, _options: unknown, { workspaceRoot }: CreateNodesContextV2): CreateNodesResult => {
  const { tags } = readJsonFile<ProjectConfiguration>(join(workspaceRoot, projectFile));
  if (!isWebApp(tags)) return {};

  const appRoot = dirname(projectFile);
  return { projects: { [appRoot]: { targets: { lighthouse: lighthouseTarget(appRoot) } } } };
};

export const name = 'lighthouse';

/** Gives each web app a `lighthouse` target, so that a new app gets an audit without its own configuration. */
export const createNodesV2: CreateNodesV2 = [
  'apps/*/project.json',
  (files, options, context) => createNodesFromFiles(inferLighthouseTarget, files, options, context),
];
