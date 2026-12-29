#!/usr/bin/env node
/**
 * Type-checks every app and library with TypeScript 7. Nx and ts-jest still need TypeScript 6, so both versions are installed.
 * It skips the spec configs, because they use `moduleResolution: node10`, which TypeScript 7 removed.
 */
import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { availableParallelism } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const tsc = join(dirname(createRequire(import.meta.url).resolve('typescript-7/package.json')), 'bin', 'tsc');
const skipDirs = new Set(['node_modules', 'dist', 'cdk.out', 'coverage']);
const configNames = new Set(['tsconfig.app.json', 'tsconfig.lib.json']);

function findConfigs(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      return skipDirs.has(entry.name) || entry.name.startsWith('.') ? [] : findConfigs(join(dir, entry.name));
    }
    return configNames.has(entry.name) ? [join(dir, entry.name)] : [];
  });
}

function check(config) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [tsc, '--noEmit', '-p', config], { cwd: root });
    let output = '';
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => resolve({ config: relative(root, config), code, output }));
  });
}

const configs = ['libs', 'apps', 'tools'].flatMap((dir) => findConfigs(join(root, dir))).sort();
const queue = [...configs];
const failures = [];

await Promise.all(
  Array.from({ length: Math.min(availableParallelism(), configs.length) }, async () => {
    for (let config = queue.shift(); config; config = queue.shift()) {
      const result = await check(config);
      if (result.code !== 0) failures.push(result);
    }
  }),
);

for (const { config, output } of failures.sort((a, b) => a.config.localeCompare(b.config))) {
  console.error(`\n${config}\n${output.trimEnd()}`);
}
console.log(`\nTypeScript 7: ${configs.length - failures.length}/${configs.length} projects passed.`);
process.exit(failures.length ? 1 : 0);
