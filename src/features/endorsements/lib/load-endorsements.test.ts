import { describe, expect, it } from 'vitest'
import { getEndorsements, parseEndorsements } from './load-endorsements'

const valid = [
  {
    name: 'Alex Rivera',
    role: 'Engineering Manager',
    photo: { src: '/a.svg', alt: 'Alex' },
    linkedinUrl: 'https://www.linkedin.com/in/alex',
    endorsedFor: 'Leadership',
    quote: 'Great.',
  },
  {
    name: 'Morgan Lee',
    photo: { src: '/m.svg', alt: 'Morgan' },
    linkedinUrl: 'https://www.linkedin.com/in/morgan',
    endorsedFor: 'Problem solving',
    quote: 'Sharp.',
  },
]

describe('parseEndorsements', () => {
  it('accepts valid content, typed and in order, role optional', () => {
    const result = parseEndorsements(valid)
    expect(result).toEqual(valid)
    expect(result[1].role).toBeUndefined()
  })

  it('accepts an empty list', () => {
    expect(parseEndorsements([])).toEqual([])
  })

  it('rejects a bad URL and a missing quote, naming file and fields', () => {
    const raw = [{ ...valid[0], linkedinUrl: 'nope', quote: undefined }]
    expect(() => parseEndorsements(raw)).toThrow(
      /src\/content\/endorsements\.ts[\s\S]*endorsements\[0\]\.linkedinUrl[\s\S]*endorsements\[0\]\.quote/,
    )
  })
})

describe('getEndorsements', () => {
  it('returns the placeholder endorsements, validated', () => {
    expect(getEndorsements().length).toBeGreaterThan(0)
  })
})
