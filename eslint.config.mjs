import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      'no-console': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-useless-assignment': 'warn',
      'no-empty-pattern': 'off',
    },
  },
  {
    ignores: [
      'node_modules/',
      'coverage/',
      'dist/',
      'playwright-report*/',
      'test-results*/',
      'allure-report/',
      'allure-results/',
      'blob-report/',
      'all-blob-reports/',
      'scripts/',
    ],
  },
);