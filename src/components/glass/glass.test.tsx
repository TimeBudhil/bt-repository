import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Glass } from './glass'

const frostedTag = /<div[^>]*data-glass="frosted"[^>]*>/g

describe('Glass frosted mode (R12.2, D67, D69)', () => {
  it('is frosted by default: --bg-top at 85% over a 28px blur, saturate 1.2, 1px rule border', () => {
    const html = renderToStaticMarkup(<Glass>x</Glass>)
    const tag = html.match(frostedTag)?.[0] ?? ''
    expect(tag).not.toBe('')
    expect(tag).toContain('var(--bg-top)')
    expect(tag).toContain('85%')
    expect(tag).toContain('blur(28px) saturate(1.2)')
    expect(tag).toContain('border:var(--border-glass) solid var(--rule)')
  })

  it('draws no refraction filter, rim or clip in frosted mode', () => {
    const html = renderToStaticMarkup(<Glass>x</Glass>)
    expect(html).not.toContain('<filter')
    expect(html).not.toContain('clip-path')
    expect(html).not.toContain('background-image')
  })

  it('keeps a sheet radius when asked, a capsule otherwise', () => {
    expect(renderToStaticMarkup(<Glass radius={28}>x</Glass>)).toContain(
      'border-radius:28px',
    )
    expect(renderToStaticMarkup(<Glass>x</Glass>)).toContain(
      'border-radius:9999px',
    )
  })
})
