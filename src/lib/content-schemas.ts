import { z } from 'zod'

/** Lowercase kebab-case, e.g. `on-small-steps`. For building larger regexes. */
export const SLUG_PATTERN = '[a-z0-9]+(?:-[a-z0-9]+)*'

/** An image with required alt text, e.g. a project screenshot or a photo. */
export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
})

/** Lowercase kebab-case slug, used in URLs. */
export const slugSchema = z
  .string()
  .regex(
    new RegExp(`^${SLUG_PATTERN}$`),
    'Expected a lowercase kebab-case slug',
  )
