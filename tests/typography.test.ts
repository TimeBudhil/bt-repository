// R11.1, R11.2, N1.4: seam is the token/CSS source, the committed font files
// and the built index.html.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'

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

  it('sets the name 1.1x larger, with display weight 500 and -0.015em tracking', () => {
    expect(tokens).toMatch(/--text-name:\s*4\.125rem;/)
    expect(tokens).toMatch(/--text-project-title:\s*1\.2375rem;/)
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
    const outDir = mkdtempSync(join(tmpdir(), 'bt-build-'))
    const run = spawnSync(
      'npx',
      ['vite', 'build', '--bypass-lock', '--outDir', outDir, '--emptyOutDir'],
      { cwd: root, encoding: 'utf8' },
    )
    expect(run.status, run.stderr + run.stdout).toBe(0)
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
