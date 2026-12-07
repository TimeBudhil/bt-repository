import { z } from 'zod'

const text = z.string().trim().min(1)

/** Owner profile content: who they are, what they know, what they're on now. */
export const profileSchema = z.object({
  name: text,
  tagline: text,
  /** One to three paragraphs. */
  bio: z.array(text).min(1).max(3),
  skillGroups: z
    .array(
      z.object({
        /** Category, e.g. "Languages". */
        label: text,
        skills: z.array(text).min(1),
      }),
    )
    .min(1),
  /** Hidden on the page when missing or empty. */
  currentFocus: z.string().trim().optional(),
})

export type Profile = z.infer<typeof profileSchema>
