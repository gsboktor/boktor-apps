module.exports = {
  displayName: 'boktor-portfolio-infra',
  preset: '../../jest.preset.js',
  passWithNoTests: true,
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../coverage/apps/boktor-portfolio-infra',
};
