import { fixupConfigRules } from '@eslint/compat';
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import jsxA11yX from 'eslint-plugin-jsx-a11y-x';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import testingLibrary from 'eslint-plugin-testing-library';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import typeOnlyFileExtension from './eslint-rules/typeOnlyFileExtension.mjs';

export default defineConfig([
  { ignores: ['**/dist', '**/coverage', '**/eslint.config.mjs', '**/node_modules', '**/vite-env.d.ts'] },
  js.configs.recommended,
  // Type-aware rules (no-floating-promises, no-misused-promises, ...) need a TS project for every linted file.
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    // The lint rules themselves are plain scripts outside any TS project.
    files: ['**/*.mjs'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  // v7: includes the React Compiler rules (set-state-in-effect, purity, refs, static-components, ...).
  reactHooks.configs.flat.recommended,
  // eslint-plugin-react still calls functions ESLint 10 removed; the official adapter puts them back.
  ...fixupConfigRules([react.configs.flat.recommended, react.configs.flat['jsx-runtime']]),
  jsxA11yX.configs.recommended,
  prettier,
  {
    plugins: { 'react-refresh': reactRefresh },
    languageOptions: { globals: globals.browser },
    settings: { react: { version: 'detect' } },
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'react/prop-types': 'off',
      'react/display-name': 'off',
      'react/destructuring-assignment': 'error',
      'react/boolean-prop-naming': 'error',
      'react/jsx-max-depth': ['warn', { max: 3 }],
      'no-nested-ternary': 'error',
      '@typescript-eslint/naming-convention': ['error', { selector: 'typeLike', format: ['PascalCase'] }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
    },
  },
  {
    files: ['src/**/*.tsx'],
    ignores: ['**/*.test.tsx'],
    rules: {
      'max-lines': ['warn', { max: 120, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    files: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    plugins: { 'testing-library': testingLibrary },
    rules: {
      'testing-library/prefer-user-event': 'error',
      'testing-library/prefer-screen-queries': 'error',
      'testing-library/no-node-access': 'error',
      'testing-library/no-container': 'error',
    },
  },
  {
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.property.name='toMatchSnapshot']",
          message: 'No snapshot tests — they rot silently and get rubber-stamped instead of reviewed.',
        },
      ],
    },
  },
  {
    files: ['src/types/**/*.ts', 'src/**/types/*.ts'],
    plugins: { local: { rules: { 'type-only-file-extension': typeOnlyFileExtension } } },
    rules: { 'local/type-only-file-extension': 'error' },
  },
  {
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    rules: {
      'react/no-danger': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },
]);
