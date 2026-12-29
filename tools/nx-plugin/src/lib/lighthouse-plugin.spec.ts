import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { createNodesV2 } from './lighthouse-plugin';

describe('lighthouse plugin', () => {
  let workspaceRoot: string;

  const addProject = (projectFile: string, tags: string[]) => {
    mkdirSync(join(workspaceRoot, dirname(projectFile)), { recursive: true });
    writeFileSync(join(workspaceRoot, projectFile), JSON.stringify({ tags }));
    return projectFile;
  };

  beforeEach(() => {
    workspaceRoot = mkdtempSync(join(tmpdir(), 'lighthouse-plugin-'));
  });

  afterEach(() => rmSync(workspaceRoot, { recursive: true }));

  it('gives a lighthouse target to a web app and to no other project', async () => {
    const files = [
      addProject('apps/shop/project.json', ['type:app', 'runtime:web']),
      addProject('apps/api/project.json', ['type:app', 'runtime:node']),
    ];
    const [, createNodes] = createNodesV2;

    const results = await createNodes(files, undefined, { workspaceRoot, nxJsonConfiguration: {} });

    expect(results.map(([, { projects = {} }]) => Object.keys(projects))).toEqual([['apps/shop'], []]);
    expect(results[0][1].projects?.['apps/shop'].targets?.['lighthouse'].options).toEqual({
      env: { LIGHTHOUSE_APP_ROOT: 'apps/shop' },
    });
  });
});
