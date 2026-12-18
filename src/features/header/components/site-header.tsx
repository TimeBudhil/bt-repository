import { useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Glass } from '@/components/glass/glass'
import { GLASS } from '@/components/glass/glass-settings'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { useActiveSection } from '@/features/header/hooks/use-active-section'
import { useHeaderVisibility } from '@/features/header/hooks/use-header-visibility'
import { menuScrollBehavior } from '@/features/header/lib/menu-scroll'
import { navDotPlacement } from '@/features/header/lib/nav-dot'
import { MenuIcon } from '@/components/icons/menu'
import { ThemeSwitch } from '@/components/theme-switch'

/** One header link: the section's anchor id, its `/#id` href and label. */
export type NavItem = { id: string; href: string; label: string }

/** Moves the Nav dot under the active link; `instant` skips the glide. */
function placeNavDot(nav: HTMLElement, dot: HTMLElement, instant: boolean) {
  const link = nav.querySelector<HTMLElement>('a[aria-current]')
  if (!link) {
    dot.style.opacity = '0'
    return
  }
  const { x, y } = navDotPlacement({
    left: link.offsetLeft,
    top: link.offsetTop,
    width: link.offsetWidth,
    height: link.offsetHeight,
  })
  const jump = instant || dot.style.opacity !== '1'
  if (jump) dot.style.transition = 'none'
  dot.style.translate = `${x}px ${y}px`
  if (jump) {
    void dot.offsetWidth
    dot.style.transition = ''
  }
  dot.style.opacity = '1'
}

/**
 * The sticky glass pill: the monogram (BT) plus one link per nav item from 640px up; below
 * that, the monogram plus a menu button opening a native `<dialog>` glass sheet (D10, D14).
 */
export function SiteHeader({
  items,
  monogram,
}: {
  items: readonly NavItem[]
  /** The owner's initials, from the profile (R3.4). */
  monogram: string
}) {
  const active = useActiveSection(items.map((item) => item.id))
  const dialogRef = useRef<HTMLDialogElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  useHeaderVisibility(headerRef, menuOpen)
  const closedByLinkPick = useRef(false)
  const navRef = useRef<HTMLElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)

  // Nav dot (D19): sits under the active link and glides there; the first
  // placement and real resizes are instant. Reduced motion removes the glide in CSS.
  useLayoutEffect(() => {
    const nav = navRef.current
    const dot = dotRef.current
    if (nav && dot) placeNavDot(nav, dot, false)
  }, [active])
  // One observer for the header's life: a new one per `active` would fire on
  // observe() and cancel the glide with an instant placement.
  useLayoutEffect(() => {
    const nav = navRef.current
    const dot = dotRef.current
    if (!nav || !dot) return
    const observer = new ResizeObserver(() => placeNavDot(nav, dot, true))
    observer.observe(nav)
    return () => observer.disconnect()
  }, [])

  // Close first, then scroll, so the jump isn't fighting the modal's scroll lock.
  const pickLink = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    closedByLinkPick.current = true
    dialogRef.current?.close()
    // Off the main page there is nothing to scroll to: let the link navigate
    // to `/#id`, and the main page scrolls to it on load.
    if (window.location.pathname !== '/') return
    event.preventDefault()
    const reduce = prefersReducedMotion()
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: menuScrollBehavior(reduce) })
    history.replaceState(null, '', `/#${id}`)
  }

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-4 z-40 mx-auto flex w-fit max-w-[calc(100%-2*var(--space-edge))] justify-center"
    >
      <Glass
        animateResize
        className="flex items-center gap-1 overflow-x-auto px-2 py-2 text-meta text-ink-strong"
      >
        <a href="/#top" className="rounded-pill px-3 py-1.5 font-semibold">
          {monogram}
        </a>
        <nav
          ref={navRef}
          aria-label="Sections"
          className="relative hidden items-center gap-1 sm:flex"
        >
          <span ref={dotRef} aria-hidden="true" className="nav-dot" />
          {items.map(({ id, href, label }) => (
            <a
              key={id}
              href={href}
              aria-current={active === id ? 'location' : undefined}
              className="rounded-pill relative z-10 px-3 py-1.5 whitespace-nowrap transition-colors duration-150 hover:bg-nav-hover"
            >
              {label}
            </a>
          ))}
        </nav>
        <ThemeSwitch />
        <button
          type="button"
          ref={menuButtonRef}
          aria-haspopup="dialog"
          aria-label="Menu"
          onClick={() => {
            closedByLinkPick.current = false
            dialogRef.current?.showModal()
            setMenuOpen(true)
          }}
          className="rounded-pill px-3 py-1.5 sm:hidden"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </Glass>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="menu-sheet"
        onClose={() => {
          setMenuOpen(false)
          // Esc, Close and backdrop clicks return focus to the Menu button;
          // a picked link leaves it, since the page scrolls to the section.
          if (!closedByLinkPick.current) menuButtonRef.current?.focus()
        }}
        onClick={(event) => {
          // A click on the dialog box itself is a click on the backdrop.
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
      >
        <Glass
          radius={GLASS.sheetRadius}
          className="flex flex-col gap-1 p-3 text-body text-ink-strong"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => dialogRef.current?.close()}
            className="self-end rounded-pill px-3 py-1.5 text-meta"
          >
            Close
          </button>
          <nav aria-label="Sections" className="flex flex-col gap-1">
            {items.map(({ id, href, label }) => (
              <a
                key={id}
                href={href}
                onClick={(event) => pickLink(event, id)}
                className="rounded-pill px-4 py-2.5"
              >
                {label}
              </a>
            ))}
          </nav>
        </Glass>
      </dialog>
    </header>
  )
}
