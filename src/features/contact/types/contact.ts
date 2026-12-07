import { z } from 'zod'

/** Treat a blank string as "not set" so an empty channel simply disappears. */
const optionalUrl = z.preprocess(
  (value) =>
    typeof value === 'string' && value.trim() === '' ? undefined : value,
  z.url().optional(),
)

export const contactSchema = z.object({
  email: z.email(),
  linkedin: optionalUrl,
  github: optionalUrl,
})

export type Contact = z.infer<typeof contactSchema>
