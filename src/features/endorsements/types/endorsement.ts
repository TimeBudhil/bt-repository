import { z } from 'zod'
import { imageSchema } from '@/lib/content-schemas'

export const endorsementSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1).optional(),
  /** Profile photo, from `public/images/endorsers/`. */
  photo: imageSchema,
  linkedinUrl: z.url(),
  /** Short label, e.g. "Leadership". */
  endorsedFor: z.string().min(1),
  quote: z.string().min(1),
})

export const endorsementListSchema = z.array(endorsementSchema)

export type Endorsement = z.infer<typeof endorsementSchema>
