// R6.2, R13.1: seam is the rendered project rows.
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { selectFeatured } from '@/features/projects/lib/load-projects'
import type { Project } from '@/features/projects/types/project'
import { ProjectRows } from './projects-section'

const base: Project = {
  slug: 'a',
  title: 'Linked',
  summary: 's',
  tech: [],
  links: { demo: 'https://example.com/demo', repo: 'https://example.com/repo' },
  startDate: '2025-01',
  order: 1,
  featured: true,
}
const render = (projects: Project[]) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <ProjectRows projects={projects} />
    </MemoryRouter>,
  )

describe('project rows', () => {
  it('links each title to /projects/<slug> in the same tab', () => {
    const html = render([base, { ...base, slug: 'b-two', title: 'Two' }])
    expect(html).toMatch(/<a [^>]*href="\/projects\/a"[^>]*>Linked<\/a>/)
    expect(html).toMatch(/<a [^>]*href="\/projects\/b-two"[^>]*>Two<\/a>/)
    expect(html).not.toMatch(/href="\/projects\/a"[^>]*target/)
  })

  it('shows repo and demo as small up-right links that open in a new tab', () => {
    const html = render([base])
    expect(html).toMatch(
      /<a [^>]*href="https:\/\/example.com\/repo"[^>]*target="_blank"[^>]*>Repo\s*<svg/,
    )
    expect(html).toMatch(
      /<a [^>]*href="https:\/\/example.com\/demo"[^>]*target="_blank"[^>]*>Demo\s*<svg/,
    )
  })

  it('shows only the link a project has', () => {
    const html = render([{ ...base, links: { repo: 'https://example.com/r' } }])
    expect(html).toContain('>Repo')
    expect(html).not.toContain('>Demo')
  })

  it('shows no up-right link for a project without links', () => {
    const html = render([{ ...base, links: {} }])
    expect(html).not.toContain('<svg')
    expect(html).not.toContain('target="_blank"')
  })

  it('wraps the arrow of each external link in a nudge-arrow', () => {
    const html = render([base, { ...base, slug: 'b', links: {} }])
    expect(html.match(/<svg[^>]*class="[^"]*nudge-arrow/g)).toHaveLength(2)
  })

  it('lists featured projects only (selection in content order)', () => {
    const projects = [base, { ...base, slug: 'c', featured: false }]
    expect(selectFeatured(projects).map((p) => p.slug)).toEqual(['a'])
  })
})
