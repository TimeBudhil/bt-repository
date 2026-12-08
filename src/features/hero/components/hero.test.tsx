import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HERO_SELECTOR } from '@/features/header/lib/header-visibility'
import { Hero } from './hero'

const base = { name: 'Ada Lovelace', tagline: 'Writes programs.' }

describe('Hero', () => {
  it('carries the attribute the header hide rule looks for (R5.6)', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="" />)
    const attr = /^\[([\w-]+)\]$/.exec(HERO_SELECTOR)?.[1]
    expect(attr).toBeDefined()
    expect(html).toMatch(new RegExp(`<header[^>]*\\s${attr}(?=[\\s=>])`))
  })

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
  it('draws the status line in soft ink with no dot', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="Engines" />)
    expect(html).toMatch(/<p[^>]*class="[^"]*text-ink-soft[^"]*"[^>]*>Engines/)
    expect(html).not.toContain('bg-accent-decor')
    expect(html).not.toContain('<span')
  })
  it('omits the status line without a current focus', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="" />)
    expect(html).not.toContain('bg-accent-decor')
  })
})
