import { describe, expect, it } from 'vitest'
import { contactScrollOptions, scrollToContact } from './contact-scroll'

describe('contactScrollOptions (R12.3)', () => {
  it('glides and centres Contact when motion is allowed', () => {
    expect(contactScrollOptions(false)).toEqual({
      behavior: 'smooth',
      block: 'center',
    })
  })
  it('jumps instantly, still centred, under reduced motion (D9)', () => {
    expect(contactScrollOptions(true)).toEqual({
      behavior: 'instant',
      block: 'center',
    })
  })
})

describe('scrollToContact', () => {
  it('scrolls the element with id "contact" using those options', () => {
    const calls: unknown[] = []
    const doc = {
      getElementById: (id: string) =>
        id === 'contact'
          ? { scrollIntoView: (o: unknown) => calls.push(o) }
          : null,
    }
    scrollToContact(doc, true)
    expect(calls).toEqual([{ behavior: 'instant', block: 'center' }])
  })
  it('does nothing when there is no Contact section', () => {
    expect(() =>
      scrollToContact({ getElementById: () => null }, false),
    ).not.toThrow()
  })
})
