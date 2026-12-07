import { Glass } from '@/components/glass/glass'
import { useActiveSection } from '../hooks/use-active-section'

export type NavItem = { href: string; label: string }

/** `/#id` -> `id`, for matching a nav item to its section. */
const idOf = (href: string) => href.slice(href.indexOf('#') + 1)

/**
 * The sticky glass pill: BT plus one link per nav item. Task 12 swaps the
 * link row for the BT + menu sheet below 768px; the pill and links stay here.
 */
export function SiteHeader({ items }: { items: readonly NavItem[] }) {
  const active = useActiveSection(items.map((item) => idOf(item.href)))

  return (
    <header className="sticky top-4 z-40 mx-auto flex w-fit max-w-[calc(100%-2rem)] justify-center">
      <Glass className="flex items-center gap-1 overflow-x-auto px-2 py-2 text-meta text-ink-strong">
        <a href="/#top" className="rounded-full px-3 py-1.5 font-semibold">
          BT
        </a>
        <nav aria-label="Sections" className="flex items-center gap-1">
          {items.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === idOf(href) ? 'location' : undefined}
              className={`rounded-full px-3 py-1.5 whitespace-nowrap transition-colors duration-150 ${
                active === idOf(href) ? 'bg-nav-active' : 'hover:bg-nav-hover'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </Glass>
    </header>
  )
}
