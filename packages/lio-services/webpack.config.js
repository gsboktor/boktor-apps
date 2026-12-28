const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');

module.exports = {
  // Nx 22 removed deleteOutputPath; clean the output folder before each build.
  output: { clean: true },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      outputHashing: 'none',
    }),
  ],
};
