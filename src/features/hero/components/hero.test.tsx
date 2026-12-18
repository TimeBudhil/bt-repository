import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HERO_SELECTOR } from '@/lib/hero-selector'
import { ContactMeButton } from './contact-me-button'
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

describe('Hero Contact me button (R12.3)', () => {
  it('has a button named "Contact me" in the shared glass, under the status line', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="Engines" />)
    expect(html).toMatch(/<button[^>]*type="button"[^>]*>Contact me/)
    expect(html.indexOf('Engines')).toBeLessThan(html.indexOf('Contact me'))
    expect(html).toMatch(/<button[^>]*class="[^"]*text-ink-strong/)
  })
  it('still shows the button without a status line', () => {
    const html = renderToStaticMarkup(<Hero {...base} currentFocus="" />)
    expect(html).toContain('Contact me')
  })
})

describe('Contact me button (R12.2, R12.3)', () => {
  const html = renderToStaticMarkup(<ContactMeButton />)
  it('uses liquid glass in the default light theme', () => {
    expect(html).toMatch(/<div[^>]*data-glass="liquid"/)
  })
  it('holds no arrow or icon', () => {
    expect(html).toMatch(/<button[^>]*>Contact me<\/button>/)
    expect(html).not.toMatch(/→|↗|<svg/)
  })
})
