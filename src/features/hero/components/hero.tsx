import { ContactMeButton } from './contact-me-button'
import type { ProfileSummary } from '@/lib/profile-meta'

/** Page hero: name, tagline and the current-focus status line. */
export function Hero({ name, tagline, currentFocus }: ProfileSummary) {
  return (
    <header data-hero className="mx-auto max-w-page px-gutter py-hero">
      <h1 className="text-name font-display tracking-display text-ink-strong">
        {name}
      </h1>
      <p className="mt-4 max-w-tagline text-tagline text-ink-soft">{tagline}</p>
      {currentFocus ? (
        <p className="mt-8 text-meta text-ink-soft">{currentFocus}</p>
      ) : null}
      <ContactMeButton />
    </header>
  )
}
