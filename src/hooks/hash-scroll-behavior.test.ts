import { describe, expect, it } from 'vitest'
import { hashScrollBehavior } from './hash-scroll-behavior'

describe('hashScrollBehavior', () => {
  it('jumps instantly on a fresh load (no previous path)', () => {
    expect(hashScrollBehavior(null, '/')).toBe('instant')
  })

  it('jumps instantly when arriving from another page (header link, Back/Forward)', () => {
    expect(hashScrollBehavior('/thoughts/a', '/')).toBe('instant')
    expect(hashScrollBehavior('/', '/thoughts/a')).toBe('instant')
  })

  it('leaves in-page navigation to the CSS scroll-behavior', () => {
    expect(hashScrollBehavior('/', '/')).toBe('auto')
  })
})
