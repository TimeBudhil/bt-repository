import { describe, expect, it } from 'vitest'
import { nextHeaderHidden } from './header-visibility'

const base = {
  hidden: false,
  scrollY: 100,
  prevY: 90,
  heroBottom: 600 as number | null,
  viewportHeight: 800,
  menuOpen: false,
  focusInside: false,
}

describe('nextHeaderHidden (R5.6, ported from AN5)', () => {
  it('stays shown above the Hero bottom, even scrolling down', () => {
    expect(nextHeaderHidden(base)).toBe(false)
  })

  it('hides when scrolling down past the Hero bottom', () => {
    expect(nextHeaderHidden({ ...base, scrollY: 700, prevY: 650 })).toBe(true)
  })

  it('shows again on a 1px scroll up', () => {
    expect(
      nextHeaderHidden({ ...base, hidden: true, scrollY: 699, prevY: 700 }),
    ).toBe(false)
  })

  it('keeps its state when the scroll position did not change', () => {
    expect(
      nextHeaderHidden({ ...base, hidden: true, scrollY: 700, prevY: 700 }),
    ).toBe(true)
    expect(
      nextHeaderHidden({ ...base, hidden: false, scrollY: 700, prevY: 700 }),
    ).toBe(false)
  })

  it('stays shown with focus inside the pill', () => {
    expect(
      nextHeaderHidden({
        ...base,
        scrollY: 700,
        prevY: 650,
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
        menuOpen: true,
      }),
    ).toBe(false)
  })

  it('without a Hero, hides after 60% of the viewport', () => {
    const noHero = { ...base, heroBottom: null }
    expect(nextHeaderHidden({ ...noHero, scrollY: 400, prevY: 390 })).toBe(
      false,
    )
    expect(nextHeaderHidden({ ...noHero, scrollY: 500, prevY: 490 })).toBe(true)
  })
})
