import { describe, expect, it } from 'vitest'
import { viewports } from '@/../tests/fixtures/viewports'
import { coverRadius } from './cover-radius'
import { focusAfter } from './focus-after'
import { holeClipPath } from './hole-path'
import { REVEAL_TIMING } from './run-transition'
import { whenPresent } from './when-present'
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

describe('holeClipPath (R13.6)', () => {
  const vp = { width: 300, height: 400 }
  it('punches a circle out of the viewport rectangle, even-odd', () => {
    expect(holeClipPath(vp, 50)).toBe(
      'path(evenodd, "M -1 -1 H 301 V 401 H -1 Z M 50 0 A 50 50 0 1 0 -50 0 A 50 50 0 1 0 50 0 Z")',
    )
  })
  it('keeps one command shape for every radius, so the browser can interpolate it', () => {
    const shape = (r: number) =>
      holeClipPath(vp, r).replace(/-?\d+(\.\d+)?/g, 'N')
    expect(shape(0)).toBe(shape(502))
    expect(holeClipPath(vp, 0)).not.toContain(' 0 0 A 0')
  })
})

describe('whenPresent (R13.6, N2.5)', () => {
  const timers = () => {
    const pending: (() => void)[] = []
    return {
      pending,
      set: (fn: () => void) => void pending.push(fn),
      clear: () => undefined,
    }
  }
  it('resolves at once when the element is already there', async () => {
    const { result } = whenPresent(
      () => 'page',
      () => () => undefined,
      1000,
      timers(),
    )
    expect(await result).toBe('page')
  })
  it('waits for the element to mount, as a cold lazy page does', async () => {
    let page: string | null = null
    let notify = () => undefined as void
    const { result } = whenPresent(
      () => page,
      (n) => ((notify = n), () => undefined),
      1000,
      timers(),
    )
    notify()
    page = 'page'
    notify()
    expect(await result).toBe('page')
  })
  it('gives up with null after the timeout, or when cancelled', async () => {
    const t = timers()
    const waited = whenPresent(
      () => null,
      () => () => undefined,
      1000,
      t,
    )
    t.pending[0]()
    expect(await waited.result).toBeNull()
    const cancelled = whenPresent(
      () => null,
      () => () => undefined,
      1000,
      timers(),
    )
    cancelled.cancel()
    expect(await cancelled.result).toBeNull()
  })
})

describe('Circle reveal timing (R13.6, ported from AN5 circle-tl)', () => {
  it('runs 560ms on cubic-bezier(0.5, 0, 0.2, 1)', () => {
    expect(REVEAL_TIMING.duration).toBe(560)
    expect(REVEAL_TIMING.easing).toBe('cubic-bezier(0.5, 0, 0.2, 1)')
  })
})
