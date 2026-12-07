import { describe, expect, it } from 'vitest'
import { createKindWordsSection } from './kind-words'
import { selectNavItems, selectVisibleSections } from './select-sections'

describe('Kind words registry entry', () => {
  it('is in the sections and nav when there are endorsements', () => {
    const list = [createKindWordsSection(() => [{}])]
    expect(selectVisibleSections(list).map((s) => s.id)).toEqual(['kind-words'])
    expect(selectNavItems(list)).toEqual([
      { href: '/#kind-words', label: 'Kind words' },
    ])
  })

  it('yields no section and no nav item when endorsements are empty', () => {
    const list = [createKindWordsSection(() => [])]
    expect(selectVisibleSections(list)).toEqual([])
    expect(selectNavItems(list)).toEqual([])
  })
})
