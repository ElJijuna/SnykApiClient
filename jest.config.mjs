import jestConfig from 'super-configs/jest';

export default {
  ...jestConfig,
  transform: {
    '^.+\\.tsx?$': ['ts-jest'],
  },
  testMatch: ['**/tests/**/*.test.ts'],
  collectCoverageFrom: ['src/**/*.ts'],
};
