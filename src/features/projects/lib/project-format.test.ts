import { describe, expect, it } from 'vitest'
import { projectLink, projectPeriod } from './project-format'

describe('projectPeriod', () => {
  it('renders YYYY-MM – YYYY-MM for a finished project', () => {
    expect(projectPeriod({ startDate: '2024-06', endDate: '2024-12' })).toBe(
      '2024-06 – 2024-12',
    )
  })

  it('renders YYYY-MM – now for an ongoing project', () => {
    expect(projectPeriod({ startDate: '2025-02' })).toBe('2025-02 – now')
  })
})

describe('projectLink', () => {
  const repo = 'https://example.com/repo'
  const demo = 'https://example.com/demo'

  it('prefers the demo', () => {
    expect(projectLink({ repo, demo })).toBe(demo)
  })

  it('falls back to the repo when there is no demo', () => {
    expect(projectLink({ repo })).toBe(repo)
  })

  it('is undefined with neither', () => {
    expect(projectLink({})).toBeUndefined()
  })
})
