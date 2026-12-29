const { lighthouseConfig } = require('../../tools/lighthouse/lighthouse-config.cjs');

module.exports = lighthouseConfig({
  name: 'boktor-playground',
  paths: ['/'],
  minimumScores: { performance: 0.9, accessibility: 0.84, bestPractices: 1, seo: 0.82 },
  maximumPageMegabytes: 1,
});
