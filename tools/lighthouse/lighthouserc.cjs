const { basename } = require('node:path');

const LARGEST_GOOD_LAYOUT_SHIFT = 0.1;
const BYTES_PER_MEGABYTE = 1_000_000;

const DEFAULTS = {
  paths: ['/'],
  minimumScores: { performance: 0.9, accessibility: 0.95, bestPractices: 0.95, seo: 0.9 },
  maximumPageMegabytes: 3,
};

const APP_SETTINGS = {
  'boktor-playground': {
    minimumScores: { accessibility: 0.84, seo: 0.82 },
  },
  'boktor-portfolio': {
    paths: ['/', '/projects', '/resume', '/contact'],
    minimumScores: { performance: 0.5, accessibility: 0.87, seo: 0.82 },
    maximumPageMegabytes: 36,
  },
};

const settingsOf = (app) => {
  const settings = APP_SETTINGS[app] ?? {};
  return { ...DEFAULTS, ...settings, minimumScores: { ...DEFAULTS.minimumScores, ...settings.minimumScores } };
};

/**
 * Makes the Lighthouse CI configuration of one React app. Each score is from 0 to 1, and each page is audited three times.
 * A low performance score is only a warning, because the score changes between runs on a shared computer.
 */
const lighthouseConfig = (appRoot) => {
  const app = basename(appRoot);
  const { paths, minimumScores, maximumPageMegabytes } = settingsOf(app);

  return {
    ci: {
      collect: {
        staticDistDir: `dist/${appRoot}`,
        isSinglePageApplication: true,
        url: paths.map((path) => `http://localhost${path}`),
        numberOfRuns: 3,
        settings: { chromeFlags: '--headless=new' },
      },
      assert: {
        aggregationMethod: 'median-run',
        assertions: {
          'categories:performance': ['warn', { minScore: minimumScores.performance }],
          'categories:accessibility': ['error', { minScore: minimumScores.accessibility }],
          'categories:best-practices': ['error', { minScore: minimumScores.bestPractices }],
          'categories:seo': ['error', { minScore: minimumScores.seo }],
          'cumulative-layout-shift': ['error', { maxNumericValue: LARGEST_GOOD_LAYOUT_SHIFT }],
          'total-byte-weight': ['error', { maxNumericValue: maximumPageMegabytes * BYTES_PER_MEGABYTE }],
        },
      },
      upload: { target: 'filesystem', outputDir: `dist/.lighthouse/${app}` },
    },
  };
};

module.exports = lighthouseConfig(process.env['LIGHTHOUSE_APP_ROOT']);
