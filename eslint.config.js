import eslint from '@eslint/js';
import markdown from '@eslint/markdown';
import prettier from 'eslint-config-prettier';
import { configs as ymlConfigs } from 'eslint-plugin-yml';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import { fileURLToPath } from 'node:url';

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url));

export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  eslint.configs.all,
  {
    extends: [markdown.configs.recommended, markdown.configs.processor],
    files: ['**/*.md'],
    language: 'markdown/gfm',
  },
  {
    extends: [ymlConfigs.standard, ymlConfigs.prettier],
    files: ['**/*.yaml', '**/*.yml'],
  },
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      globals: { ...globals.browser },
    },
    rules: {
      'init-declarations': 'off',
      'max-lines': ['error', { max: 130, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 24, skipBlankLines: true, skipComments: true }],
      'max-statements': ['error', { max: 35 }],
      'no-magic-numbers': ['error', { ignore: [-1, 0, 1, 2] }],
      'no-plusplus': 'off',
      'no-ternary': 'off',
      'one-var': 'off',
      'sort-imports': 'off',
    },
  },
  {
    files: ['**/*.test.*', '*.config.@(js|ts)'],
    rules: {
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'no-magic-numbers': 'off',
      'no-undefined': 'off',
    },
  },
  prettier,
]);
