// R17.3, D57: SiteLink behaves like a Markdown site or external link.
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SiteLink } from './site-link'

const link = (html: string) => /<a [^>]*>[\s\S]*?<\/a>/.exec(html)?.[0] ?? ''

describe('SiteLink', () => {
  const site = (to: string) =>
    renderToStaticMarkup(
      <MemoryRouter>
        <SiteLink to={to}>text</SiteLink>
      </MemoryRouter>,
    )

  it('matches an internal link', () => {
    const a = link(site('/projects/nexpath'))
    expect(a).toContain('href="/projects/nexpath"')
    expect(a).not.toContain('target')
  })

  it('matches an external link', () => {
    const a = link(site('https://example.com'))
    expect(a).toContain('target="_blank"')
    expect(a).toContain('rel="noreferrer"')
    expect(a).toContain('<svg')
  })
})
