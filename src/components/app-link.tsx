import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/icons/arrows'
import { classifyHref } from '@/lib/site-links'

/**
 * The one link component for thoughts, project pages and `SiteLink` (D57).
 * A site path is a router link, so it stays in the tab and plays the page
 * transition (R17.1); a full URL opens a new tab with the up-right icon
 * (R17.2); anything else (mailto:, a bare #hash) stays a plain anchor.
 */
export function AppLink({
  href,
  children,
}: {
  href: string | undefined
  children?: ReactNode
}) {
  const kind = classifyHref(href)
  if (href && kind === 'site') return <Link to={href}>{children}</Link>
  if (href && kind === 'external') {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children} <ArrowUpRight />
      </a>
    )
  }
  return <a href={href}>{children}</a>
}
