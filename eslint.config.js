// @ts-check
import js from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Architecture layers. A layer may only import the layers listed in its policy. */
const elements = [
  { type: 'app', pattern: 'src/app' },
  { type: 'api', pattern: 'src/api' },
  { type: 'mocks', pattern: 'src/mocks' },
  { type: 'theme', pattern: 'src/theme' },
  { type: 'primitive', pattern: 'src/ui/primitives/*', capture: ['name'] },
  { type: 'composite', pattern: 'src/ui/composites/*', capture: ['name'] },
  { type: 'feature', pattern: 'src/features/*', capture: ['name'] },
  { type: 'screen', pattern: 'src/screens/*', capture: ['name'] },
  { type: 'test-support', pattern: 'src/test' },
];

const allow = (from, to) => ({
  from: { element: { type: from } },
  allow: { to: { element: { types: to } } },
});

export default tseslint.config(
  {
    ignores: [
      'dist',
      'node_modules',
      'coverage',
      'playwright-report',
      'test-results',
      '.ladle/build',
      'src/api/generated',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    files: ['**/*.{ts,tsx,js}'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
      globals: { ...globals.browser },
    },
    plugins: { react, 'react-hooks': reactHooks },
    settings: { react: { version: '18.3' } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs['recommended-latest'].rules,
      // Styling comes only from theme tokens through CSS Modules: no inline style props.
      'react/forbid-dom-props': ['error', { forbid: ['style'] }],
      'react/forbid-component-props': ['error', { forbid: ['style'] }],
      // Network access goes through the typed API client in src/api only.
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: 'Use the typed API client and query hooks in src/api.' },
        { name: 'XMLHttpRequest', message: 'Use the typed API client and query hooks in src/api.' },
      ],
      'no-restricted-properties': [
        'error',
        { object: 'window', property: 'fetch', message: 'Use the typed API client in src/api.' },
        { object: 'globalThis', property: 'fetch', message: 'Use the typed API client in src/api.' },
        { object: 'self', property: 'fetch', message: 'Use the typed API client in src/api.' },
      ],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      // Props are typed by TypeScript.
      'react/prop-types': 'off',
    },
  },
  {
    files: ['src/api/**/*.{ts,tsx}'],
    rules: { 'no-restricted-globals': 'off', 'no-restricted-properties': 'off' },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'boundaries/elements': elements,
      'boundaries/files': [
        { category: 'test', pattern: '**/*.test.{ts,tsx}' },
        { category: 'test', pattern: '**/*.stories.tsx' },
      ],
      'import/resolver': { typescript: { alwaysTryTypes: true } },
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            allow('app', ['app', 'api', 'mocks', 'theme', 'primitive', 'composite', 'feature', 'screen']),
            allow('api', ['api']),
            allow('mocks', ['mocks', 'api', 'theme']),
            allow('theme', ['theme']),
            allow('primitive', ['primitive', 'theme']),
            allow('composite', ['composite', 'primitive', 'theme']),
            allow('feature', ['feature', 'composite', 'primitive', 'theme', 'api']),
            allow('screen', ['feature', 'composite', 'primitive', 'theme', 'api']),
            // A screen may import its own files, never another screen.
            {
              from: { element: { type: 'screen' } },
              allow: {
                to: { element: { type: 'screen', captured: { name: '{{ from.element.captured.name }}' } } },
              },
            },
            allow('test-support', ['test-support', 'api', 'mocks', 'theme', 'app']),
            // Tests and stories may use fixtures and test helpers.
            {
              from: { file: { categories: 'test' } },
              allow: { to: { element: { types: ['mocks', 'test-support', 'app'] } } },
            },
          ],
        },
      ],
    },
  },
  {
    files: ['*.config.{ts,js}', 'eslint.config.js', '**/*.mjs'],
    ...tseslint.configs.disableTypeChecked,
    languageOptions: {
      ...tseslint.configs.disableTypeChecked.languageOptions,
      globals: { ...globals.node },
    },
  },
  {
    files: ['e2e/**/*.ts', 'playwright.config.ts'],
    languageOptions: { globals: { ...globals.node } },
  },
);
