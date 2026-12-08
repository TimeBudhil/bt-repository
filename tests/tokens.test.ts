// R4.1, R4.2, N2.1: seam is pure functions over the tokens file and source text.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'
import { contrastRatio } from '../src/lib/contrast.ts'

import { findColourLiterals } from './colour-scan.ts'
import { findLengthLiterals } from './length-scan.ts'

const tokensRel = 'src/styles/tokens.css'
const tokensCss = readFileSync(join(root, tokensRel), 'utf8')

function rootTokens(css: string) {
  const block = /:root\s*\{([^}]*)\}/.exec(css)?.[1] ?? ''
  const out: Record<string, string> = {}
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim()
  }
  return out
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) return sourceFiles(p)
    return /\.(tsx?|css|html)$/.test(name) ? [p] : []
  })
}

/**
 * Hits that are not palette colours, by file. Keep this list short and say
 * why: anything here bypasses the token rule.
 */
const NOT_PALETTE: Record<string, { hit: string; why: string }> = {}

describe('colour literal scan (R4.1)', () => {
  it('finds none in src outside the tokens file', () => {
    const hits = [...sourceFiles(join(root, 'src')), join(root, 'index.html')]
      .map((f) => relative(root, f))
      .filter((rel) => rel !== tokensRel)
      .flatMap((rel) =>
        findColourLiterals(readFileSync(join(root, rel), 'utf8'))
          .filter((hit) => NOT_PALETTE[rel]?.hit !== hit)
          .map((hit) => `${rel}: ${hit}`),
      )
    expect(hits).toEqual([])
  })

  it('flags a hex colour added to a component', () => {
    const tsx = 'export const A = () => <div style={{ color: "#abc" }} />'
    expect(findColourLiterals(tsx)).toEqual(['#abc'])
  })

  it('flags 6/8-digit hex and rgb()/hsl() functions', () => {
    const css =
      'a{color:#3b2a1e}b{background:rgba(0,0,0,0.1)}c{color:hsl(1 2% 3%)}'
    expect(findColourLiterals(css)).toHaveLength(3)
  })

  it('flags CSS color() functions', () => {
    expect(findColourLiterals('stop-color="color(srgb 1 0 0)"')).toEqual([
      'color(',
    ])
  })

  it('ignores var() uses, anchors and non-colour text', () => {
    expect(
      findColourLiterals('<a href="/#contact" className="text-ink">x</a>'),
    ).toEqual([])
  })
})

describe('length literal scan (R4.1, D6)', () => {
  it('finds no raw lengths or arbitrary numbers in src outside the tokens file', () => {
    const hits = sourceFiles(join(root, 'src'))
      .map((f) => relative(root, f))
      .filter((rel) => rel !== tokensRel && !rel.includes('.test.'))
      .flatMap((rel) =>
        findLengthLiterals(readFileSync(join(root, rel), 'utf8')).map(
          (hit) => `${rel}: ${hit}`,
        ),
      )
    expect(hits).toEqual([])
  })

  it('flags rem/px/vw lengths and bare arbitrary values', () => {
    expect(
      findLengthLiterals(
        'a{margin:5rem auto}b{top:-8vw;width:80px} <p className="leading-[1.6]">',
      ),
    ).toEqual(['5rem', '8vw', '80px', '-[1.6]'])
  })

  it('ignores comments, zero lengths and array indexes', () => {
    expect(
      findLengthLiterals(
        "/* from 768px */ // 2rem\nconst m = '-45% 0px'; const a = list[1]",
      ),
    ).toEqual([])
  })

  it('ignores token utilities, var() and unitless numbers', () => {
    expect(
      findLengthLiterals(
        '<p className="mt-4 py-section top-header-clear md:grid-cols-[var(--size-rail)_1fr]" style={{ opacity: 0.7 }}>',
      ),
    ).toEqual([])
  })
})

describe('token file', () => {
  const tokens = rootTokens(tokensCss)

  it('defines the VISUAL-IDENTITY colour tokens on :root', () => {
    expect(tokens['--bg-top']).toBe('#f4ebdc')
    expect(tokens['--bg-mid']).toBe('#efe1cb')
    expect(tokens['--bg-bottom']).toBe('#ead6bb')
    expect(tokens['--ink-strong']).toBe('#3b2a1e')
    expect(tokens['--accent']).toBe('#87492a')
    expect(tokens['--blob-terracotta']).toBe('#f07533')
    expect(tokens['--blob-gold']).toBe('#f7b05f')
    expect(tokens['--blob-sunset']).toBe('#f9d796')
    expect(tokens['--blob-sand']).toBe('#edd3b0')
    expect(tokens['--blob-blur']).toBe('65px')
    expect(tokens['--blob-opacity']).toBe('0.6')
  })

  it('backs the numeric spacing scale (mt-4, gap-1, ...) with a token', () => {
    const theme = /@theme inline\s*\{([^}]*)\}/.exec(tokensCss)?.[1] ?? ''
    expect(theme).toContain('--spacing: var(--space-unit)')
    expect(tokens['--space-unit']).toBe('0.25rem')
  })

  it('maps every token into @theme via var() so theme blocks recolour it (R4.2)', () => {
    const theme = /@theme inline\s*\{([^}]*)\}/.exec(tokensCss)?.[1] ?? ''
    expect(theme).toContain('--color-ink-strong: var(--ink-strong)')
    expect(theme).toContain('--font-sans: var(--font-body)')
    const literals = theme
      .split('\n')
      .filter((l) => l.includes('--color-') && !l.includes('var(--'))
    expect(literals).toEqual([])
  })

  // :root holds the primitives under their own names (--ink, --space-*);
  // @theme maps each into a Tailwind namespace by reading it with var()
  // (--color-ink: var(--ink)). A primitive no @theme line reads is a token
  // only raw CSS can use.
  it('reads every :root token from @theme (GLOSSARY: Token)', () => {
    const theme = /@theme inline\s*\{([^}]*)\}/.exec(tokensCss)?.[1] ?? ''
    const read = new Set(
      [...theme.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]),
    )
    const unmapped = Object.keys(tokens).filter((name) => !read.has(name))
    expect(unmapped).toEqual([])
  })
})

describe('motion tokens', () => {
  const tokens = rootTokens(tokensCss)

  it('the Click ring is gone within 600ms (R13.4)', () => {
    expect(parseInt(tokens['--duration-ring'], 10)).toBeLessThanOrEqual(600)
  })

  it('base.css and the header hook use no raw durations or easing curves (D6)', () => {
    const files = [
      'src/styles/base.css',
      'src/features/header/hooks/use-header-visibility.ts',
    ]
    const hits = files.flatMap((f) =>
      [
        ...readFileSync(join(root, f), 'utf8').matchAll(
          /\d+ms|cubic-bezier\(/g,
        ),
      ].map((m) => `${f}: ${m[0]}`),
    )
    expect(hits).toEqual([])
  })
})

describe('contrast (N2.1)', () => {
  it('matches a known worked example', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1)
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.48, 1)
  })

  it('every text token reaches 4.5:1 on all three background tones', () => {
    const tokens = rootTokens(tokensCss)
    const textTokens = [
      '--ink-strong',
      '--ink',
      '--ink-soft',
      '--ink-muted',
      '--accent',
    ]
    const failures: string[] = []
    for (const t of textTokens) {
      for (const bg of ['--bg-top', '--bg-mid', '--bg-bottom']) {
        const ratio = contrastRatio(tokens[t], tokens[bg])
        if (ratio < 4.5) failures.push(`${t} on ${bg}: ${ratio.toFixed(2)}`)
      }
    }
    expect(failures).toEqual([])
  })
})
