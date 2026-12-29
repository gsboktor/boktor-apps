const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withSvgr } = require('../../tools/webpack/with-svgr');

module.exports = composePlugins(withNx(), withReact(), withSvgr(), (config, { options, context }) => {
  config.output.clean = true;
  config.devtool = 'eval-source-map';
  return config;
});
