import { describe, expect, it } from 'vitest'
import { parseThoughts, thoughtHref } from './parse-thoughts'

const mdFrontmatter = '---\ntitle: "Small steps"\n---\nBody **one**.\n'
const mdHeading = '# Naming things\n\nSecond paragraph.\n'
const txt = 'Reading list\n\nA book, then another.\n'

describe('parseThoughts', () => {
  it('reads the title from .md frontmatter', () => {
    const { list } = parseThoughts({
      '/x/2026-10-02-on-small-steps.md': mdFrontmatter,
    })
    expect(list[0]).toMatchObject({
      slug: 'on-small-steps',
      date: '2026-10-02',
      title: 'Small steps',
      format: 'md',
      body: 'Body **one**.',
    })
  })

  it('reads the title from a # heading when .md has no frontmatter', () => {
    const { list } = parseThoughts({ '2026-08-19-naming.md': mdHeading })
    expect(list[0]).toMatchObject({
      title: 'Naming things',
      body: 'Second paragraph.',
    })
  })

  it('reads the title from the first line of a .txt file', () => {
    const { list } = parseThoughts({ '2026-06-07-reading-list.txt': txt })
    expect(list[0]).toMatchObject({
      title: 'Reading list',
      format: 'txt',
      body: 'A book, then another.',
    })
  })

  it('throws naming the file for a misnamed file', () => {
    expect(() => parseThoughts({ '/x/notes.md': mdHeading })).toThrow(
      /src\/content\/thoughts\/notes\.md[\s\S]*filename/,
    )
    expect(() => parseThoughts({ '2026-1-2-a.md': mdHeading })).toThrow(
      /2026-1-2-a\.md/,
    )
  })

  it('throws naming the file for a thought with no title', () => {
    expect(() => parseThoughts({ '2026-01-01-empty.md': '\n' })).toThrow(
      /src\/content\/thoughts\/2026-01-01-empty\.md[\s\S]*title/,
    )
  })

  it('lists thoughts newest first', () => {
    const { list } = parseThoughts({
      '2026-03-14-a.md': '# A',
      '2026-10-02-c.md': '# C',
      '2026-06-07-b.txt': 'B',
    })
    expect(list.map((t) => t.slug)).toEqual(['c', 'b', 'a'])
  })

  it('links each thought to /thoughts/<slug>', () => {
    expect(thoughtHref('on-small-steps')).toBe('/thoughts/on-small-steps')
  })
})
