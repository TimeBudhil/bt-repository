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

  describe('scrolling up through the gap between sections', () => {
    const ids = ['about', 'projects']

    it('keeps the current section when it leaves downward and the one above has not entered yet', () => {
      expect(
        nextActiveSection(
          'projects',
          [{ id: 'projects', isIntersecting: false, belowBand: true }],
          ids,
        ),
      ).toBe('projects')
    })

    it('clears only when the first section leaves downward (reader is in the hero)', () => {
      expect(
        nextActiveSection(
          'about',
          [{ id: 'about', isIntersecting: false, belowBand: true }],
          ids,
        ),
      ).toBe('')
    })
  })
})
