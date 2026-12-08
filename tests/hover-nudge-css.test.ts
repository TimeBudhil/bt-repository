// R13.1, R13.7: hover slides live only inside a no-preference motion query.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { root } from '../scripts/import-from-src.ts'

const css = readFileSync(join(root, 'src/styles/base.css'), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
)

describe('hover nudge CSS', () => {
  it('keeps every nudge rule inside a no-preference motion query', () => {
    const outside = css.replace(
      /@media \(prefers-reduced-motion: no-preference\)\s*\{[\s\S]*?\n\}\n/g,
      '',
    )
    expect(outside).not.toMatch(/nudge/)
    expect(css).toMatch(/prefers-reduced-motion: no-preference[\s\S]*nudge/)
  })
})
