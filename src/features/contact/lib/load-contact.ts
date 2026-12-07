import { contact as rawContact } from '@/content/contact'
import { parseContent } from '@/lib/parse-content'
import { contactSchema, type Contact } from '@/features/contact/types/contact'

/** Validates raw contact content. Throws naming every invalid field. */
export function parseContact(raw: unknown): Contact {
  return parseContent(contactSchema, raw, { file: 'src/content/contact.ts' })
}

let cached: Contact | undefined

/** The site's contact details (`@/content/contact`), validated once. */
export function getContact(): Contact {
  cached ??= parseContact(rawContact)
  return cached
}
