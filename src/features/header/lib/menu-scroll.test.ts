import { describe, expect, it } from 'vitest'
import { menuScrollBehavior } from './menu-scroll'

describe('menuScrollBehavior', () => {
  it('scrolls smoothly when motion is allowed', () => {
    expect(menuScrollBehavior(false)).toBe('smooth')
  })

  it('jumps instantly under reduced motion (D9)', () => {
    expect(menuScrollBehavior(true)).toBe('instant')
  })
})
