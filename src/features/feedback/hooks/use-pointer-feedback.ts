import { useEffect } from 'react'
import {
  pointerFeedback,
  rippleGeometry,
} from '@/features/feedback/lib/pointer-feedback'
import { prefersReducedMotion } from '@/lib/reduced-motion'

/** Pure pointer-events:none overlay, removed when its CSS animation ends. */
function overlay(parent: Element, className: string) {
  const el = document.createElement('span')
  el.className = className
  el.setAttribute('aria-hidden', 'true')
  el.addEventListener('animationend', () => el.remove(), { once: true })
  parent.append(el)
  return el
}

function spawnRipple(target: HTMLElement, e: PointerEvent) {
  if (getComputedStyle(target).position === 'static') {
    target.style.position = 'relative'
  }
  const { size, left, top } = rippleGeometry(target.getBoundingClientRect(), {
    x: e.clientX,
    y: e.clientY,
  })
  const host = overlay(target, 'ripple-host')
  const dot = document.createElement('span')
  dot.className = 'ripple'
  dot.style.cssText = `width:${size}px;height:${size}px;left:${left}px;top:${top}px`
  host.append(dot)
  // The dot's animation ends the host's life; the host has none of its own.
  dot.addEventListener('animationend', () => host.remove(), { once: true })
}

/** One pointer listener for the app: Ripple on links/buttons, Click ring anywhere (D19). */
export function usePointerFeedback() {
  useEffect(() => {
    const down = (e: PointerEvent) => {
      const pressable =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>('a, button')
          : null
      const { ring, ripple: wantRipple } = pointerFeedback({
        button: e.button,
        reduced: prefersReducedMotion(),
        onPressable: pressable !== null,
      })
      if (wantRipple && pressable) spawnRipple(pressable, e)
      if (ring) {
        const el = overlay(document.body, 'click-ring')
        el.style.setProperty('--ring-x', `${e.clientX}px`)
        el.style.setProperty('--ring-y', `${e.clientY}px`)
      }
    }
    document.addEventListener('pointerdown', down)
    return () => document.removeEventListener('pointerdown', down)
  }, [])
}
