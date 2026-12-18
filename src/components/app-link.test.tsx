// R17.1-R17.3, D57: seam is the rendered link, from Markdown and from SiteLink.
import { renderToStaticMarkup } from 'react-dom/server'
import Markdown from 'react-markdown'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { markdownComponents } from './markdown-components'

const md = (body: string) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <Markdown components={markdownComponents}>{body}</Markdown>
    </MemoryRouter>,
  )

const link = (html: string) => /<a [^>]*>[\s\S]*?<\/a>/.exec(html)?.[0] ?? ''

describe('Markdown links', () => {
  it('renders a site path as a router link that stays in the tab', () => {
    const a = link(md('[note](/thoughts/first-note)'))
    expect(a).toContain('href="/thoughts/first-note"')
    expect(a).not.toContain('target')
    expect(a).not.toContain('<svg')
  })

  it('renders a section path as a router link', () => {
    const a = link(md('[projects](/#projects)'))
    expect(a).toContain('href="/#projects"')
    expect(a).not.toContain('target')
  })

  it('opens a full URL in a new tab with rel noreferrer and the icon', () => {
    const a = link(md('[site](https://example.com)'))
    expect(a).toContain('href="https://example.com"')
    expect(a).toContain('target="_blank"')
    expect(a).toContain('rel="noreferrer"')
    expect(a).toContain('<svg')
  })

  it('leaves mailto links as plain anchors', () => {
    const a = link(md('[mail](mailto:a@b.c)'))
    expect(a).toContain('href="mailto:a@b.c"')
    expect(a).not.toContain('target')
  })
})
