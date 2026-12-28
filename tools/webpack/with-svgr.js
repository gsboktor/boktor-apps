// Restores the SVG handling that `withReact()` applied by default up to Nx 20.
//
// Nx 21+ no longer adds SVGR in `withReact()`, and the Nx 22 migration only rewrote configs that
// passed an explicit `svgr` option, so configs calling plain `withReact()` lost it. This keeps
// Nx 20's rule exactly: @svgr/webpack followed by file-loader, so an SVG import provides both a
// `ReactComponent` named export and a default export with the file's URL. Both forms are used,
// e.g. `export { default as Logo, ReactComponent as LogoComponent } from './logo.svg'`.
function withSvgr(svgrOptions = { svgo: false, titleProp: true, ref: true }) {
  return function configure(config) {
    // Nx also loads this config to infer targets for the project graph, with no module rules.
    // Nx 20 skipped its SVG setup outside a task in the same way.
    if (!process.env['NX_TASK_TARGET_PROJECT'] || !config.module?.rules) return config;

    // Stop existing rules from handling SVGs (https://github.com/nrwl/nx/issues/14383). Nx 22's
    // image rule matches png/jpg/svg together, so exclude .svg rather than dropping the rule.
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
