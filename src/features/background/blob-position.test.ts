import { describe, expect, it } from 'vitest'
import { BLOB_COUNT, blobPosition, ease } from './blob-position'

describe('ease', () => {
  it('maps 0 to 0, 1 to 1 and 0.5 to 0.5, clamping outside the range', () => {
    expect(ease(0)).toBe(0)
    expect(ease(1)).toBe(1)
    expect(ease(0.5)).toBe(0.5)
    expect(ease(-1)).toBe(0)
    expect(ease(2)).toBe(1)
  })
})

describe('blobPosition', () => {
  it('has four blobs', () => {
    expect(BLOB_COUNT).toBe(4)
  })

  it('is deterministic for a given blob, time and progress', () => {
    expect(blobPosition(1, 12.3, 0.4)).toEqual(blobPosition(1, 12.3, 0.4))
  })

  it('sits at the start position at t=0, p=0 for scroll travel', () => {
    // blob 0: float at t=0 is sin(0)=0 x, cos(0)*14 y, scale 1 + 0
    const b = blobPosition(0, 0, 0)
    expect(b.x).toBeCloseTo(Math.sin(0) * 18 + Math.sin(0) * 18 * 0.3, 5)
    expect(b.y).toBeCloseTo(14 + Math.sin(0) * 14 * 0.3, 5)
  })

  it('stays within its ranges over time and scroll', () => {
    for (let i = 0; i < BLOB_COUNT; i++) {
      for (let t = 0; t < 200; t += 3.7) {
        for (let p = 0; p <= 1; p += 0.1) {
          const b = blobPosition(i, t, p)
          expect(Math.abs(b.x)).toBeLessThanOrEqual(100)
          expect(Math.abs(b.y)).toBeLessThanOrEqual(100)
          expect(b.scale).toBeGreaterThan(0.5)
          expect(b.scale).toBeLessThan(1.5)
        }
      }
    }
  })

  it('travels with scroll and reverses when progress goes back', () => {
    const start = blobPosition(0, 5, 0.2)
    const down = blobPosition(0, 5, 0.8)
    const back = blobPosition(0, 5, 0.2)
    expect(down.y).toBeGreaterThan(start.y + 10)
    expect(back).toEqual(start)
    // blob 2 travels the opposite way vertically
    expect(blobPosition(2, 5, 0.8).y).toBeLessThan(blobPosition(2, 5, 0.2).y)
  })

  it('floats on its own as time passes at fixed scroll', () => {
    expect(blobPosition(3, 0, 0.5)).not.toEqual(blobPosition(3, 9, 0.5))
  })
})
