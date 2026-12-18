// R13.1: a linked project's arrow is wrapped so CSS can nudge it.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Project } from '@/features/projects/types/project'
import { ProjectRows } from './projects-section'

const base: Project = {
  slug: 'a',
  title: 'Linked',
  summary: 's',
  tech: [],
  links: { demo: 'https://example.com' },
  startDate: '2025-01',
  order: 1,
  featured: true,
}
const projects: Project[] = [
  base,
  { ...base, slug: 'b', title: 'Unlinked', links: {} },
]

describe('project hover nudge', () => {
  it('wraps the arrow of a linked project, and only that one, in a nudge-arrow span', () => {
    const html = renderToStaticMarkup(<ProjectRows projects={projects} />)
    expect(html.match(/<svg[^>]*class="[^"]*nudge-arrow/g)).toHaveLength(1)
  })
})
