import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import { HERO_SELECTOR } from '@/lib/hero-selector'
import {
  headerRevealInstant,
  headerShown,
} from '@/features/header/lib/header-visibility'

/**
 * Whether the header pill is shown, from scrolling, the menu and focus (R5.6).
 * The Hero is found by `data-hero`; off the main page its bottom is 0.
 */
export function useHeaderVisibility(
  headerRef: RefObject<HTMLElement | null>,
  menuOpen: boolean,
): { shown: boolean; instant: boolean } {
  const [scroll, setScroll] = useState({ y: 0, prev: 0, heroBottom: 0 })
  const [focusInside, setFocusInside] = useState(false)
  const [forced, setForced] = useState(false)

  useEffect(() => {
    let prev = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setForced(false)
      const hero = document.querySelector(HERO_SELECTOR)
      const heroBottom = hero ? hero.getBoundingClientRect().bottom + y : 0
      setScroll({ y, prev, heroBottom })
      prev = y
    }
    // Tab moves focus after keydown, so showing here beats focus landing.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') setForced(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown, true)
    }
  }, [])

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const onIn = () => setFocusInside(true)
    const onOut = (event: FocusEvent) => {
      if (!el.contains(event.relatedTarget as Node | null))
        setFocusInside(false)
    }
    el.addEventListener('focusin', onIn)
    el.addEventListener('focusout', onOut)
    return () => {
      el.removeEventListener('focusin', onIn)
      el.removeEventListener('focusout', onOut)
    }
  }, [headerRef])

  const shown =
    forced ||
    headerShown({
      scrollY: scroll.y,
      prevY: scroll.prev,
      heroBottom: scroll.heroBottom,
      menuOpen,
      focusInside,
    })
  return { shown, instant: headerRevealInstant({ forced, focusInside }) }
}
