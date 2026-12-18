// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { resolveTheme } from './theme'

describe('resolveTheme', () => {
  it('gives dark when dark is stored', () => {
    expect(resolveTheme(() => 'dark')).toBe('dark')
  })
  it('gives light when nothing is stored', () => {
    expect(resolveTheme(() => null)).toBe('light')
  })
  it('gives light when storage is blocked', () => {
    expect(
      resolveTheme(() => {
        throw new DOMException('blocked', 'SecurityError')
      }),
    ).toBe('light')
  })
  it('gives light for an unknown stored value', () => {
    expect(resolveTheme(() => 'purple')).toBe('light')
  })
  it('ignores an OS dark setting', () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: query.includes('dark'),
    })) as typeof window.matchMedia
    try {
      expect(resolveTheme(() => null)).toBe('light')
    } finally {
      window.matchMedia = original
    }
  })
})
