import { describe, expect, it } from 'vitest'
import {
  getFeaturedProjects,
  hasFeatured,
  selectFeatured,
} from './load-projects'
import type { Project } from '@/features/projects/types/project'

const project = (slug: string, featured = true): Project => ({
  slug,
  title: slug.toUpperCase(),
  summary: 'Summary.',
  tech: [],
  links: {},
  startDate: '2024-01',
  featured,
})

describe('selectFeatured', () => {
  it('drops non-featured projects and keeps content order', () => {
    const all = [
      project('b'),
      project('x', false),
      project('a'),
      project('y', false),
      project('c'),
    ]
    expect(selectFeatured(all).map((p) => p.slug)).toEqual(['b', 'a', 'c'])
  })
})

// R2.3: the Projects entry's hasContent reads this.
describe('hasFeatured', () => {
  it('is false when no project is featured, so Projects and its nav link drop', () => {
    expect(hasFeatured([project('x', false), project('y', false)])).toBe(false)
    expect(hasFeatured([])).toBe(false)
  })

  it('is true once one project is featured', () => {
    expect(hasFeatured([project('x', false), project('a')])).toBe(true)
  })
})

// R15.1: the main page lists the same three projects as before the folders.
describe('getFeaturedProjects', () => {
  it('lists the three current projects, in folder-name order, no fixtures', () => {
    expect(getFeaturedProjects().map((p) => [p.slug, p.title])).toEqual([
      ['japanese-dictionary', 'Japanese Dictionary'],
      ['nexpath', 'NexPath'],
      ['trip-companion', 'Trip Companion'],
    ])
  })
})
