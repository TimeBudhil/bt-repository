// R12.1, D6: the Band's opacity, overhang and fades are tokens, used by base.css.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'

const read = (rel: string) => readFileSync(join(root, rel), 'utf8')

describe('Band tokens (D6)', () => {
  it('defines opacity, overhang and fade sizes in the tokens file', () => {
    const tokens = read('src/styles/tokens.css')
    for (const decl of [
      '--band-opacity: 0.5',
      '--band-overhang: 8rem',
      '--band-overhang-phone: 0.75rem',
      '--band-fade-x: 4rem',
      '--band-fade-x-phone: 0.75rem',
      '--band-fade-y: 5rem',
    ]) {
      expect(tokens).toContain(decl)
    }
  })

  it('draws the layer from those tokens, not literals', () => {
    const css = read('src/styles/base.css')
    for (const name of [
      '--band-opacity',
      '--band-fade-y',
      '--band-fade-x',
      '--band-overhang',
      '--bg-top',
    ]) {
      expect(css).toContain(`var(${name})`)
    }
  })
})
