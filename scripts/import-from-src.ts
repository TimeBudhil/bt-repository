// Imports a module from `src/` in Node through Vite, so `@/` imports and
// `import.meta.glob` work outside the app build. Used by the content check and
// the thought-meta plugin.
import { fileURLToPath } from 'node:url'
import { runnerImport } from 'vite'

export const root = fileURLToPath(new URL('..', import.meta.url))

/** `path` is relative to the repo root, e.g. `src/lib/parse-content.ts`. */
export async function importFromSrc<T>(path: string): Promise<T> {
  const { module } = await runnerImport<T>(`/${path}`, {
    root,
    configFile: false,
    logLevel: 'error',
    resolve: { alias: { '@': `${root}src` } },
  })
  return module
}
