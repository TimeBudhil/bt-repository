// R10.5, R4.2, N2.6, D65: seam is pure functions over the tokens file text.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'
import { contrastRatio } from '../src/lib/contrast.ts'

const css = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8')

function declarations(block: string) {
  const out: Record<string, string> = {}
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim()
  }
  return out
}

const lightBlock = /^:root\s*\{([^}]*)\}/m.exec(css)?.[1] ?? ''
const darkBlocks = [
  ...css.matchAll(/\[data-theme='dark'\]\s*\{([^}]*)\}/g),
].map((m) => m[1])
const light = declarations(lightBlock)
const dark = declarations(darkBlocks.join('\n'))

describe('dark token block (R10.5, D65)', () => {
  it('is exactly one [data-theme=dark] block', () => {
    expect(darkBlocks).toHaveLength(1)
  })

  it('holds the P1a dusk page, blobs, accent, spill and glass values', () => {
    expect(dark).toMatchObject({
      '--bg-top': '#121a33',
      '--bg-mid': '#1f2147',
      '--bg-bottom': '#3b2547',
      '--blob-terracotta': '#ff7aa8',
      '--blob-gold': '#ffb89a',
      '--blob-sunset': '#a78bfa',
      '--blob-sand': '#5b2a8a',
      '--blob-opacity': '0.42',
      '--accent': '#f7c9b0',
      '--accent-decor': '#e07aa0',
      '--spill': '#c0518f',
      '--glass-light': '#4a3a7a',
    })
  })

  it('overrides the nav, contact hover, band and grain tokens', () => {
    for (const name of [
      '--nav-active',
      '--nav-hover',
      '--contact-hover-tint',
      '--contact-hover-bright',
      '--band-opacity',
      '--grain-opacity',
    ]) {
      expect(dark[name], name).toBeDefined()
    }
  })

  it('only overrides tokens that exist in light, so every one is themed', () => {
    const extra = Object.keys(dark).filter((n) => !(n in light))
    expect(extra).toEqual([])
  })
})

describe('blob blend token (R10.5)', () => {
  it('is normal in light and the P1a screen blend in dark', () => {
    expect(light['--blob-blend']).toBe('normal')
    expect(dark['--blob-blend']).toBe('screen')
  })
})

describe('dark contrast (N2.6)', () => {
  it('every dark text token reaches 4.5:1 on each dark background token', () => {
    const failures: string[] = []
    for (const t of [
      '--ink-strong',
      '--ink',
      '--ink-soft',
      '--ink-muted',
      '--accent',
    ]) {
      for (const bg of ['--bg-top', '--bg-mid', '--bg-bottom']) {
        const ratio = contrastRatio(dark[t], dark[bg])
        if (ratio < 4.5) failures.push(`${t} on ${bg}: ${ratio.toFixed(2)}`)
      }
    }
    expect(failures).toEqual([])
  })
})
