// R12.2: seam is the pure bend map, a function of element size and glass settings.
import { describe, expect, it } from 'vitest'
import { GLASS } from './glass-settings'
import { bendMap } from './glass-map'

const pill = { w: 280, h: 48, r: 24 }
const sheet = { w: 320, h: 360, r: GLASS.sheetRadius }

describe.each([
  ['pill', pill],
  ['sheet', sheet],
])('bend map of a %s-sized element', (_name, shape) => {
  const map = bendMap(shape, GLASS)
  const at = (x: number, y: number) => map.magnitude(x, y)

  it('is zero at the centre', () => {
    expect(at(shape.w / 2, shape.h / 2)).toBe(0)
  })

  it('is zero everywhere deeper than the bezel', () => {
    for (let x = 0; x < shape.w; x += 3)
      for (let y = 0; y < shape.h; y += 3)
        if (map.depthAt(x, y) >= GLASS.bezel) expect(at(x, y)).toBe(0)
  })

  it('peaks inside the 22px bezel', () => {
    let best = { v: 0, depth: Infinity }
    for (let x = 0; x < shape.w; x += 1)
      for (let y = 0; y < shape.h; y += 1) {
        const v = at(x, y)
        if (v > best.v) best = { v, depth: map.depthAt(x, y) }
      }
    expect(best.v).toBeGreaterThan(0.9)
    expect(best.depth).toBeLessThan(GLASS.bezel)
  })

  it('is a pure function of size and settings', () => {
    expect(bendMap(shape, GLASS).magnitude(2, shape.h / 2)).toBe(
      at(2, shape.h / 2),
    )
  })

  it('has no tint-free edge mask: the map carries only the x and y shifts (port of the lab buildMaps)', () => {
    expect('edgeMask' in map).toBe(false)
  })

  it('samples from further in: on the left edge the shift points right, with no vertical part', () => {
    const d = map.displacement(2, shape.h / 2)
    expect(d.dx).toBeGreaterThan(0)
    expect(Math.abs(d.dy)).toBeLessThan(1e-6)
  })
})

it('a wider element has the same bend profile at its edge', () => {
  const a = bendMap({ w: 200, h: 48, r: 24 }, GLASS)
  const b = bendMap({ w: 400, h: 48, r: 24 }, GLASS)
  expect(a.magnitude(5, 24)).toBeCloseTo(b.magnitude(5, 24), 6)
})
