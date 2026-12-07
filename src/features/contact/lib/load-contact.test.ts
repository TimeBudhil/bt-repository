import { describe, expect, it } from 'vitest'
import { parseContact } from './load-contact'

const valid = {
  email: 'jane@example.com',
  linkedin: 'https://www.linkedin.com/in/jane',
  github: 'https://github.com/jane',
}

describe('parseContact', () => {
  it('accepts valid contact content', () => {
    expect(parseContact(valid)).toEqual(valid)
  })

  it('treats blank links as not set', () => {
    expect(parseContact({ ...valid, linkedin: '', github: ' ' })).toEqual({
      email: valid.email,
    })
  })

  it('rejects a bad email and bad URL naming file and fields', () => {
    expect(() =>
      parseContact({ ...valid, email: 'nope', github: 'not a url' }),
    ).toThrow(/src\/content\/contact\.ts[\s\S]*email[\s\S]*github/)
  })
})
