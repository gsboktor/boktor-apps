module.exports = {
  displayName: 'libs/boktor-portfolio/ui/components',
  preset: '../../../../jest.preset.js',
  passWithNoTests: true,
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest',
    '^.+\\.[tj]sx?$': ['babel-jest', { presets: ['@nx/react/babel'] }],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../../../coverage/libs/boktor-portfolio/ui/components',
};
