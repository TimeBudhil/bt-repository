// N1.7, N1.8: seam is the rendered image markup. The first image of a page is
// eager and high priority; the rest are lazy; srcset and sizes pass through.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Figure } from './figure'

const img = (html: string) => /<img[^>]*>/.exec(html)?.[0] ?? ''

describe('Figure loading', () => {
  it('is lazy by default, with async decoding', () => {
    const tag = img(renderToStaticMarkup(<Figure src="/a.jpg" alt="A" />))
    expect(tag).toContain('loading="lazy"')
    expect(tag).toContain('decoding="async"')
    expect(tag).not.toMatch(/fetchpriority/i)
  })

  it('is eager with high fetch priority when it is the first image', () => {
    const tag = img(
      renderToStaticMarkup(<Figure src="/a.jpg" alt="A" priority />),
    )
    expect(tag).toContain('loading="eager"')
    expect(tag).toMatch(/fetchpriority="high"/i)
  })

  it('renders srcset with sizes when variants are given', () => {
    const tag = img(
      renderToStaticMarkup(
        <Figure
          src="/a.jpg"
          alt="A"
          srcSet="/a-640.webp 640w, /a.webp 1600w"
          sizes="100vw"
        />,
      ),
    )
    expect(tag).toContain('srcSet="/a-640.webp 640w, /a.webp 1600w"')
    expect(tag).toContain('sizes="100vw"')
  })

  it('has a token-coloured placeholder behind the image', () => {
    expect(img(renderToStaticMarkup(<Figure src="/a.jpg" alt="A" />))).toMatch(
      /class="[^"]*\bbg-rule/,
    )
  })
})
