import { z } from 'zod'
import { imageSchema, slugSchema } from '@/lib/content-schemas'

/** Year and month, e.g. `2024-03`. */
const yearMonth = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Expected a YYYY-MM date')

export const projectSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  tech: z.array(z.string().min(1)),
  links: z.object({
    repo: z.url().optional(),
    demo: z.url().optional(),
  }),
  image: imageSchema.optional(),
  startDate: yearMonth,
  endDate: yearMonth.optional(),
  featured: z.boolean(),
})

export const projectListSchema = z.array(projectSchema)

export type Project = z.infer<typeof projectSchema>
