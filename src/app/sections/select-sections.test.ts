import { describe, expect, it } from 'vitest'
import type { SectionEntry } from './section-entry'
import { selectNavItems, selectVisibleSections } from './select-sections'

const Body = () => null
const entry = (
  id: string,
  extra: Partial<SectionEntry> = {},
): SectionEntry => ({
  id,
  label: id.toUpperCase(),
  Component: Body,
  ...extra,
})

const ids = (list: readonly { id: string }[]) => list.map((e) => e.id)

describe('section selectors', () => {
  it('reordering the list reorders sections and nav items identically', () => {
    const a = [entry('a'), entry('b'), entry('c')]
    const b = [a[2], a[0], a[1]]
    expect(ids(selectVisibleSections(b))).toEqual(['c', 'a', 'b'])
    expect(selectNavItems(b).map((n) => n.href)).toEqual(['/#c', '/#a', '/#b'])
    expect(selectNavItems(b).map((n) => n.label)).toEqual(['C', 'A', 'B'])
  })

  it('uses navLabel for the nav item while the section keeps its label', () => {
    const list = [entry('a', { navLabel: 'Alpha' })]
    expect(selectNavItems(list)[0].label).toBe('Alpha')
    expect(selectVisibleSections(list)[0].label).toBe('A')
  })

  it('leaves a hidden entry out of sections and nav items', () => {
    const list = [entry('a'), entry('b', { hidden: true })]
    expect(ids(selectVisibleSections(list))).toEqual(['a'])
    expect(selectNavItems(list)).toEqual([{ id: 'a', href: '/#a', label: 'A' }])
  })

  it('leaves an empty-content entry out of both', () => {
    const list = [entry('a', { hasContent: () => false }), entry('b')]
    expect(ids(selectVisibleSections(list))).toEqual(['b'])
    expect(selectNavItems(list)).toHaveLength(1)
  })
})
