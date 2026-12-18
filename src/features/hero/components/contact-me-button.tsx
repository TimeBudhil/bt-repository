import { ArrowRight } from '@/components/icons/arrows'
import { Glass } from '@/components/glass/glass'
import { scrollToContact } from '@/features/hero/lib/contact-scroll'
import { prefersReducedMotion } from '@/lib/reduced-motion'

/**
 * "Contact me" with an arrow in the shared liquid glass (D25, the one deliberate use outside the chrome, D18).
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
          Contact me <ArrowRight className="inline" />
        </button>
      </Glass>
    </div>
  )
}
