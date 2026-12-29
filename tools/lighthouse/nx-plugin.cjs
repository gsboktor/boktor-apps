const { createNodesFromFiles, readJsonFile } = require('@nx/devkit');
const { basename, dirname, join } = require('node:path');

const WEB_APP_TAGS = ['type:app', 'runtime:web'];

const lighthouseTarget = (appRoot) => ({
  command: 'bunx @lhci/cli@0.18.0 autorun --config=tools/lighthouse/lighthouserc.cjs',
  options: { env: { LIGHTHOUSE_APP_ROOT: appRoot } },
  dependsOn: ['build'],
  inputs: ['default', '^default', '{workspaceRoot}/tools/lighthouse/**/*'],
  outputs: [`{workspaceRoot}/dist/.lighthouse/${basename(appRoot)}`],
});

const inferTarget = (projectFile, _options, { workspaceRoot }) => {
  const { tags = [] } = readJsonFile(join(workspaceRoot, projectFile));
  if (!WEB_APP_TAGS.every((tag) => tags.includes(tag))) return {};

  const appRoot = dirname(projectFile);
  return { projects: { [appRoot]: { targets: { lighthouse: lighthouseTarget(appRoot) } } } };
};

/** Gives each web app a `lighthouse` target, so that a new app gets an audit without its own configuration. */
module.exports = {
  name: 'lighthouse',
  createNodesV2: ['apps/*/project.json', (files, options, context) => createNodesFromFiles(inferTarget, files, options, context)],
};
