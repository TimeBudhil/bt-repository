// R15.5, N1.7: seam is the rendered Figure.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Figure } from './figure'

describe('Figure', () => {
  it('renders the image with its alt, width, height and lazy loading', () => {
    const html = renderToStaticMarkup(
      <Figure
        src="/a.png"
        width={800}
        height={450}
        alt="A screenshot"
        caption="Cap"
      />,
    )
    expect(html).toMatch(/<img[^>]*alt="A screenshot"/)
    expect(html).toMatch(/<img[^>]*width="800"/)
    expect(html).toMatch(/<img[^>]*height="450"/)
    expect(html).toMatch(/<img[^>]*loading="lazy"/)
    expect(html).toContain('Cap')
  })
})
