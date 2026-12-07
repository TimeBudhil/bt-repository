import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { hashTargetId } from '@/lib/hash-target'
import { hashScrollBehavior } from './hash-scroll-behavior'

function scrollToHash(behavior: ScrollBehavior) {
  const id = hashTargetId(window.location.hash)
  if (id) document.getElementById(id)?.scrollIntoView({ behavior })
}

/**
 * Scroll to the element named by the URL hash once the page has mounted (deep
 * links like `/#contact`), after every navigation (including Back/Forward), and
 * on later hash changes. Arriving on a page jumps instantly; in-page hash
 * changes use CSS `scroll-behavior`, switched off under reduced motion (D9).
 */
export function useHashScroll() {
  // `key` changes on every navigation, POP included, so Back/Forward scroll too.
  const { pathname, hash, key } = useLocation()
  const previousPathname = useRef<string | null>(null)
  useEffect(() => {
    scrollToHash(hashScrollBehavior(previousPathname.current, pathname))
    previousPathname.current = pathname
  }, [pathname, hash, key])
  useEffect(() => {
    const onHashChange = () => scrollToHash('auto')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
}
