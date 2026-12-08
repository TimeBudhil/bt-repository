import { useEffect, useState } from 'react'
import { nextActiveSection } from '@/features/header/lib/next-active-section'

/** The id of the section crossing the middle of the viewport, '' if none. */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState('')
  const key = ids.join('|')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        setActive((current) =>
          nextActiveSection(
            current,
            entries.map((e) => ({
              id: e.target.id,
              isIntersecting: e.isIntersecting,
              belowBand:
                !!e.rootBounds &&
                e.boundingClientRect.top > e.rootBounds.bottom,
            })),
            ids,
          ),
        ),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of key ? key.split('|') : []) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [key])

  return active
}
