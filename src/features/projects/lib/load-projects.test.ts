import { describe, expect, it } from 'vitest'
import { parseProjects } from './load-projects'

const project = (slug: string, extra: Record<string, unknown> = {}) => ({
  slug,
  title: slug.toUpperCase(),
  summary: 'Summary.',
  tech: ['TypeScript'],
  links: { repo: 'https://example.com/repo' },
  startDate: '2024-01',
  featured: true,
  ...extra,
})

describe('parseProjects', () => {
  it('accepts valid content, typed and in content order', () => {
    const raw = [
      project('old', { startDate: '2020-01' }),
      project('new', { startDate: '2025-01' }),
    ]
    const { all } = parseProjects(raw)
    expect(all.map((p) => p.slug)).toEqual(['old', 'new'])
  })

  it('featured drops non-featured projects and keeps content order', () => {
    const raw = [
      project('b'),
      project('x', { featured: false }),
      project('a'),
      project('y', { featured: false }),
      project('c'),
    ]
    expect(parseProjects(raw).featured.map((p) => p.slug)).toEqual([
      'b',
      'a',
      'c',
    ])
  })

  it('rejects a missing field and a bad URL, naming file and paths', () => {
    const bad = [
      project('ok'),
      { ...project('bad'), title: undefined, links: { repo: 'nope' } },
    ]
    expect(() => parseProjects(bad)).toThrow(
      /src\/content\/projects\.ts[\s\S]*projects\[1\]\.title[\s\S]*projects\[1\]\.links\.repo/,
    )
  })

  it('rejects a malformed date', () => {
    expect(() =>
      parseProjects([project('a', { startDate: '2024-13' })]),
    ).toThrow(/projects\[0\]\.startDate/)
  })
})
