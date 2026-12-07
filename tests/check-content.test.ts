// R3.2: the content check runs a loader for every content file, so an invalid
// file anywhere in src/content fails `npm run check` and `npm run build`.
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import { CONTENT_LOADERS } from '../scripts/check-content.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

describe('content check (R3.2)', () => {
  it('has a loader for every file and folder in src/content', () => {
    const content = readdirSync(join(root, 'src/content'), {
      withFileTypes: true,
    }).map((entry) =>
      entry.isDirectory()
        ? `src/content/${entry.name}/`
        : `src/content/${entry.name}`,
    )
    expect(Object.keys(CONTENT_LOADERS).sort()).toEqual(content.sort())
  })

  it.each(Object.entries(CONTENT_LOADERS))(
    '%s: its loader exports the getter the check calls',
    async (_file, { loader, getter }) => {
      const module = (await import(join(root, loader))) as Record<
        string,
        unknown
      >
      expect(typeof module[getter]).toBe('function')
      expect(() => (module[getter] as () => unknown)()).not.toThrow()
    },
  )
})
