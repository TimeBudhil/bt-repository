// R15.1, R15.2 (D55): project folders are validated and each needs exactly one
// page file. Fixtures live under tests/fixtures/projects, outside the real glob.
import { describe, expect, it } from 'vitest'
import { parseProjectFolders } from './parse-project-folders'

const projects = import.meta.glob('/tests/fixtures/projects/*/project.ts', {
  import: 'default',
  eager: true,
})
const pages = Object.keys(
  import.meta.glob('/tests/fixtures/projects/*/page.{md,tsx}'),
)

const only = (...folders: string[]) => ({
  projects: Object.fromEntries(
    Object.entries(projects).filter(([path]) =>
      folders.some((f) => path.includes(`/${f}/`)),
    ),
  ),
  pages: pages.filter((path) => folders.some((f) => path.includes(`/${f}/`))),
})

describe('parseProjectFolders', () => {
  it('accepts valid folders, slug from the folder name, in folder-name order', () => {
    const result = parseProjectFolders(only('valid-tsx', 'valid-md'))
    expect(result.map((p) => [p.slug, p.title])).toEqual([
      ['valid-md', 'Valid Md'],
      ['valid-tsx', 'Valid Tsx'],
    ])
  })

  it('a bad project.ts names the folder and every bad field', () => {
    expect(() => parseProjectFolders(only('bad-field'))).toThrow(
      /bad-field\/project\.ts[\s\S]*- title:[\s\S]*- startDate:/,
    )
  })

  it('a folder with no page file fails naming the folder', () => {
    expect(() => parseProjectFolders(only('no-page'))).toThrow(
      /no-page[\s\S]*page\.md or page\.tsx/,
    )
  })

  it('a folder with both page files fails naming the folder', () => {
    expect(() => parseProjectFolders(only('both-pages'))).toThrow(
      /both-pages[\s\S]*only one/,
    )
  })

  it('a page file in a folder with no project.ts fails naming the folder', () => {
    expect(() =>
      parseProjectFolders({
        projects: {},
        pages: ['/src/content/projects/orphan/page.md'],
      }),
    ).toThrow(/orphan[\s\S]*project\.ts/)
  })
})
