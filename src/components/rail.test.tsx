import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Rail } from './rail'

describe('Rail', () => {
  const html = renderToStaticMarkup(
    <Rail id="demo" label="Demo label">
      <p>Body</p>
    </Rail>,
  )

  it('renders a section with its anchor id and the label as its heading', () => {
    expect(html).toMatch(/<section[^>]*id="demo"/)
    expect(html).toMatch(/<h2[^>]*>Demo label<\/h2>/)
    expect(html).toContain('<p>Body</p>')
  })

  it('puts the label before the content, with a top rule', () => {
    expect(html.indexOf('Demo label')).toBeLessThan(html.indexOf('Body'))
    expect(html).toMatch(/class="[^"]*\bborder-t\b/)
    expect(html).toMatch(/class="[^"]*\bborder-rule\b/)
  })

  it('is a two-column grid from 768px with a sticky label, stacked below', () => {
    expect(html).toContain('md:grid-cols-[var(--size-rail)_1fr]')
    expect(html).toContain('md:sticky')
    expect(html).not.toMatch(/class="[^"]*(?<!md:)\bsticky\b/)
  })
})
