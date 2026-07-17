import next from '@tupside/eslint-config/next.js';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: [
      'next-env.d.ts',
      'eslint.config.mjs',
      'postcss.config.mjs',
      '.next/**',
    ],
  },
  ...next,
];
