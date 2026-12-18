import { existsSync, readdirSync } from 'node:fs'
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import importX from 'eslint-plugin-import-x'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import checkFile from 'eslint-plugin-check-file'
import { defineConfig, globalIgnores } from 'eslint/config'

// bulletproof-react layers. Every folder in src/features is a feature, so a
// new feature gets its no-cross-feature-imports zone without editing this file.
const FEATURES_DIR = new URL('./src/features', import.meta.url)
const FEATURES = (
  existsSync(FEATURES_DIR)
    ? readdirSync(FEATURES_DIR, { withFileTypes: true })
    : []
)
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
const SHARED_LAYERS = [
  'components',
  'config',
  'content',
  'hooks',
  'lib',
  'types',
  'utils',
]

const importZones = [
  // Features never import from each other; composition happens in app.
  ...FEATURES.map((feature) => ({
    target: `./src/features/${feature}`,
    from: './src/features',
    except: [`./${feature}`],
    message:
      'Features must not import other features. Compose them in src/app.',
  })),
  // Features can't import the app layer.
  {
    target: './src/features',
    from: './src/app',
    message: 'Features must not import from src/app.',
  },
  // Shared layers can't import features or app.
  ...SHARED_LAYERS.map((layer) => ({
    target: `./src/${layer}`,
    from: ['./src/features', './src/app'],
    message: 'Shared layers must not import from features or app.',
  })),
]

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // CloudFront Function source: a plain script (JS 2.0 runtime) whose
    // top-level `handler` is called by CloudFront, not exported.
    files: ['infra/**/*.js'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: {},
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'import-x': importX, 'check-file': checkFile },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({ project: './tsconfig.app.json' }),
      ],
    },
    rules: {
      'import-x/no-restricted-paths': ['error', { zones: importZones }],
      // Relative imports only within one folder (`./sibling`); any `..` or
      // `./sub/x` uses `@/`.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.\\.(/|$)|^\\./.*/',
              message:
                "Cross-folder imports use the '@/' alias (e.g. '@/features/x/lib/y').",
            },
          ],
        },
      ],
      'check-file/filename-naming-convention': [
        'error',
        { 'src/**/*.{ts,tsx}': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true },
      ],
      'check-file/folder-naming-convention': [
        'error',
        { 'src/**/': 'KEBAB_CASE' },
      ],
    },
  },
  {
    // A project's `page.tsx` is content that is built from the project blocks
    // (features) and its own `./images/`, so it may import both.
    files: ['src/content/projects/*/page.tsx'],
    rules: {
      'import-x/no-restricted-paths': 'off',
      'no-restricted-imports': 'off',
    },
  },
  {
    // No barrel index files inside features.
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'check-file/no-index': 'error',
    },
  },
])
