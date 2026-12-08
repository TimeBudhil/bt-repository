import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Location } from 'react-router-dom'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { focusAfter } from '@/features/transitions/lib/focus-after'
import { runReveal, runSpill } from '@/features/transitions/lib/run-transition'
import {
  transitionKind,
  type TransitionKind,
} from '@/features/transitions/lib/transition-kind'

/**
 * Returns the location to render. It follows `location`, except that going
 * back from a thought keeps the old page on screen until the Terracotta spill
 * covers it (D23). Browser Back/Forward goes through the same path (D27).
 * First load, refresh and the 404 never transition. Reduced motion swaps
 * instantly (R13.7). Focus moves after each transition (D26, N2.5).
 */
export function useRouteTransitions(
  location: Location,
  isTransitionPath: (pathname: string) => boolean,
): Location {
  const [shown, setShown] = useState(location)
  const busy = useRef(false)
  const pendingOpen = useRef(false)

  useLayoutEffect(() => {
    if (shown.key === location.key) return
    const kind: TransitionKind | null =
      busy.current || prefersReducedMotion()
        ? null
        : transitionKind(shown.pathname, location.pathname, isTransitionPath)
    if (kind === 'back') {
      busy.current = true
      void runSpill(() => flushSync(() => setShown(location)))
        .catch(() => setShown(location))
        .finally(() => {
          busy.current = false
          focusAfter('back', document)
        })
      return
    }
    pendingOpen.current = kind === 'open'
    // Instant swap; the reduced-motion and 404 cases still move focus.
    setShown(location)
    if (kind === null) {
      const instant = transitionKind(
        shown.pathname,
        location.pathname,
        isTransitionPath,
      )
      if (instant) queueMicrotask(() => focusAfter(instant, document))
    }
  }, [location, shown, isTransitionPath])

  useEffect(() => {
    if (!pendingOpen.current) return
    pendingOpen.current = false
    const page = document.querySelector<HTMLElement>('[data-page]')
    if (!page) return
    busy.current = true
    void runReveal(page)
      .catch(() => undefined)
      .finally(() => {
        busy.current = false
        focusAfter('open', document)
      })
  }, [shown])

  return shown
}
