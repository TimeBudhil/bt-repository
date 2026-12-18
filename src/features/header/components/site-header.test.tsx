import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SiteHeader } from './site-header'

const items = [
  { id: 'about', href: '/#about', label: 'About' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
]
const html = renderToStaticMarkup(<SiteHeader items={items} monogram="JD" />)
const dialog = html.match(/<dialog[\s\S]*?<\/dialog>/)?.[0] ?? ''

describe('SiteHeader menu', () => {
  it('shows a menu button only below 640px', () => {
    const button = html.match(/<button[^>]*aria-haspopup="dialog"[^>]*>/)?.[0]
    expect(button).toBeDefined()
    expect(button).toContain('sm:hidden')
  })

  it('shows the link row in the pill only from 640px up', () => {
    expect(html).toMatch(/<nav[^>]*class="[^"]*\bhidden\b[^"]*\bsm:flex\b/)
  })

  it('holds every nav link in a closed dialog sheet', () => {
    expect(dialog).not.toBe('')
    expect(dialog).not.toContain(' open')
    expect(dialog).toContain('href="/#about"')
    expect(dialog).toContain('href="/#contact"')
  })

  it('gives the sheet a labelled close button', () => {
    expect(dialog).toMatch(/<button[^>]*aria-label="Close menu"/)
  })
})

describe('SiteHeader hide on scroll', () => {
  it('renders shown at first, ready to slide away', () => {
    expect(html).toMatch(/<header[^>]*class="[^"]*\bsite-header\b/)
    expect(html).not.toMatch(/<header[^>]*data-hidden/)
  })
})

describe('SiteHeader pill (R12.2)', () => {
  it('uses liquid glass in the default light theme', () => {
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? ''
    expect(header).toMatch(/<div[^>]*data-glass="liquid"/)
  })
})
