import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SiteHeader } from './site-header'

const items = [
  { id: 'about', href: '/#about', label: 'About' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
]

describe('Nav dot markup', () => {
  const html = renderToStaticMarkup(<SiteHeader items={items} monogram="JD" />)
  it('renders one decorative dot inside the pill nav', () => {
    const nav = html.match(/<nav[^>]*aria-label="Sections"[\s\S]*?<\/nav>/)?.[0]
    expect(nav).toMatch(
      /<span(?=[^>]*class="nav-dot")(?=[^>]*aria-hidden="true")/,
    )
  })
})
