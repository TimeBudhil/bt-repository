import { describe, expect, it } from 'vitest'
import { viewports } from '@/../tests/fixtures/viewports'
import { coverRadius } from './cover-radius'
import { focusAfter } from './focus-after'
import { holeClipPath } from './hole-path'
import runTransitionSource from './run-transition.ts?raw'
import { findColourLiterals } from '@/../tests/colour-scan'
import { REVEAL_TIMING, SPILL_MS } from './run-transition'
import { prefetchLoaders, prefetchWhenIdle } from './prefetch'
import { whenPresent } from './when-present'
import { transitionKind } from './transition-kind'
import { isTouchDevice } from './touch-device'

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
  p === '/' ||
  p === '/thoughts/a' ||
  p === '/thoughts/b' ||
  p === '/projects/x' ||
  p === '/projects/y'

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
  it('opens a project from the main page, goes back to it (R13.6)', () => {
    expect(transitionKind('/', '/projects/x', known)).toBe('open')
    expect(transitionKind('/projects/x', '/', known)).toBe('back')
  })
  it('does nothing between pages, or for an unknown project', () => {
    expect(transitionKind('/projects/x', '/projects/y', known)).toBeNull()
    expect(transitionKind('/thoughts/a', '/projects/x', known)).toBeNull()
    expect(transitionKind('/', '/projects/zzz', known)).toBeNull()
  })
  it('does nothing when the path is unchanged (refresh, hash change)', () => {
    expect(transitionKind('/', '/', known)).toBeNull()
  })
})

describe('transitionKind on a touch device (D27)', () => {
  const touch = { touch: true }
  it('is none for every navigation', () => {
    expect(transitionKind('/', '/thoughts/a', known, touch)).toBeNull()
    expect(transitionKind('/thoughts/a', '/', known, touch)).toBeNull()
    expect(transitionKind('/', '/projects/x', known, touch)).toBeNull()
    expect(transitionKind('/projects/x', '/', known, touch)).toBeNull()
  })
  it('keeps open and back on pointer devices', () => {
    expect(transitionKind('/', '/projects/x', known, { touch: false })).toBe(
      'open',
    )
    expect(transitionKind('/projects/x', '/', known, { touch: false })).toBe(
      'back',
    )
  })
})

describe('isTouchDevice (D27)', () => {
  it('asks for no hover and a coarse pointer, by the media query', () => {
    const queries: string[] = []
    const match = (q: string) => {
      queries.push(q)
      return { matches: true }
    }
    expect(isTouchDevice(match)).toBe(true)
    expect(queries).toEqual(['(hover: none) and (pointer: coarse)'])
    expect(isTouchDevice(() => ({ matches: false }))).toBe(false)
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
  it('focuses the project heading after opening a project', () => {
    const d = doc()
    focusAfter('open', d, 'project')
    expect(d.focused).toEqual(['project-heading'])
  })
  it('lands on Projects after going back from a project (D26)', () => {
    const d = doc()
    focusAfter('back', d, 'project')
    expect(d.focused).toEqual(['projects'])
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
  it('runs 300ms on cubic-bezier(0.5, 0, 0.2, 1) (D71)', () => {
    expect(REVEAL_TIMING.duration).toBe(300)
    expect(REVEAL_TIMING.easing).toBe('cubic-bezier(0.5, 0, 0.2, 1)')
  })
})

describe('Terracotta spill (R13.6, D65, D71)', () => {
  it('takes about 300ms in all', () => {
    expect(SPILL_MS).toBe(300)
  })
  it('reads the --spill token and holds no colour literal', () => {
    const source = runTransitionSource
    expect(source).toContain("'--spill'")
    expect(findColourLiterals(source)).toEqual([])
  })
})

describe('prefetch (N1.6, D71)', () => {
  const idleQueue = () => {
    const queue: (() => void)[] = []
    return { queue, whenIdle: (fn: () => void) => void queue.push(fn) }
  }
  it('targets the thought chunk and each featured project chunk', async () => {
    const loaded: string[] = []
    const loaders = prefetchLoaders(
      {
        thought: async () => void loaded.push('thought'),
        project: async (slug) => void loaded.push(`project:${slug}`),
      },
      ['a', 'b'],
    )
    await Promise.all(loaders.map((load) => load()))
    expect(loaded).toEqual(['thought', 'project:a', 'project:b'])
  })
  it('loads nothing until the browser is idle, then loads all', () => {
    const idle = idleQueue()
    const loaded: string[] = []
    prefetchWhenIdle(
      [async () => void loaded.push('x'), async () => void loaded.push('y')],
      idle.whenIdle,
    )
    expect(loaded).toEqual([])
    idle.queue[0]()
    expect(loaded).toEqual(['x', 'y'])
  })
  it('swallows a failed load (a prefetch is only a hint)', async () => {
    const idle = idleQueue()
    prefetchWhenIdle(
      [() => Promise.reject(new Error('offline'))],
      idle.whenIdle,
    )
    expect(() => idle.queue[0]()).not.toThrow()
    await Promise.resolve()
  })
})
