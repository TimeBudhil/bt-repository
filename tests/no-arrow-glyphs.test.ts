// R13.8, D62: arrows are inline SVGs, never text glyphs, in src components and CSS.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { root } from '../scripts/import-from-src.ts'

const ARROWS = /[←-⇿⟵-⟿⤀-⥿⬀-⯿➔➜➞]/

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    if (e.isDirectory()) return files(p)
    return /\.(tsx|css)$/.test(e.name) && !/\.test\./.test(e.name) ? [p] : []
  })
}

describe('arrow glyph scan', () => {
  it('finds no arrow character in src components or CSS, comments included', () => {
    const hits = files(join(root, 'src')).filter((f) =>
      ARROWS.test(readFileSync(f, 'utf8')),
    )
    expect(hits).toEqual([])
  })
})
