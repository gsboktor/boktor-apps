#!/usr/bin/env node
/**
 * Type-checks all code, or only the folders in the arguments: `node tools/scripts/typecheck.mjs apps/boktor-portfolio`.
 * TypeScript 6 checks the spec configs, because ts-jest needs `moduleResolution: node10`, which TypeScript 7 removed.
 * TypeScript 7 checks all other configs. A `tsconfig.json` counts only if its folder has no app, lib or spec config, as in a
 * Playwright project. In other folders, it only refers to those configs.
 */
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { availableParallelism } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const skipDirs = new Set(['node_modules', 'dist', 'cdk.out', 'coverage']);
const specConfigName = 'tsconfig.spec.json';
const splitConfigNames = ['tsconfig.app.json', 'tsconfig.lib.json', specConfigName];
const typescript6 = loadCompiler('typescript');
const typescript7 = loadCompiler('typescript-7');

function loadCompiler(packageName) {
  const manifest = createRequire(import.meta.url).resolve(`${packageName}/package.json`);
  const { version } = JSON.parse(readFileSync(manifest, 'utf8'));
  return { name: `TypeScript ${version}`, tsc: join(dirname(manifest), 'bin', 'tsc') };
}

function selectConfigNames(fileNames) {
  const splitConfigs = splitConfigNames.filter((name) => fileNames.includes(name));
  return splitConfigs.length ? splitConfigs : fileNames.filter((name) => name === 'tsconfig.json');
}

function findChecks(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const subdirs = entries.filter((entry) => entry.isDirectory() && !skipDirs.has(entry.name) && !entry.name.startsWith('.'));
  const checks = selectConfigNames(entries.map((entry) => entry.name)).map((name) => ({
    config: relative(root, join(dir, name)),
    compiler: name === specConfigName ? typescript6 : typescript7,
  }));
  return [...checks, ...subdirs.flatMap((subdir) => findChecks(join(dir, subdir.name)))];
}

function runCheck({ config, compiler }) {
  return new Promise((resolveResult) => {
    const child = spawn(process.execPath, [compiler.tsc, '--noEmit', '-p', config], { cwd: root });
    let output = '';
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => resolveResult({ config, compiler, passed: code === 0, output }));
  });
}

async function runInParallel(checks) {
  const queue = [...checks];
  const results = [];
  const worker = async () => {
    for (let check = queue.shift(); check; check = queue.shift()) results.push(await runCheck(check));
  };
  await Promise.all(Array.from({ length: availableParallelism() }, worker));
  return results.sort((a, b) => a.config.localeCompare(b.config));
}

function printFailure({ config, compiler, output }) {
  console.error(`\n${config} (${compiler.name})\n${output.trimEnd()}`);
}

function printSummary(results, compiler) {
  const own = results.filter((result) => result.compiler === compiler);
  console.log(`${compiler.name}: ${own.filter((result) => result.passed).length}/${own.length} configs passed.`);
}

const requestedDirs = process.argv.slice(2);
const dirs = requestedDirs.length ? requestedDirs : ['libs', 'apps', 'tools'];
const results = await runInParallel(dirs.flatMap((dir) => findChecks(resolve(root, dir))));
const failures = results.filter((result) => !result.passed);

failures.forEach(printFailure);
console.log();
[typescript7, typescript6].forEach((compiler) => printSummary(results, compiler));
process.exit(failures.length ? 1 : 0);
