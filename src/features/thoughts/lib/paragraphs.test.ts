import { describe, expect, it } from 'vitest'
import { toParagraphs } from './paragraphs'

describe('toParagraphs', () => {
  it('splits on blank lines and trims each paragraph', () => {
    expect(
      toParagraphs('One.\n\n  Two\nstill two.  \r\n\r\n\n\nThree.'),
    ).toEqual(['One.', 'Two\nstill two.', 'Three.'])
  })
  it('returns nothing for an empty body', () => {
    expect(toParagraphs('  \n ')).toEqual([])
  })
})
