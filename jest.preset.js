const nxPreset = require('@nx/jest/preset').default;

module.exports = {
  ...nxPreset,
  // Libraries without tests pass instead of failing with "No tests found".
  passWithNoTests: true,
};
