import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from './app'

describe('App', () => {
  const html = renderToStaticMarkup(<App />)

  it('renders About first as a block with its anchor id', () => {
    expect(html).toMatch(/<main[^>]*><section id="about"><h2>Who I am<\/h2>/)
  })

  it('opens with a skip link that targets the main content', () => {
    expect(html).toMatch(/^<a href="#main"[^>]*>Skip to content<\/a>/)
    expect(html).toContain('<main id="main"')
  })

  it('mounts the header with a nav link for each visible section', () => {
    expect(html).toMatch(
      /<nav aria-label="Sections"[^>]*>.*href="\/#about".*<\/nav>/,
    )
  })
})
