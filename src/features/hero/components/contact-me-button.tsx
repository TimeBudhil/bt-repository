import { Glass } from '@/components/glass/glass'
import { scrollToContact } from '@/features/hero/lib/contact-scroll'
import { prefersReducedMotion } from '@/lib/reduced-motion'

/**
 * "Contact me" in the shared glass's frosted mode (D25, D67), no arrow.
 * The app's pointer listener adds the Ripple to any button (R13.2); it lifts 2px on hover.
 */
export function ContactMeButton() {
  return (
    <div className="contact-me mt-6 w-fit">
      <Glass>
        <button
          type="button"
          onClick={() => scrollToContact(document, prefersReducedMotion())}
          className="text-ink-strong relative block rounded-full px-6 py-3 text-contact-me font-medium"
        >
          Contact me
        </button>
      </Glass>
    </div>
  )
}
