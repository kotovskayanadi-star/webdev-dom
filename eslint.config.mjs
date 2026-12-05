import js from '@eslint/js';
import globals from 'globals';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
  {
    files: ['js/**/*.js'],
    languageOptions: {
      globals: globals.browser
    },
    rules: js.configs.recommended.rules
  },
  prettierRecommended
];
