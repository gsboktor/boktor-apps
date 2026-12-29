// oxlint-disable-next-line no-var -- a property of globalThis must be declared with var
var __TEARDOWN_MESSAGE__: string;

module.exports = async function () {
  console.log('\nSetting up...\n');

  globalThis.__TEARDOWN_MESSAGE__ = '\nTearing down...\n';
};
