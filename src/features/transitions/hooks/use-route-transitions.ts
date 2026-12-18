import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Location } from 'react-router-dom'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { focusAfter, pageKindOf } from '@/features/transitions/lib/focus-after'
import { isTouchDevice } from '@/features/transitions/lib/touch-device'
import { whenPresent } from '@/features/transitions/lib/when-present'
import { runReveal, runSpill } from '@/features/transitions/lib/run-transition'
import {
  transitionKind,
  type TransitionKind,
} from '@/features/transitions/lib/transition-kind'

/** How long a cold thought page may take to mount before the reveal gives up. */
const PAGE_WAIT_MS = 10_000

/**
 * Returns the location to render. It follows `location`, except that going
 * back from a thought keeps the old page on screen until the Terracotta spill
 * covers it, and opening one keeps the main page on screen (`underlay`) while
 * the Circle reveal grows over it (D23). Browser Back/Forward goes through the same path (D27).
 * First load, refresh and the 404 never transition. Reduced motion and touch devices swap
 * instantly (R13.7, D27). Focus moves after each transition (D26, N2.5).
 */
export function useRouteTransitions(
  location: Location,
  isTransitionPath: (pathname: string) => boolean,
): { location: Location; underlay: Location | null } {
  const [shown, setShown] = useState(location)
  // The page being left stays rendered under a thought while it opens (AN5's overlay).
  const [underlay, setUnderlay] = useState<Location | null>(null)
  const busy = useRef(false)
  const pendingOpen = useRef<'reveal' | 'focus' | null>(null)

  useLayoutEffect(() => {
    if (shown.key === location.key) return
    const kind: TransitionKind | null =
      busy.current || prefersReducedMotion()
        ? null
        : transitionKind(shown.pathname, location.pathname, isTransitionPath, {
            touch: isTouchDevice(),
          })
    if (kind === 'back') {
      busy.current = true
      void runSpill(() => flushSync(() => setShown(location)))
        .catch(() => setShown(location))
        .finally(() => {
          busy.current = false
          focusAfter('back', document, pageKindOf(shown.pathname))
        })
      return
    }
    pendingOpen.current = kind === 'open' ? 'reveal' : null
    setUnderlay(kind === 'open' ? shown : null)
    // Instant swap; the reduced-motion and 404 cases still move focus.
    setShown(location)
    if (kind === null) {
      const instant = transitionKind(
        shown.pathname,
        location.pathname,
        isTransitionPath,
      )
      if (instant === 'open') pendingOpen.current = 'focus'
      else if (instant)
        queueMicrotask(() =>
          focusAfter(
            instant,
            document,
            pageKindOf(instant === 'back' ? shown.pathname : location.pathname),
          ),
        )
    }
  }, [location, shown, isTransitionPath])

  useEffect(() => {
    const pending = pendingOpen.current
    if (!pending) return
    pendingOpen.current = null
    // A cold first open lazy-loads the thought page, so it mounts after this
    // effect: wait for it before revealing or focusing (R13.6, N2.5).
    const waiting = whenPresent(
      () => document.querySelector<HTMLElement>('[data-page]'),
      (notify) => {
        const observer = new MutationObserver(notify)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => observer.disconnect()
      },
      PAGE_WAIT_MS,
    )
    void waiting.result.then(async (page) => {
      if (!page) {
        setUnderlay(null)
        return
      }
      if (pending === 'focus') {
        focusAfter('open', document, pageKindOf(shown.pathname))
        return
      }
      busy.current = true
      try {
        // The reveal animates the overlay the page sits in; the page itself
        // when there is none.
        const overlay = page.closest<HTMLElement>('[data-overlay]') ?? page
        await runReveal(overlay, () => {
          flushSync(() => setUnderlay(null))
          window.scrollTo({ top: 0, behavior: 'instant' })
        })
      } catch {
        setUnderlay(null)
        // The page stays visible; only the effect is lost.
      } finally {
        busy.current = false
        focusAfter('open', document, pageKindOf(shown.pathname))
      }
    })
  }, [shown])

  return { location: shown, underlay }
}
