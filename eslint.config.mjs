import { createEslintConfig } from 'super-configs/eslint';

export default createEslintConfig({
  runtime: 'node',
  language: 'ts',
  typeChecked: true,
  testFramework: 'jest',
  ignores: ['dist/**', 'docs/**', 'coverage/**', 'node_modules/**'],
  overrides: [
    {
      files: ['src/domain/SnykAuditLog.ts', 'src/domain/SnykGroupsParams.ts'],
      rules: {
        '@typescript-eslint/no-empty-object-type': 'off',
      },
    },
    {
      files: [
        'src/resources/GroupResource.ts',
        'src/resources/OrgResource.ts',
        'src/resources/ProjectResource.ts',
      ],
      rules: {
        'no-restricted-syntax': 'off',
      },
    },
  ],
});
