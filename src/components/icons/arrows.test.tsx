import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ArrowRight, ArrowUpRight } from '@/components/icons/arrows'

describe('arrow icons', () => {
  it.each([
    ['ArrowUpRight', ArrowUpRight],
    ['ArrowRight', ArrowRight],
  ])('%s is a decorative line SVG that follows the text colour', (_n, Icon) => {
    const html = renderToStaticMarkup(<Icon className="x" />)
    expect(html).toMatch(/^<svg /)
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('stroke="currentColor"')
    expect(html).toContain('fill="none"')
    expect(html).toContain('class="arrow-icon x"')
    expect(html).not.toMatch(/[^ -~]/)
  })
})
