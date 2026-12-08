// R13.2, R13.4, R13.7: which feedback a press draws, and where the Ripple sits.
import { describe, expect, it } from 'vitest'
import { pointerFeedback, rippleGeometry } from './pointer-feedback'

const press = { button: 0, reduced: false, onPressable: false }

describe('pointerFeedback', () => {
  it('draws only the Click ring on empty space', () => {
    expect(pointerFeedback(press)).toEqual({ ring: true, ripple: false })
  })
  it('draws the ring and a Ripple on a link or button', () => {
    expect(pointerFeedback({ ...press, onPressable: true })).toEqual({
      ring: true,
      ripple: true,
    })
  })
  it('ignores right and middle presses', () => {
    for (const button of [1, 2]) {
      expect(pointerFeedback({ ...press, button, onPressable: true })).toEqual({
        ring: false,
        ripple: false,
      })
    }
  })
  it('draws nothing under reduced motion (R13.7)', () => {
    expect(
      pointerFeedback({ ...press, reduced: true, onPressable: true }),
    ).toEqual({ ring: false, ripple: false })
  })
})

describe('rippleGeometry', () => {
  const rect = { left: 100, top: 50, width: 200, height: 40 }
  it('is 2.2x the longer side, centred on the press point', () => {
    // Worked by hand: 200 * 2.2 = 440; press at (150, 60) is (50, 10) in the box.
    const g = rippleGeometry(rect, { x: 150, y: 60 })
    expect(g.size).toBeCloseTo(440)
    expect(g.left).toBeCloseTo(-170)
    expect(g.top).toBeCloseTo(-210)
  })
  it('uses the height when it is the longer side', () => {
    const g = rippleGeometry(
      { left: 0, top: 0, width: 40, height: 100 },
      { x: 20, y: 50 },
    )
    expect(g.size).toBeCloseTo(220)
    expect(g.left).toBeCloseTo(-90)
    expect(g.top).toBeCloseTo(-60)
  })
})
