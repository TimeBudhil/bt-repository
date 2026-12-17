import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { ThoughtsSection } from './thoughts-section'

// The list renders the two fixture thoughts in tests/fixtures/thoughts/, so
// the test doesn't depend on how many real thoughts are published.
vi.mock('@/features/thoughts/lib/load-thoughts', async () => {
  const { parseThoughts, toMeta } =
    await import('@/features/thoughts/lib/parse-thoughts')
  const list = parseThoughts(
    import.meta.glob<string>('../../../../tests/fixtures/thoughts/*', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  ).list.map(toMeta)
  return { getThoughtList: () => list }
})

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
