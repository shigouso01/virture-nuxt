import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  [
    {
      files: ['**/*.vue'],
      rules: {
        'no-console': 'warn',
        'vue/multi-word-component-names': 'error',
      },
    },
    {
      files: ['**/pages/**', '**/layouts/**'],
      rules: {
        'vue/multi-word-component-names': 'off',
      },
    },
  ],
);
