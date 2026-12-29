/**
 * Converts SVG files to React components, as `withReact()` did until Nx 20. An import gives the file URL as the default export and the
 * component as `ReactComponent`. Without this function, Nx 22 handles an SVG file only as an image.
 *
 * Nx also loads the webpack config to build the project graph. The config then has no module rules, so the function does nothing.
 */
function withSvgr(svgrOptions = { svgo: false, titleProp: true, ref: true }) {
  return function configure(config) {
    if (!process.env['NX_TASK_TARGET_PROJECT'] || !config.module?.rules) return config;

    for (const rule of config.module.rules) {
      if (rule && typeof rule === 'object' && rule.test instanceof RegExp && rule.test.test('file.svg')) {
        rule.exclude = [...[rule.exclude ?? []].flat(), /\.svg$/];
      }
    }

    config.module.rules.push({
      test: /\.svg$/,
      issuer: /\.(js|ts|md)x?$/,
      use: [
        { loader: require.resolve('@svgr/webpack'), options: svgrOptions },
        { loader: require.resolve('file-loader'), options: { name: '[name].[hash].[ext]' } },
      ],
    });
    return config;
  };
}

module.exports = { withSvgr };
