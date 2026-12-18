import type { ReactNode } from 'react'
import { AppLink } from '@/components/app-link'

/**
 * A link to another page of this site or to a full URL, in `page.tsx` (R17.3).
 * `to` must be a string literal: `tests/site-links.test.ts` checks each one (D72).
 */
export function SiteLink({
  to,
  children,
}: {
  to: string
  children: ReactNode
}) {
  return <AppLink href={to}>{children}</AppLink>
}
