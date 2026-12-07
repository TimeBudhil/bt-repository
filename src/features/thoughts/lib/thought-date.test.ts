import { describe, expect, it } from 'vitest'
import { formatThoughtDate } from './thought-date'

describe('formatThoughtDate', () => {
  it('spells the month out on the thought page', () => {
    expect(formatThoughtDate('2026-03-14', 'long')).toBe('March 14, 2026')
  })

  it('abbreviates the month in the list', () => {
    expect(formatThoughtDate('2026-10-02', 'short')).toBe('Oct 2, 2026')
  })

  it('keeps the calendar day whatever the time zone (read as UTC)', () => {
    expect(formatThoughtDate('2026-01-01', 'short')).toBe('Jan 1, 2026')
  })
})
