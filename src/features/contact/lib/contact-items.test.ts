import { describe, expect, it } from 'vitest'
import { buildContactItems } from './contact-items'

const full = {
  email: 'jane@example.com',
  linkedin: 'https://www.linkedin.com/in/jane/',
  github: 'https://github.com/jane',
}

describe('buildContactItems', () => {
  it('builds Gmail, LinkedIn and GitHub items with name, handle and link', () => {
    const items = buildContactItems(full)
    expect(items.map((i) => i.name)).toEqual(['Gmail', 'LinkedIn', 'GitHub'])
    expect(items.map((i) => i.handle)).toEqual([
      'jane@example.com',
      'jane',
      'jane',
    ])
    expect(items.map((i) => i.href)).toEqual([
      'mailto:jane@example.com',
      full.linkedin,
      full.github,
    ])
    expect(items.map((i) => i.external)).toEqual([false, true, true])
    for (const item of items) expect(item.iconPath).not.toBe('')
  })

  it('drops the GitHub item when its value is blank', () => {
    const items = buildContactItems({
      email: full.email,
      linkedin: full.linkedin,
    })
    expect(items.map((i) => i.name)).toEqual(['Gmail', 'LinkedIn'])
  })

  it('drops the LinkedIn item when its value is blank', () => {
    const items = buildContactItems({ email: full.email, github: full.github })
    expect(items.map((i) => i.name)).toEqual(['Gmail', 'GitHub'])
  })
})
