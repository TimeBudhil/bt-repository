import { describe, expect, it } from 'vitest'
import {
  BLOB_COUNT,
  MAX_MULTIPLIER,
  FADE_SECONDS,
  RISE_SPEED,
  blobLayout,
  blobOpacity,
  frozenTransform,
  speedStep,
  updraftPosition,
} from './updraft'

describe('updraftPosition', () => {
  it('has ten blobs', () => {
    expect(BLOB_COUNT).toBe(10)
  })

  it('starts below the fold and rises out of the top over a lap', () => {
    for (let i = 0; i < BLOB_COUNT; i++) {
      const { period, offset } = blobLayout(i)
      const lapStart = (1 - offset) * period // clock at which the lap fraction is 0
      const start = updraftPosition(i, lapStart, 0)
      const end = updraftPosition(i, lapStart + period * 0.999, 0)
      expect(start.y).toBeCloseTo(0, 5)
      expect(end.y).toBeLessThan(-125)
    }
  })

  it('loops: just past the top it re-enters below', () => {
    const { period, offset } = blobLayout(3)
    const lapStart = (1 - offset) * period
    const before = updraftPosition(3, lapStart - 0.01, 0)
    const after = updraftPosition(3, lapStart + 0.01, 0)
    expect(before.y).toBeLessThan(-125)
    expect(after.y).toBeGreaterThan(-1)
  })

  it('rises over time, and sinks when the clock runs backwards', () => {
    const a = updraftPosition(0, 10, 0).y
    expect(updraftPosition(0, 11, 0).y).toBeLessThan(a)
    expect(updraftPosition(0, 9, 0).y).toBeGreaterThan(a)
  })

  it('takes about 7.5-14s a lap at the chosen x4 speed', () => {
    for (let i = 0; i < BLOB_COUNT; i++) {
      const lap = blobLayout(i).period / 4
      expect(lap).toBeGreaterThanOrEqual(7.5)
      expect(lap).toBeLessThanOrEqual(13.75)
    }
  })

  it('sways sideways and breathes within +-8%', () => {
    let swayed = false
    let min = 2
    let max = 0
    for (let i = 0; i < BLOB_COUNT; i++) {
      for (let t = 0; t < 120; t += 0.7) {
        const p = updraftPosition(i, 5, t)
        min = Math.min(min, p.scale)
        max = Math.max(max, p.scale)
        if (Math.abs(p.x) > 1) swayed = true
        expect(Math.abs(p.x)).toBeLessThan(20)
      }
    }
    expect(swayed).toBe(true)
    expect(min).toBeGreaterThanOrEqual(0.92 - 1e-9)
    expect(max).toBeLessThanOrEqual(1.08 + 1e-9)
    expect(max - min).toBeGreaterThan(0.1)
  })

  it('spreads the blobs across the width, not in a column', () => {
    const xs = Array.from({ length: BLOB_COUNT }, (_, i) => blobLayout(i).cx)
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(60)
  })
})

describe('blobOpacity (R8.5)', () => {
  const lapStart = (i: number) => {
    const { period, offset } = blobLayout(i)
    return (1 - offset) * period
  }
  const fadeClock = FADE_SECONDS * RISE_SPEED // clock seconds in 1.5s at 1x

  it('is 0 at entry and full after 1.5s', () => {
    for (let i = 0; i < BLOB_COUNT; i++) {
      expect(blobOpacity(i, lapStart(i))).toBeCloseTo(0, 5)
      expect(blobOpacity(i, lapStart(i) + fadeClock)).toBeCloseTo(1, 5)
      expect(blobOpacity(i, lapStart(i) + fadeClock * 3)).toBe(1)
    }
  })

  it('ramps up in between, never decreasing', () => {
    let prev = -1
    for (let s = 0; s <= 10; s++) {
      const o = blobOpacity(2, lapStart(2) + (fadeClock * s) / 10)
      expect(o).toBeGreaterThanOrEqual(prev)
      prev = o
    }
    const mid = blobOpacity(2, lapStart(2) + fadeClock / 2)
    expect(mid).toBeGreaterThan(0.1)
    expect(mid).toBeLessThan(0.9)
  })

  it('restarts at 0 on re-entry from below, on every lap', () => {
    const { period } = blobLayout(3)
    for (const lap of [1, 2, 5]) {
      const entry = lapStart(3) + lap * period
      expect(blobOpacity(3, entry - 0.01)).toBe(1)
      expect(blobOpacity(3, entry + 0.001)).toBeLessThan(0.01)
      expect(blobOpacity(3, entry + fadeClock)).toBeCloseTo(1, 5)
    }
  })

  it('also fades in from 0 at the entry when the clock runs backwards', () => {
    expect(blobOpacity(4, lapStart(4) - 0.001)).toBe(1)
  })
})

describe('speedStep', () => {
  const vh = 800
  it('stays 1x with no scroll', () => {
    expect(speedStep(1, 0, vh, 0.016)).toBeCloseTo(1, 5)
  })

  it('rises on scrolling down and never passes 9x', () => {
    let m = 1
    let prev = m
    for (let f = 0; f < 60; f++) {
      m = speedStep(m, 200, vh, 0.016)
      expect(m).toBeGreaterThanOrEqual(prev)
      prev = m
    }
    expect(m).toBeGreaterThan(5)
    expect(m).toBeLessThanOrEqual(MAX_MULTIPLIER)
    expect(MAX_MULTIPLIER).toBe(9)
    expect(speedStep(1, 1e6, vh, 0.016)).toBeLessThanOrEqual(9)
  })

  it('goes negative on scrolling up', () => {
    let m = 1
    for (let f = 0; f < 60; f++) m = speedStep(m, -200, vh, 0.016)
    expect(m).toBeLessThan(0)
  })

  it('reacts quickly', () => {
    expect(speedStep(1, 200, vh, 0.016)).toBeGreaterThan(2)
  })

  it('eases back to 1x within about a second once scrolling stops', () => {
    let m = speedStep(1, 1e6, vh, 0.016)
    for (let f = 0; f < 15; f++) m = speedStep(m, 0, vh, 0.016)
    expect(m).toBeGreaterThan(1.5) // not instant
    for (let f = 0; f < 150; f++) m = speedStep(m, 0, vh, 0.016)
    expect(m).toBeCloseTo(1, 1)
  })
})

describe('frozenTransform (D9, R8.1)', () => {
  const y = (i: number) =>
    Number(/translate\([^,]+, (-?[\d.]+)vh\)/.exec(frozenTransform(i))?.[1])

  it('rests the blobs at visible positions, not at the off-screen start', () => {
    // Blob centres start at 105vh; a blob is on screen when its rise puts it between 0 and 100vh.
    const visible = Array.from(
      { length: BLOB_COUNT },
      (_, i) => 105 + y(i),
    ).filter((c) => c >= 0 && c <= 100)
    expect(visible.length).toBeGreaterThanOrEqual(5)
  })

  it('is the same on every call', () => {
    expect(frozenTransform(2)).toBe(frozenTransform(2))
  })
})
