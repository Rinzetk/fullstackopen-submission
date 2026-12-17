import globals from 'globals'
import js from '@eslint/js'
import stylisticJs from '@stylistic/eslint-plugin'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs'
    }
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: globals.node
    }
  },
  { plugins: {
    '@stylistic/js': stylisticJs
  },
  rules: {
    '@stylistic/js/indent': ['error', 2], // indent with 2 spaces
    '@stylistic/js/linebreak-style': ['error', 'unix'], // line endings must be LF (\n), not Windows CRLF (\r\n)
    '@stylistic/js/quotes': ['error', 'single'], // strings use 'single' quotes, not "double"
    '@stylistic/js/semi': ['error', 'never'], // no semicolons at the end of statements
    eqeqeq: 'error', // use === and !== instead of == and !=
    'no-trailing-spaces': 'error', // no spaces or tabs at the end of a line
    'object-curly-spacing': ['error', 'always'], // spaces inside braces: { a: 1 } not {a: 1}
    'arrow-spacing': ['error', { before: true, after: true }], // spaces around arrows: (a) => a not (a)=>a
    'no-console': 'off', // allow console.log and friends
  },
  },
  {
    ignores: ['dist/**'],
  },
])
