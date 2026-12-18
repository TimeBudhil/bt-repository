import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Background } from './background'

describe('Background', () => {
  it('renders ten blobs in the four token colours, in turn, with the tuned filter', () => {
    const html = renderToStaticMarkup(<Background />)
    expect(html.match(/data-blob/g)).toHaveLength(10)
    expect(html.match(/bg-blob-terracotta/g)).toHaveLength(3)
    expect(html.match(/bg-blob-gold/g)).toHaveLength(3)
    expect(html.match(/bg-blob-sunset/g)).toHaveLength(2)
    expect(html.match(/bg-blob-sand/g)).toHaveLength(2)
    expect(html).toContain('blur(var(--blob-blur))')
    expect(html).toContain('opacity-blob')
  })

  it('blends every blob through the --blob-blend token (R10.5)', () => {
    const html = renderToStaticMarkup(<Background />)
    expect(html.match(/mix-blend-mode:var\(--blob-blend\)/g)).toHaveLength(10)
  })
})
