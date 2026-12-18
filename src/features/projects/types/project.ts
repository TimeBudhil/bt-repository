import { z } from 'zod'

/** Year and month, e.g. `2024-03`. */
const yearMonth = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Expected a YYYY-MM date')

/** What a folder's `project.ts` holds; the slug is the folder name (D55). */
export const projectFileSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  tech: z.array(z.string().min(1)),
  links: z.object({
    repo: z.url().optional(),
    demo: z.url().optional(),
  }),
  /** An image file name in the folder's `images/` (R16). */
  preview: z.string().min(1).optional(),
  startDate: yearMonth,
  endDate: yearMonth.optional(),
  /** Position on the main page; lower first, unique across projects. */
  order: z.number(),
  featured: z.boolean(),
})

export type Project = z.infer<typeof projectFileSchema> & { slug: string }
