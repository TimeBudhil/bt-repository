import { describe, expect, it } from 'vitest'
import { shouldRestoreMenuFocus } from './menu-focus'

describe('shouldRestoreMenuFocus', () => {
  it('returns focus to the Menu button when closed by Esc, Close or backdrop', () => {
    expect(shouldRestoreMenuFocus(false)).toBe(true)
  })

  it('leaves focus alone when a nav link was picked (the page scrolls)', () => {
    expect(shouldRestoreMenuFocus(true)).toBe(false)
  })
})
