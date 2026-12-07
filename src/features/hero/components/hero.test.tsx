import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Hero } from './hero'

const base = { name: 'Ada Lovelace', tagline: 'Writes programs.' }

describe('Hero', () => {
  it('shows name, tagline and current focus, following the profile', () => {
    const a = renderToStaticMarkup(<Hero {...base} currentFocus="Engines" />)
    expect(a).toContain('<h1')
    expect(a).toContain('Ada Lovelace')
    expect(a).toContain('Writes programs.')
    expect(a).toContain('Engines')
    const b = renderToStaticMarkup(
      <Hero name="Grace" tagline="Compilers." currentFocus="COBOL" />,
    )
    expect(b).toContain('Grace')
    expect(b).toContain('Compilers.')
    expect(b).toContain('COBOL')
    expect(b).not.toContain('Ada Lovelace')
  })
  it('draws the status dot in the decorative accent and text in soft ink', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="Engines" />)
    expect(html).toMatch(/<span[^>]*class="[^"]*bg-accent-decor[^"]*"/)
    expect(html).toMatch(/<p[^>]*class="[^"]*text-ink-soft[^"]*"[^>]*><span/)
  })
  it('omits the status line without a current focus', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="" />)
    expect(html).not.toContain('bg-accent-decor')
  })
})
