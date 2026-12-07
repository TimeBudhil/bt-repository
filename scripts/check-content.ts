// Validates content before it reaches the browser. Ported from the first
// portfolio's check-thoughts: once the thoughts loader exists it is run
// through Vite and its error (naming file and field) fails the check. With no
// content yet there is nothing to validate and the check passes.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { runnerImport } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const LOADER = 'src/features/thoughts/lib/load-thoughts.ts'

type LoadThoughtsModule = { getThoughts: () => { list: unknown[] } }

/** Loads and validates every thought; returns how many (0 with no loader yet). */
export async function checkContent(): Promise<number> {
  if (!existsSync(`${root}${LOADER}`)) return 0
  const { module } = await runnerImport<LoadThoughtsModule>(`/${LOADER}`, {
    root,
    configFile: false,
    logLevel: 'error',
    resolve: { alias: { '@': `${root}src` } },
  })
  return module.getThoughts().list.length
}

if (import.meta.main) {
  try {
    await checkContent()
  } catch (error) {
    console.error((error as Error).message)
    process.exit(1)
  }
}
