import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Band } from './band'

describe('Band', () => {
  const html = renderToStaticMarkup(
    <Band>
      <p>Body</p>
    </Band>,
  )

  it('renders its children after a decorative band layer', () => {
    expect(html).toMatch(/<div[^>]*aria-hidden="true"[^>]*data-band/)
    expect(html.indexOf('data-band')).toBeLessThan(html.indexOf('<p>Body</p>'))
  })
})
