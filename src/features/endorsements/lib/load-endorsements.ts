import { endorsements as rawEndorsements } from '@/content/endorsements'
import { parseContent } from '@/lib/parse-content'
import {
  endorsementListSchema,
  type Endorsement,
} from '@/features/endorsements/types/endorsement'

/**
 * Validates raw endorsement content. Throws naming every invalid field, e.g.
 * `endorsements[1].linkedinUrl: Invalid URL`.
 */
export function parseEndorsements(raw: unknown): Endorsement[] {
  return parseContent(endorsementListSchema, raw, {
    file: 'src/content/endorsements.ts',
    root: 'endorsements',
  })
}

/** Whether there is anything for Kind words to show (R2.3). */
export function hasEndorsements(list: readonly Endorsement[]): boolean {
  return list.length > 0
}

let cached: Endorsement[] | undefined

/** The endorsements (`@/content/endorsements`) in display order, validated once. */
export function getEndorsements(): Endorsement[] {
  cached ??= parseEndorsements(rawEndorsements)
  return cached
}
