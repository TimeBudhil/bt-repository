import { describe, expect, it } from 'vitest'
import { buildContactSentence, type ContactPart } from './contact-sentence'

const base = { email: 'jane@example.com' }
const linkedin = 'https://www.linkedin.com/in/jane'
const github = 'https://github.com/jane'

const text = (parts: ContactPart[]) =>
  parts.map((p) => (typeof p === 'string' ? p : p.label)).join('')
const hrefs = (parts: ContactPart[]) =>
  parts.flatMap((p) => (typeof p === 'string' ? [] : [p.href]))

describe('buildContactSentence', () => {
  it('links email, LinkedIn and GitHub in one sentence', () => {
    const parts = buildContactSentence({ ...base, linkedin, github })
    expect(text(parts)).toBe(
      'You can email me at jane@example.com, or find me on LinkedIn and GitHub.',
    )
    expect(hrefs(parts)).toEqual(['mailto:jane@example.com', linkedin, github])
  })

  it('leaves out a blank GitHub link and stays grammatical', () => {
    const parts = buildContactSentence({ ...base, linkedin })
    expect(text(parts)).toBe(
      'You can email me at jane@example.com, or find me on LinkedIn.',
    )
    expect(hrefs(parts)).not.toContain(github)
  })

  it('leaves out a blank LinkedIn link and stays grammatical', () => {
    const parts = buildContactSentence({ ...base, github })
    expect(text(parts)).toBe(
      'You can email me at jane@example.com, or find me on GitHub.',
    )
  })

  it('is just the email when both are blank', () => {
    expect(text(buildContactSentence(base))).toBe(
      'You can email me at jane@example.com.',
    )
  })
})
