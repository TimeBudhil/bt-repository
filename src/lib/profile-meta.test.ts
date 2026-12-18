import { describe, expect, it } from 'vitest'
import {
  profileDescription,
  profileMonogram,
  profileTitle,
} from './profile-meta'

const profile = { name: 'Ada Lovelace', tagline: 'Writes the first programs.' }

describe('profile metadata', () => {
  it('titles the tab with the name', () => {
    expect(profileTitle(profile)).toBe('Ada Lovelace')
  })
  it('describes the page with the professional summary when there is one (N4.1)', () => {
    expect(
      profileDescription({
        ...profile,
        currentFocus: 'Builds careful things.',
      }),
    ).toBe('Builds careful things.')
  })
  it('falls back to "<name>: <tagline>" without a summary', () => {
    expect(profileDescription(profile)).toBe(
      'Ada Lovelace: Writes the first programs.',
    )
  })
})

describe('profileMonogram', () => {
  it("is the first and last name's initials, for the header pill (R3.4)", () => {
    expect(profileMonogram({ name: 'Jane Doe' })).toBe('JD')
    expect(profileMonogram({ name: 'Budhil Thijm' })).toBe('BT')
  })

  it('skips middle names and uppercases', () => {
    expect(profileMonogram({ name: 'ada  king lovelace' })).toBe('AL')
  })

  it('is one letter for a single name', () => {
    expect(profileMonogram({ name: ' Cher ' })).toBe('C')
  })
})
