// R12.2: the pill eases to its new size; the maths is pure.
import { describe, expect, it } from 'vitest'
import { easeOut, parseDuration, sizeAt } from './glass-resize'

describe('easeOut', () => {
  it('runs from 0 to 1, fast at first', () => {
    expect(easeOut(0)).toBe(0)
    expect(easeOut(1)).toBe(1)
    expect(easeOut(0.5)).toBeGreaterThan(0.5)
  })
  it('clamps outside 0..1', () => {
    expect(easeOut(-1)).toBe(0)
    expect(easeOut(2)).toBe(1)
  })
})

describe('sizeAt', () => {
  const from = { w: 100, h: 40 }
  const to = { w: 300, h: 60 }
  it('starts at the old size and lands exactly on the new one', () => {
    expect(sizeAt(from, to, 0, 280)).toEqual(from)
    expect(sizeAt(from, to, 280, 280)).toEqual(to)
    expect(sizeAt(from, to, 999, 280)).toEqual(to)
  })
  it('is between the two sizes part-way, in whole pixels', () => {
    const mid = sizeAt(from, to, 140, 280)
    expect(mid.w).toBeGreaterThan(100)
    expect(mid.w).toBeLessThan(300)
    expect(Number.isInteger(mid.w) && Number.isInteger(mid.h)).toBe(true)
  })
  it('snaps when the duration is 0 (reduced motion)', () => {
    expect(sizeAt(from, to, 0, 0)).toEqual(to)
  })
})

describe('parseDuration', () => {
  it('reads ms and s token values', () => {
    expect(parseDuration('280ms')).toBe(280)
    expect(parseDuration(' 0.3s ')).toBe(300)
  })
  it('falls back to 0 on junk', () => {
    expect(parseDuration('')).toBe(0)
  })
})
