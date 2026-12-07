import { describe, expect, it } from 'vitest'
import { nextActiveSection } from './next-active-section'

describe('nextActiveSection', () => {
  it('picks the section that just entered the viewport band', () => {
    expect(
      nextActiveSection('about', [{ id: 'projects', isIntersecting: true }]),
    ).toBe('projects')
  })

  it('keeps the current section when an unrelated section leaves', () => {
    expect(
      nextActiveSection('projects', [{ id: 'about', isIntersecting: false }]),
    ).toBe('projects')
  })

  it('clears the highlight when the current section leaves and none enters', () => {
    expect(
      nextActiveSection('about', [{ id: 'about', isIntersecting: false }]),
    ).toBe('')
  })

  it('hands over when one section leaves as the next enters', () => {
    expect(
      nextActiveSection('about', [
        { id: 'about', isIntersecting: false },
        { id: 'projects', isIntersecting: true },
      ]),
    ).toBe('projects')
  })

  it('takes the last entering section when several enter at once', () => {
    expect(
      nextActiveSection('', [
        { id: 'about', isIntersecting: true },
        { id: 'projects', isIntersecting: true },
      ]),
    ).toBe('projects')
  })
})
