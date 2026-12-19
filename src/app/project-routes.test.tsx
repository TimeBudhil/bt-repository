// R15.3, R15.4, R15.6, D29, D47, D58: seam is the rendered route. Project
// folders come from tests/fixtures/projects, not the real content.
import { renderToReadableStream } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AppRoutes } from './app'

vi.mock('@/features/projects/lib/load-projects', async (importOriginal) => {
  const { fixtureProjects } = await import('@/test-support/project-fixtures')
  return {
    ...(await importOriginal<
      typeof import('@/features/projects/lib/load-projects')
    >()),
    getProjects: () => fixtureProjects,
    getFeaturedProjects: () => fixtureProjects.filter((p) => p.featured),
  }
})

vi.mock('@/features/projects/lib/load-project-pages', async () => {
  const { fixtureProjectPage } = await import('@/test-support/project-fixtures')
  return { getProjectPage: fixtureProjectPage }
})

async function render(path: string) {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  await stream.allReady
  return new Response(stream).text()
}

describe('project page route', () => {
  it('renders a page.md project with the shared header, Markdown body and resolved image', async () => {
    const html = await render('/projects/valid-md')
    expect(html).toMatch(/<h1[^>]*>Valid Md<\/h1>/)
    expect(html).toContain('2026-01 – now')
    expect(html).toContain('TypeScript')
    expect(html).toContain('A paragraph of the fixture project.')
    expect(html).toMatch(
      /<img[^>]*src="[^"]*valid-md\/images\/sketch\.png[^"]*"[^>]*alt="A small sketch"|<img[^>]*alt="A small sketch"[^>]*src="[^"]*valid-md\/images\/sketch\.png/,
    )
    expect(html).toMatch(/<nav aria-label="Sections"/)
  })

  it('gives the Markdown image its width and height, eager as the first image (N1.7)', async () => {
    const html = await render('/projects/valid-md')
    const img = /<img[^>]*>/.exec(html)?.[0] ?? ''
    expect(img).toContain('width="1"')
    expect(img).toContain('height="1"')
    expect(img).toContain('loading="eager"')
  })

  it('renders a page.tsx project using ProjectPage, Step, Figure and SiteLink', async () => {
    const html = await render('/projects/valid-tsx')
    expect(html).toMatch(/<h1[^>]*>Valid Tsx<\/h1>/)
    expect(html).toContain('2026-01 – 2026-03')
    expect(html).toMatch(/<h2[^>]*>First step<\/h2>/)
    expect(html).toContain('The first step body.')
    expect(html).toMatch(
      /<figure[\s\S]*alt="A small sketch"[\s\S]*The sketch\./,
    )
    expect(html).toMatch(/<a [^>]*href="\/thoughts\/first-note"[^>]*>a thought/)
    expect(html).toMatch(
      /<a [^>]*href="https:\/\/example.com\/repo"[^>]*target="_blank"/,
    )
    expect(html).toMatch(
      /<a [^>]*href="https:\/\/example.com\/demo"[^>]*target="_blank"/,
    )
    expect(html).toMatch(/<nav aria-label="Sections"/)
  })

  it('shows the 404 for an unknown slug and for /projects', async () => {
    for (const path of ['/projects/nope', '/projects']) {
      const html = await render(path)
      expect(html).toContain('404')
      expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Go home<\/a>/)
    }
  })

  it('has a back link to Projects, a focusable heading and the band', async () => {
    const html = await render('/projects/valid-md')
    expect(html).toMatch(/<a [^>]*href="\/#projects"/)
    expect(html).toMatch(/<h1[^>]*id="project-heading"[^>]*tabindex="-1"/)
    expect(html.match(/data-band/g)).toHaveLength(1)
  })
})
