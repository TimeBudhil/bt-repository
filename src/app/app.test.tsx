import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from './app'
import { sections } from './sections/sections'

describe('App', () => {
  const html = renderToStaticMarkup(<App />)

  it('renders every registry section in the rail with its label as heading', () => {
    for (const { id, label } of sections) {
      expect(html).toMatch(new RegExp(`<section[^>]*id="${id}"`))
      expect(html).toMatch(new RegExp(`<h2[^>]*>${label}</h2>`))
    }
  })

  it('renders the hero above the first section', () => {
    expect(html.indexOf('</header>')).toBeGreaterThan(-1)
    expect(html.indexOf('</header>')).toBeLessThan(html.indexOf('id="about"'))
  })

  it('renders About with the profile bio and three skill columns', () => {
    expect(html).toContain('Jane builds web apps')
    for (const label of ['Languages', 'Frameworks', 'Tools']) {
      expect(html).toMatch(new RegExp(`<dt[^>]*>${label}</dt>`))
    }
    expect(html).toContain('TypeScript')
  })

  it('renders Kind words quotes with caption, omitting the role when absent', () => {
    expect(html).toMatch(/<blockquote[^>]*>[\s\S]*Lorem ipsum/)
    expect(html).toContain('— Alex Rivera, Engineering Manager, Example Corp')
    expect(html).toMatch(/— Morgan Lee<\/(figcaption|p|cite)>/)
    expect(html).not.toContain('— Morgan Lee,')
  })
})
