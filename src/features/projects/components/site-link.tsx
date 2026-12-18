import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** A link to another page of this site; a plain router link until task 13 makes it real (R17.3). */
export function SiteLink({
  to,
  children,
}: {
  to: string
  children: ReactNode
}) {
  return <Link to={to}>{children}</Link>
}
