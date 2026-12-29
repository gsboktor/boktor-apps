const { lighthouseConfig } = require('../../tools/lighthouse/lighthouse-config.cjs');

module.exports = lighthouseConfig({
  name: 'boktor-portfolio',
  paths: ['/', '/projects', '/resume', '/contact'],
  minimumScores: { performance: 0.5, accessibility: 0.87, bestPractices: 0.96, seo: 0.82 },
  maximumPageMegabytes: 36,
});
