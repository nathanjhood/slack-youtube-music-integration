/// @ts-check

/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  trailingComma: 'es5',
  tabWidth: 2,
  semi: true,
  singleQuote: true,
  overrides: [
    {
      files: ['*.html'],
      options: {
        tabWidth: 4,
      },
    },
    {
      files: ['*.css'],
      options: {
        tabWidth: 4,
      },
    },
    {
      files: '**/*.json',
      options: { parser: 'json' },
    },
  ],
  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  importOrder: [
    '<TYPES>^[vite]',
    'vite',
    '<TYPES>^[vitest]',
    'vitest',
    '',
    '<TYPES>^[(node:)]',
    '<TYPES>',
    '<TYPES>^[.]',
    '<TYPES>^(@|\\.{1,2})/(.*)$',
    '',
    '<BUILTIN_MODULES>',
    '<THIRD_PARTY_MODULES>',
    '^#.+',
    '^[.]',
    '^(@|\\.{1,2})/(.*)$',
    '^(?!.*[.]css$)[./].*$',
    '.css$',
  ],
  importOrderParserPlugins: ['typescript'],
  importOrderTypeScriptVersion: '5.9.3',
  importOrderCaseSensitive: true,
};

export default config;
