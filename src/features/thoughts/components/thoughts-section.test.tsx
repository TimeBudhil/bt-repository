import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { ThoughtsSection } from './thoughts-section'

describe('Thought rows', () => {
  it('mark each of the two thoughts as a row for the press sink', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThoughtsSection />
      </MemoryRouter>,
    )
    expect(html.match(/<li[^>]*class="[^"]*\bthought-row\b/g)).toHaveLength(2)
  })
})
