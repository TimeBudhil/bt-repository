import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { Glass } from '@/components/glass/glass'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { useActiveSection } from '../hooks/use-active-section'
import { shouldRestoreMenuFocus } from '../lib/menu-focus'
import { menuScrollBehavior } from '../lib/menu-scroll'

export type NavItem = { href: string; label: string }

/** `/#id` -> `id`, for matching a nav item to its section. */
const idOf = (href: string) => href.slice(href.indexOf('#') + 1)

/**
 * The sticky glass pill: BT plus one link per nav item from 768px up; below
 * that, BT plus a menu button opening a native `<dialog>` glass sheet (D10, D14).
 */
export function SiteHeader({ items }: { items: readonly NavItem[] }) {
  const active = useActiveSection(items.map((item) => idOf(item.href)))
  const dialogRef = useRef<HTMLDialogElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closedByLinkPick = useRef(false)

  // Close first, then scroll, so the jump isn't fighting the modal's scroll lock.
  const pickLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    closedByLinkPick.current = true
    dialogRef.current?.close()
    // Off the main page there is nothing to scroll to: let the link navigate
    // to `/#id`, and the main page scrolls to it on load.
    if (window.location.pathname !== '/') return
    event.preventDefault()
    const id = idOf(href)
    const reduce = prefersReducedMotion()
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: menuScrollBehavior(reduce) })
    history.replaceState(null, '', `/#${id}`)
  }

  return (
    <header className="sticky top-4 z-40 mx-auto flex w-fit max-w-[calc(100%-2rem)] justify-center">
      <Glass className="flex items-center gap-1 overflow-x-auto px-2 py-2 text-meta text-ink-strong">
        <a href="/#top" className="rounded-full px-3 py-1.5 font-semibold">
          BT
        </a>
        <nav
          aria-label="Sections"
          className="hidden items-center gap-1 md:flex"
        >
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
        <button
          type="button"
          ref={menuButtonRef}
          aria-haspopup="dialog"
          onClick={() => {
            closedByLinkPick.current = false
            dialogRef.current?.showModal()
          }}
          className="rounded-full px-3 py-1.5 md:hidden"
        >
          Menu
        </button>
      </Glass>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="menu-sheet"
        onClose={() => {
          // Esc, Close and backdrop clicks all end up here.
          if (shouldRestoreMenuFocus(closedByLinkPick.current))
            menuButtonRef.current?.focus()
        }}
        onClick={(event) => {
          // A click on the dialog box itself is a click on the backdrop.
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
      >
        {/* Same .glass surface; the refraction filter is already defined by the pill's Glass. */}
        <div className="glass flex flex-col gap-1 p-3 text-body text-ink-strong">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => dialogRef.current?.close()}
            className="self-end rounded-full px-3 py-1.5 text-meta"
          >
            Close
          </button>
          <nav aria-label="Sections" className="flex flex-col gap-1">
            {items.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={(event) => pickLink(event, href)}
                className="rounded-full px-4 py-2.5"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  )
}
