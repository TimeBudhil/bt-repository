import { describe, expect, it } from 'vitest'
import { DIRECTION_THRESHOLD, nextHeaderHidden } from './header-visibility'

const base = {
  hidden: false,
  scrollY: 100,
  prevY: 90,
  heroBottom: 600 as number | null,
  viewportHeight: 800,
  menuOpen: false,
  focusInside: false,
  userInteracted: true,
  anchorY: 90,
}

describe('nextHeaderHidden (R5.6, ported from AN5)', () => {
  it('stays shown above the Hero bottom, even scrolling down', () => {
    expect(nextHeaderHidden(base)).toBe(false)
  })

  it('hides when scrolling down past the Hero bottom', () => {
    expect(
      nextHeaderHidden({ ...base, scrollY: 700, prevY: 650, anchorY: 650 }),
    ).toBe(true)
  })

  it('shows again on a scroll up of the threshold', () => {
    expect(
      nextHeaderHidden({
        ...base,
        hidden: true,
        scrollY: 700 - DIRECTION_THRESHOLD,
        prevY: 701 - DIRECTION_THRESHOLD,
        anchorY: 700,
      }),
    ).toBe(false)
  })

  it('keeps its state when the scroll position did not change', () => {
    expect(
      nextHeaderHidden({
        ...base,
        hidden: true,
        scrollY: 700,
        prevY: 700,
        anchorY: 700,
      }),
    ).toBe(true)
    expect(
      nextHeaderHidden({
        ...base,
        hidden: false,
        scrollY: 700,
        prevY: 700,
        anchorY: 700,
      }),
    ).toBe(false)
  })

  it('stays shown with focus inside the pill', () => {
    expect(
      nextHeaderHidden({
        ...base,
        scrollY: 700,
        prevY: 650,
        anchorY: 650,
        focusInside: true,
      }),
    ).toBe(false)
  })

  it('stays shown with the menu open', () => {
    expect(
      nextHeaderHidden({
        ...base,
        hidden: true,
        scrollY: 700,
        prevY: 650,
        anchorY: 650,
        menuOpen: true,
      }),
    ).toBe(false)
  })

  it('without a Hero, hides after 60% of the viewport', () => {
    const noHero = { ...base, heroBottom: null }
    expect(
      nextHeaderHidden({ ...noHero, scrollY: 400, prevY: 390, anchorY: 390 }),
    ).toBe(false)
    expect(
      nextHeaderHidden({ ...noHero, scrollY: 500, prevY: 490, anchorY: 490 }),
    ).toBe(true)
  })

  it('ignores a direction change smaller than the threshold', () => {
    const t = DIRECTION_THRESHOLD
    expect(
      nextHeaderHidden({
        ...base,
        hidden: true,
        scrollY: 700 - (t - 1),
        prevY: 700,
        anchorY: 700,
      }),
    ).toBe(true)
    expect(
      nextHeaderHidden({
        ...base,
        hidden: true,
        scrollY: 700 - t,
        prevY: 700 - (t - 1),
        anchorY: 700,
      }),
    ).toBe(false)
  })

  it('does not toggle before the first user input', () => {
    const pre = { ...base, userInteracted: false }
    expect(
      nextHeaderHidden({ ...pre, scrollY: 700, prevY: 650, anchorY: 650 }),
    ).toBe(false)
    expect(
      nextHeaderHidden({
        ...pre,
        hidden: true,
        scrollY: 600,
        prevY: 700,
        anchorY: 700,
      }),
    ).toBe(true)
  })
})
