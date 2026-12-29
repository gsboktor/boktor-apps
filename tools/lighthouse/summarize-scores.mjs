#!/usr/bin/env node
/** Prints a Markdown table with the scores of the middle run of each page that Lighthouse CI audited. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPORTS_FOLDER = 'dist/.lighthouse';
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];

const readRuns = (app) => JSON.parse(readFileSync(join(REPORTS_FOLDER, app, 'manifest.json'), 'utf8'));

const toRow = (app, { url, summary }) => {
  const scores = CATEGORIES.map((category) => Math.round(summary[category] * 100));
  return `| ${[app, new URL(url).pathname, ...scores].join(' | ')} |`;
};

const apps = existsSync(REPORTS_FOLDER) ? readdirSync(REPORTS_FOLDER) : [];
const rows = apps.flatMap((app) =>
  readRuns(app)
    .filter((run) => run.isRepresentativeRun)
    .map((run) => toRow(app, run)),
);

const table = [
  '| App | Page | Performance | Accessibility | Best practices | SEO |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows,
];
console.log(
  ['## Lighthouse', '', ...(rows.length > 0 ? table : ['This change does not affect an app that has an audit.'])].join('\n'),
);
