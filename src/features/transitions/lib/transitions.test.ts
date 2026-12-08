import { describe, expect, it } from 'vitest'
import { viewports } from '@/../tests/fixtures/viewports'
import { coverRadius } from './cover-radius'
import { focusAfter } from './focus-after'
import { transitionKind } from './transition-kind'

describe('coverRadius (R13.6)', () => {
  it.each(Object.entries(viewports))(
    'from the upper left reaches the far corner on a %s',
    (_name, { width, height }) => {
      const r = coverRadius({ x: 0, y: 0 }, { width, height })
      // Known literals: the diagonals are 765.7 and 1509.4.
      expect(r).toBeGreaterThanOrEqual(Math.sqrt(width ** 2 + height ** 2))
      expect(r).toBeLessThan(Math.sqrt(width ** 2 + height ** 2) + 3)
    },
  )
  it('matches worked values', () => {
    expect(coverRadius({ x: 0, y: 0 }, { width: 300, height: 400 })).toBe(502)
  })
})

const known = (p: string) =>
  p === '/' || p === '/thoughts/a' || p === '/thoughts/b'

describe('transitionKind (D27)', () => {
  it('opens a thought from the main page, goes back to it', () => {
    expect(transitionKind('/', '/thoughts/a', known)).toBe('open')
    expect(transitionKind('/thoughts/a', '/', known)).toBe('back')
  })
  it('does nothing for the 404, unknown thoughts, or thought to thought', () => {
    expect(transitionKind('/', '/nope', known)).toBeNull()
    expect(transitionKind('/nope', '/', known)).toBeNull()
    expect(transitionKind('/', '/thoughts/zzz', known)).toBeNull()
    expect(transitionKind('/thoughts/a', '/thoughts/b', known)).toBeNull()
  })
  it('does nothing when the path is unchanged (refresh, hash change)', () => {
    expect(transitionKind('/', '/', known)).toBeNull()
  })
})

describe('focusAfter (D26, N2.5)', () => {
  const doc = () => {
    const focused: string[] = []
    return {
      focused,
      getElementById: (id: string) => ({
        focus: () => void focused.push(id),
      }),
    }
  }
  it('focuses the thought heading after opening', () => {
    const d = doc()
    focusAfter('open', d)
    expect(d.focused).toEqual(['thought-heading'])
  })
  it('focuses the Thoughts section after going back', () => {
    const d = doc()
    focusAfter('back', d)
    expect(d.focused).toEqual(['thoughts'])
  })
})
