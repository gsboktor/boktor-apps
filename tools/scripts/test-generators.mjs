#!/usr/bin/env node
/**
 * Creates temporary projects with each generator of `tools/nx-plugin`, runs the checks of a PR on them, and removes them.
 * It starts only in a working tree without changes. Do not edit files while it runs.
 */
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const product = 'boktor-playground';
const app = `${product}-generated-app`;
const purpose = '--purpose=Tests a generator.';
const rootConfigs = ['package.json', 'bun.lock', 'nx.json'];

const libraryRuntimes = {
  features: ['web', 'node'],
  ui: ['web'],
  'data-access': ['web', 'node', 'agnostic'],
  utils: ['web', 'node', 'agnostic'],
  types: ['web', 'node', 'agnostic'],
  infra: ['node'],
};

const libraries = Object.entries(libraryRuntimes).flatMap(([folder, runtimes]) =>
  runtimes.map((runtime) => ({
    folder: `libs/${product}/${folder}/generated-${runtime}`,
    options: ['library', `generated-${runtime}`, `--product=${product}`, `--folder=${folder}`, `--runtime=${runtime}`, purpose],
  })),
);

const elements = ['primitive', 'component'].map((layer) => ({
  folder: `libs/shared/ui-new/${layer}s/src/generated-${layer}`,
  options: ['element', `generated-${layer}`, `--layer=${layer}`],
}));

const boilerplate = [{ folder: `apps/${app}`, options: ['application', app, purpose] }, ...libraries, ...elements];

const outputFolders = [`dist/apps/${app}`, `dist/.lighthouse/${app}`, `node_modules/.vite/apps/${app}`, '.lighthouseci'];

const checks = [
  ['git', '--no-pager', 'diff', '--exit-code', '--', ...rootConfigs],
  ['bun', 'run', 'lint'],
  ['bun', 'run', 'typecheck'],
  ['bunx', 'nx', 'run-many', '-t', 'test', 'build', '--projects=*-generated-*', '--parallel=3', '--skip-nx-cache'],
  ['bunx', 'nx', 'lighthouse', app, '--skip-nx-cache'],
  ['bunx', 'nx', 'test-storybook', 'shared-storybook', '--skip-nx-cache', '--', '--project=chromium-*', 'generated-'],
];

let runningCommand;
let stopSignal;

function stop(signal) {
  stopSignal = signal;
  runningCommand?.kill(signal);
}

function git(...args) {
  const { status, stdout, stderr } = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  if (status !== 0) throw new Error(`git ${args.join(' ')} failed: ${stderr}`);
  return stdout;
}

function listChangedFiles() {
  const entries = git('status', '--porcelain', '-z', '--no-renames', '--untracked-files=all').split('\0').filter(Boolean);
  return entries.map((entry) => ({ isNew: entry.startsWith('??'), path: entry.slice(3) }));
}

function checkCleanTree(message) {
  const paths = listChangedFiles().map(({ path }) => `  ${path}`);
  if (paths.length) throw new Error([message, ...paths].join('\n'));
}

/** Finds what the script creates when it creates this path: the path, or its highest parent folder that does not exist yet. */
function findHighestMissing(path) {
  const parent = dirname(path);
  return existsSync(parent) ? path : findHighestMissing(parent);
}

function findPathsToCreate() {
  const paths = [...boilerplate.map(({ folder }) => folder), ...outputFolders].map((path) => join(root, path));
  return paths.filter((path) => !existsSync(path)).map(findHighestMissing);
}

function waitForExit(child) {
  return new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', resolve);
  });
}

async function run([program, ...args]) {
  const command = [program, ...args].join(' ');
  const start = performance.now();
  console.log(`\n> ${command}`);
  const env = { ...process.env, NX_DAEMON: 'false', NX_TUI: 'false' };
  runningCommand = spawn(program, args, { cwd: root, env, stdio: 'inherit' });
  const exitCode = await waitForExit(runningCommand);
  if (stopSignal) throw new Error(`Stopped by ${stopSignal}.`);
  return { command, passed: exitCode === 0, seconds: Math.round((performance.now() - start) / 1000) };
}

async function generate({ options: [generator, ...options] }) {
  const { command, passed } = await run(['bunx', 'nx', 'g', `./tools/nx-plugin:${generator}`, ...options, '--no-interactive']);
  if (!passed) throw new Error(`Failed: ${command}`);
}

async function createBoilerplate() {
  for (const item of boilerplate) await generate(item);
  return run(['bun', 'run', 'lint:fix']);
}

async function runChecks() {
  const results = [];
  for (const check of checks) results.push(await run(check));
  return results;
}

function printResults(results) {
  console.log('\nChecks of the generated projects:');
  results.forEach(({ command, passed, seconds }) => console.log(`${passed ? 'Passed' : 'FAILED'} (${seconds} s): ${command}`));
}

function cleanUp(createdPaths, changedFiles) {
  const newFiles = changedFiles.filter(({ isNew }) => isNew).map(({ path }) => join(root, path));
  const editedFiles = changedFiles.filter(({ isNew }) => !isNew).map(({ path }) => path);
  [...createdPaths, ...newFiles].forEach((path) => rmSync(path, { recursive: true, force: true }));
  if (editedFiles.length) git('restore', '--', ...editedFiles);
}

async function testGenerators() {
  checkCleanTree('Commit your changes first. This script needs a working tree without changes:');
  const createdPaths = findPathsToCreate();
  let changedFiles = [];
  try {
    const fixResult = await createBoilerplate().finally(() => (changedFiles = listChangedFiles()));
    const results = [fixResult, ...(await runChecks())];
    printResults(results);
    return results.every(({ passed }) => passed);
  } finally {
    cleanUp(createdPaths, changedFiles);
    checkCleanTree('The script did not remove these changes:');
  }
}

['SIGINT', 'SIGTERM'].forEach((signal) => process.on(signal, stop));

try {
  process.exitCode = (await testGenerators()) ? 0 : 1;
} catch (error) {
  console.error(`\n${error.message}`);
  process.exitCode = 1;
}
