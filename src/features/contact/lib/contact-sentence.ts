import type { Contact } from '@/features/contact/types/contact'

export type ContactLink = { label: string; href: string; external: boolean }

/** A piece of the sentence: plain text or a link. */
export type ContactPart = string | ContactLink

const link = (label: string, href: string, external = true): ContactLink => ({
  label,
  href,
  external,
})

/**
 * The contact sentence as text and links. A blank LinkedIn or GitHub value
 * leaves out its link, and the sentence stays grammatical.
 */
export function buildContactSentence(contact: Contact): ContactPart[] {
  const email = link(contact.email, `mailto:${contact.email}`, false)
  const elsewhere = [
    contact.linkedin && link('LinkedIn', contact.linkedin),
    contact.github && link('GitHub', contact.github),
  ].filter((entry): entry is ContactLink => Boolean(entry))

  const parts: ContactPart[] = ['You can email me at ', email]
  if (elsewhere.length > 0) {
    parts.push(', or find me on ', elsewhere[0])
    if (elsewhere[1]) parts.push(' and ', elsewhere[1])
  }
  parts.push('.')
  return parts
}
