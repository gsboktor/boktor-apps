const LARGEST_GOOD_LAYOUT_SHIFT = 0.1;
const BYTES_PER_MEGABYTE = 1_000_000;

/**
 * Makes the Lighthouse CI configuration of one React app. Each score is from 0 to 1, and each page is audited three times.
 * A low performance score is only a warning, because the score changes between runs on a shared computer.
 */
const lighthouseConfig = ({ name, paths, minimumScores, maximumPageMegabytes }) => ({
  ci: {
    collect: {
      staticDistDir: `dist/apps/${name}`,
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
    upload: { target: 'filesystem', outputDir: `dist/.lighthouse/${name}` },
  },
});

module.exports = { lighthouseConfig };
