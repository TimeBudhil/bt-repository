import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { HERO_SELECTOR } from '@/lib/hero-selector'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { nextHeaderHidden } from '@/features/header/lib/header-visibility'

/**
 * Slides the header pill away on scrolling down past the Hero and back on any scroll up
 * (R5.6), ported from the AN5 prototype's Header: a scroll listener plus `focusin`, the
 * transform and transition written straight to the element. Mouse clicks leave focus on the
 * link, so only keyboard focus (`:focus-visible`) keeps the pill on screen.
 */
export function useHeaderVisibility(
  headerRef: RefObject<HTMLElement | null>,
  menuOpen: boolean,
) {
  const menuOpenRef = useRef(menuOpen)
  const setHidden = useRef<(hidden: boolean) => void>(() => {})

  useEffect(() => {
    menuOpenRef.current = menuOpen
    if (menuOpen) setHidden.current(false)
  }, [menuOpen])

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    let hidden = false
    let prevY = window.scrollY
    setHidden.current = (next) => {
      hidden = next
      el.style.transition = prefersReducedMotion()
        ? 'none'
        : 'transform var(--duration-header-slide) var(--ease-header-slide)'
      el.style.transform = next
        ? 'translateY(var(--header-hide-offset))'
        : 'none'
    }
    const onScroll = () => {
      const y = window.scrollY
      const hero = document.querySelector<HTMLElement>(HERO_SELECTOR)
      const active = document.activeElement
      const focusInside =
        !!active && el.contains(active) && active.matches(':focus-visible')
      const next = nextHeaderHidden({
        hidden,
        scrollY: y,
        prevY,
        heroBottom: hero ? hero.getBoundingClientRect().bottom + y : null,
        viewportHeight: window.innerHeight,
        menuOpen: menuOpenRef.current,
        focusInside,
      })
      if (next !== hidden) setHidden.current(next)
      prevY = y
    }
    const onFocusIn = () => setHidden.current(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('focusin', onFocusIn)
    return () => {
      window.removeEventListener('scroll', onScroll)
      el.removeEventListener('focusin', onFocusIn)
    }
  }, [headerRef])
}
