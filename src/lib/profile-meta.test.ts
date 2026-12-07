import { describe, expect, it } from 'vitest'
import { profileDescription, profileTitle } from './profile-meta'

const profile = { name: 'Ada Lovelace', tagline: 'Writes the first programs.' }

describe('profile metadata', () => {
  it('titles the tab with the name', () => {
    expect(profileTitle(profile)).toBe('Ada Lovelace')
  })
  it('describes the page as "<name>: <tagline>"', () => {
    expect(profileDescription(profile)).toBe(
      'Ada Lovelace: Writes the first programs.',
    )
  })
})
