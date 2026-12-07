// Validates content before it reaches the browser. Ported from the first
// portfolio's check-thoughts: once the thoughts loader exists it is run
// through Vite and its error (naming file and field) fails the check. With no
// content yet there is nothing to validate and the check passes.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { runnerImport } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const THOUGHTS_LOADER = 'src/features/thoughts/lib/load-thought-bodies.ts'
const CONTACT_LOADER = 'src/features/contact/lib/load-contact.ts'
const PROFILE_LOADER = 'src/features/about/lib/load-profile.ts'

async function load<T>(loader: string): Promise<T | undefined> {
  if (!existsSync(`${root}${loader}`)) return undefined
  const { module } = await runnerImport<T>(`/${loader}`, {
    root,
    configFile: false,
    logLevel: 'error',
    resolve: { alias: { '@': `${root}src` } },
  })
  return module
}

/** Loads and validates all content; throws naming file and bad fields. */
export async function checkContent(): Promise<void> {
  const profile = await load<{ getProfile: () => unknown }>(PROFILE_LOADER)
  profile?.getProfile()
  const contact = await load<{ getContact: () => unknown }>(CONTACT_LOADER)
  contact?.getContact()
  const thoughts = await load<{ getThoughts: () => unknown }>(THOUGHTS_LOADER)
  thoughts?.getThoughts()
}

if (import.meta.main) {
  try {
    await checkContent()
  } catch (error) {
    console.error((error as Error).message)
    process.exit(1)
  }
}
