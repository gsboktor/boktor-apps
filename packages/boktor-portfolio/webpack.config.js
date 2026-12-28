const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withSvgr } = require('../../tools/webpack/with-svgr');
const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = composePlugins(withNx(), withReact(), withSvgr(), (config) => {
  // Nx 22 removed deleteOutputPath; clean the output folder before each build.
  config.output.clean = true;
  config.plugins.push(
    new CopyWebpackPlugin({
      patterns: [
        {
          from: require.resolve('pdfjs-dist/build/pdf.worker.mjs'),
          to: 'pdf.worker.mjs',
        },
        {
          from: path.join(path.dirname(require.resolve('pdfjs-dist/package.json')), 'cmaps'),
          to: 'cmaps',
        },
      ],
    }),
  );

  return config;
});
