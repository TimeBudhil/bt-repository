// R11.1, R11.2, N1.4: seam is the token/CSS source, the committed font files
// and the built index.html.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'
import { buildTo } from './helpers/build.ts'

const read = (rel: string) => readFileSync(join(root, rel), 'utf8')
const tokens = read('src/styles/tokens.css')
const base = read('src/styles/base.css')

describe('Newsreader typography', () => {
  it('commits the roman and italic Latin variable woff2 files at a fixed public path', () => {
    for (const f of ['normal', 'italic']) {
      expect(
        existsSync(join(root, `public/fonts/newsreader-latin-opsz-${f}.woff2`)),
      ).toBe(true)
    }
  })

  it('declares both faces with swap and the opsz and wght axes', () => {
    const faces = [...base.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(
      (m) => m[1],
    )
    expect(faces).toHaveLength(2)
    for (const face of faces) {
      expect(face).toContain("font-family: 'Newsreader'")
      expect(face).toContain('font-display: swap')
      expect(face).toContain('font-weight: 200 800')
    }
    expect(faces.some((f) => f.includes('font-style: italic'))).toBe(true)
    expect(faces.some((f) => f.includes('font-style: normal'))).toBe(true)
  })

  it('uses Newsreader with a Georgia fallback for the page text', () => {
    expect(tokens).toMatch(/--font-body:\s*'Newsreader', Georgia, serif;/)
    expect(tokens).not.toContain('--font-sans-stack')
    expect(tokens).toContain('font-family: var(--font-body)')
  })

  it('computes body text and section labels to 1.1875rem, with D66 sizes elsewhere (R11.3)', () => {
    const size = (n: string) =>
      tokens.match(new RegExp(`--text-${n}:\\s*([\\d.]+)rem;`))?.[1]
    expect(size('body')).toBe('1.1875')
    expect(size('title')).toBe('1.1875')
    expect(size('section-label')).toBe('1.1875')
    expect(size('name')).toBe('4.25')
    expect(size('tagline')).toBe('1.3125')
    expect(size('project-title')).toBe('1.3125')
    expect(size('row')).toBe('1.0625')
    expect(size('meta')).toBe('0.9375')
    expect(size('label')).toBe('0.9375')
    expect(size('contact-me')).toBe('1')
  })

  it('puts the section label four 0.0625rem steps over the label size', () => {
    const rem = (n: string) =>
      Number(tokens.match(new RegExp(`--text-${n}:\\s*([\\d.]+)rem;`))?.[1])
    expect(rem('section-label') - rem('label')).toBeCloseTo(4 * 0.0625)
    expect(read('src/components/rail.tsx')).toMatch(/text-section-label/)
  })

  it('sets the name and project titles at their D66 size, with display weight 500 and -0.015em tracking', () => {
    expect(tokens).toMatch(/--text-name:\s*4\.25rem;/)
    expect(tokens).toMatch(/--text-project-title:\s*1\.3125rem;/)
    expect(tokens).toMatch(/--font-weight-display:\s*500;/)
    expect(tokens).toMatch(/--tracking-display:\s*-0\.015em;/)
    expect(read('src/features/hero/components/hero.tsx')).toMatch(
      /font-display[^"]*tracking-display|tracking-display[^"]*font-display/,
    )
    expect(
      read('src/features/projects/components/projects-section.tsx'),
    ).toMatch(/text-project-title/)
  })

  it('sets quotes in italic', () => {
    expect(
      read('src/features/endorsements/components/kind-words-section.tsx'),
    ).toMatch(/<blockquote className="[^"]*\bitalic\b/)
  })

  it('builds with the woff2 files in the output and a preload for the roman file in index.html', () => {
    const outDir = buildTo('bt-build-')
    for (const f of ['normal', 'italic']) {
      expect(
        existsSync(join(outDir, `fonts/newsreader-latin-opsz-${f}.woff2`)),
      ).toBe(true)
    }
    const html = readFileSync(join(outDir, 'index.html'), 'utf8')
    expect(html).toMatch(
      /<link[^>]*rel="preload"[^>]*href="\/fonts\/newsreader-latin-opsz-normal\.woff2"[^>]*>/,
    )
    expect(html).toMatch(
      /<link[^>]*as="font"[^>]*type="font\/woff2"[^>]*crossorigin/,
    )
    expect(html).not.toMatch(/fonts\.(googleapis|gstatic)\.com/)
  })
})
