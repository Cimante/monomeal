import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['dist', 'server/**'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,js,tsx,jsx}'],

    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser
    }
  },
  ...pluginVue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parser: pluginVue.parser,
      parserOptions: {
        parser: tseslint.parser, // Для TypeScript внутри <script lang="ts">
        sourceType: 'module'
      }
    }
  }
);
