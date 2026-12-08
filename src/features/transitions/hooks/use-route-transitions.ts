import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Location } from 'react-router-dom'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { focusAfter } from '@/features/transitions/lib/focus-after'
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
  const pendingOpen = useRef<'reveal' | 'focus' | null>(null)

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
    pendingOpen.current = kind === 'open' ? 'reveal' : null
    // Instant swap; the reduced-motion and 404 cases still move focus.
    setShown(location)
    if (kind === null) {
      const instant = transitionKind(
        shown.pathname,
        location.pathname,
        isTransitionPath,
      )
      if (instant === 'open') pendingOpen.current = 'focus'
      else if (instant) queueMicrotask(() => focusAfter(instant, document))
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
      if (!page) return
      if (pending === 'focus') {
        focusAfter('open', document)
        return
      }
      busy.current = true
      try {
        await runReveal(page)
      } catch {
        // The page stays visible; only the effect is lost.
      } finally {
        busy.current = false
        focusAfter('open', document)
      }
    })
  }, [shown])

  return shown
}
