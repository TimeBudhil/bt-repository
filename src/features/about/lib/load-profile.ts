import { profile as rawProfile } from '@/content/profile'
import { parseContent } from '@/lib/parse-content'
import { profileSchema, type Profile } from '@/features/about/types/profile'

/** Validates raw profile content. Throws naming every invalid field. */
export function parseProfile(raw: unknown): Profile {
  return parseContent(profileSchema, raw, { file: 'src/content/profile.ts' })
}

let cached: Profile | undefined

/** The site owner's profile (`@/content/profile`), validated once. */
export function getProfile(): Profile {
  cached ??= parseProfile(rawProfile)
  return cached
}
