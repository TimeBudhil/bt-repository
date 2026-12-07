import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from './app'

describe('App', () => {
  it('renders About first as a block with its anchor id', () => {
    const html = renderToStaticMarkup(<App />)
    expect(html).toMatch(/<\/header><section id="about"><h2>Who I am<\/h2>/)
  })
})
