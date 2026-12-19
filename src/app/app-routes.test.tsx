import { renderToReadableStream } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AppRoutes } from './app'

// Thought pages render fixture thoughts (one .md, one .txt) from
// tests/fixtures/thoughts/, so these tests don't depend on the real content.
vi.mock('@/features/thoughts/lib/load-thought-bodies', async () => {
  const { parseThoughts } =
    await import('@/features/thoughts/lib/parse-thoughts')
  const store = parseThoughts(
    import.meta.glob<string>('../../tests/fixtures/thoughts/*', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  )
  return { getThoughts: () => store }
})

async function render(path: string) {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  await stream.allReady // waits for the lazy thought chunk
  return new Response(stream).text()
}

describe('routes', () => {
  it('renders a .md thought as Markdown with title, date and back link', async () => {
    const html = await render('/thoughts/first-note')
    expect(html).toContain('<h1')
    expect(html).toContain('A first note')
    expect(html).toContain('2026-03-14')
    expect(html).toMatch(/<a href="\/#thoughts"/)
    expect(html).toMatch(
      /<a href="https:\/\/example\.com" target="_blank" rel="noreferrer">the example site/,
    )
    expect(html).toContain('<code>src/content/thoughts/</code>')
  })

  it('renders a .txt thought as paragraphs', async () => {
    const html = await render('/thoughts/reading-list')
    expect(html).toContain('A short reading list')
    expect(html.match(/<p[ >]/g)!.length).toBeGreaterThanOrEqual(3)
    expect(html).toContain('Maecenas faucibus mollis interdum.')
    expect(html).toMatch(/<a href="\/#thoughts"/)
  })

  it.each(['/nope', '/thoughts/nope', '/thoughts'])(
    '%s shows the 404 with a link home',
    async (path) => {
      const html = await render(path)
      expect(html).toContain('404')
      expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Go home<\/a>/)
    },
  )

  it('keeps the shared header on every route', async () => {
    for (const path of ['/', '/thoughts/first-note', '/nope']) {
      const html = await render(path)
      expect(html).toMatch(/<nav aria-label="Sections"[\s\S]*href="\/#about"/)
      expect(html).toContain('<main id="main"')
    }
  })

  it('renders the main page at /', async () => {
    const html = await render('/')
    expect(html).toContain('id="about"')
  })

  it('puts the Band behind the Hero and every section on the main page, and once on a thought page (D18)', async () => {
    const home = await render('/')
    expect(home.match(/data-band/g)).toHaveLength(1)
    const band = home.indexOf('data-band')
    expect(band).toBeLessThan(home.indexOf('<h1'))
    expect(band).toBeLessThan(home.indexOf('id="about"'))
    expect(band).toBeLessThan(home.indexOf('id="contact"'))
    expect(
      (await render('/thoughts/first-note')).match(/data-band/g),
    ).toHaveLength(1)
    expect(await render('/nope')).not.toContain('data-band')
  })

  it('gives the thought heading and the Thoughts section a focus target (N2.5)', async () => {
    const thought = await render('/thoughts/first-note')
    expect(thought).toMatch(/<h1[^>]*id="thought-heading"[^>]*tabindex="-1"/)
    const home = await render('/')
    expect(home).toMatch(/<section[^>]*id="thoughts"[^>]*tabindex="-1"/)
  })
})
