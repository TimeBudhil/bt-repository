import { useEffect } from 'react'
import { hashTargetId } from '@/lib/hash-target'

function scrollToHash() {
  const id = hashTargetId(window.location.hash)
  if (id) document.getElementById(id)?.scrollIntoView()
}

/**
 * Scroll to the element named by the URL hash once the page has mounted (deep
 * links like `/#contact`) and on every later hash change. Smoothness comes from
 * CSS `scroll-behavior`, which is switched off under reduced motion (D9).
 */
export function useHashScroll() {
  useEffect(() => {
    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    return () => window.removeEventListener('hashchange', scrollToHash)
  }, [])
}
