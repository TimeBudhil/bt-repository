import { describe, expect, it } from 'vitest'
import { parseProfile } from './load-profile'

const valid = {
  name: 'Jane Doe',
  tagline: 'Builds things.',
  bio: ['One paragraph.'],
  skillGroups: [{ label: 'Languages', skills: ['TypeScript'] }],
  currentFocus: 'Learning.',
}

describe('parseProfile', () => {
  it('accepts a valid profile', () => {
    expect(parseProfile(valid)).toEqual(valid)
  })

  it('rejects a missing field naming file and field', () => {
    const raw: Partial<typeof valid> = { ...valid }
    delete raw.name
    expect(() => parseProfile(raw)).toThrow(
      /src\/content\/profile\.ts[\s\S]*name/,
    )
  })

  it('rejects an empty bio and an empty skill list, naming both', () => {
    const raw = { ...valid, bio: [], skillGroups: [{ label: 'X', skills: [] }] }
    expect(() => parseProfile(raw)).toThrow(
      /bio[\s\S]*skillGroups\[0\]\.skills/,
    )
  })
})
