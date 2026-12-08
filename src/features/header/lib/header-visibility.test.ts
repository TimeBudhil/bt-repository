import { describe, expect, it } from 'vitest'
import { headerRevealInstant, headerShown } from './header-visibility'

const base = {
  scrollY: 100,
  prevY: 90,
  heroBottom: 600,
  menuOpen: false,
  focusInside: false,
}

describe('headerShown', () => {
  it('stays shown above the Hero bottom, even scrolling down', () => {
    expect(headerShown(base)).toBe(true)
  })

  it('hides when scrolling down past the Hero bottom', () => {
    expect(headerShown({ ...base, scrollY: 700, prevY: 650 })).toBe(false)
  })

  it('shows again on a 1px scroll up', () => {
    expect(headerShown({ ...base, scrollY: 699, prevY: 700 })).toBe(true)
  })

  it('stays shown with the menu open', () => {
    expect(
      headerShown({ ...base, scrollY: 700, prevY: 650, menuOpen: true }),
    ).toBe(true)
  })

  it('stays shown with focus inside the pill', () => {
    expect(
      headerShown({ ...base, scrollY: 700, prevY: 650, focusInside: true }),
    ).toBe(true)
  })
})

describe('headerRevealInstant', () => {
  it('shows without a slide when focus or a Tab press brings the pill back', () => {
    expect(headerRevealInstant({ forced: true, focusInside: false })).toBe(true)
    expect(headerRevealInstant({ forced: false, focusInside: true })).toBe(true)
  })

  it('keeps the slide for scroll-driven shows', () => {
    expect(headerRevealInstant({ forced: false, focusInside: false })).toBe(
      false,
    )
  })
})
