import js from '@eslint/js'
import prettier from 'eslint-config-prettier/flat'
import vue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default [
  { ignores: ['.nuxt/**', '.output/**', 'dist/**', 'coverage/**', '.claude/worktrees/**'] },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    // Nuxt supplies auto-imports through the generated TypeScript declarations.
    rules: { 'no-undef': 'off' },
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
  prettier,
]
