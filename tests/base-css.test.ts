// N3.2: the phone Band's overhang must never make the page scroll sideways.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'

const css = readFileSync(join(root, 'src/styles/base.css'), 'utf8')

/** The declarations of the first rule whose selector is exactly `selector`. */
function ruleBody(selector: string) {
  return new RegExp(`^\\s*${selector}\\s*\\{([^}]*)\\}`, 'm').exec(css)?.[1]
}

describe('horizontal overflow (N3.2)', () => {
  it('clips on html as well as body, so body clips its own box instead of propagating to the viewport', () => {
    expect(ruleBody('html')).toMatch(/overflow-x:\s*clip/)
    expect(ruleBody('body')).toMatch(/overflow-x:\s*clip/)
  })
})

describe('first paint before React mounts (R10.8, D70)', () => {
  const tokens = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8')

  it('paints html with the --bg-top token, so Safari never shows a white canvas', () => {
    expect(ruleBody('html')).toMatch(/background:\s*var\(--bg-top\)/)
  })

  it('declares color-scheme light on :root and dark in the dark block', () => {
    expect(/^:root\s*\{[^}]*color-scheme:\s*light/m.test(tokens)).toBe(true)
    expect(
      /:root\[data-theme='dark'\]\s*\{[^}]*color-scheme:\s*dark/.test(tokens),
    ).toBe(true)
  })
})
