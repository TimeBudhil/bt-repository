import { z } from 'zod'
import { slugSchema } from '@/lib/content-schemas'

export const thoughtSchema = z.object({
  /** URL slug, from the filename. */
  slug: slugSchema,
  /** Publication date (`YYYY-MM-DD`), from the filename. */
  date: z.iso.date(),
  title: z.string().min(1),
  body: z.string(),
  /** Source format, from the file extension. */
  format: z.enum(['md', 'txt']),
  /** Plain-text preview of the body, about 160 characters. */
  excerpt: z.string(),
})

export type Thought = z.infer<typeof thoughtSchema>

/** A thought without its body: what the main page's list needs. */
export type ThoughtMeta = Omit<Thought, 'body'>
