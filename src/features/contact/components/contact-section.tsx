import { buildContactSentence } from '@/features/contact/lib/contact-sentence'
import { getContact } from '@/features/contact/lib/load-contact'

/** Contact: one sentence with inline underlined links. */
export function ContactSection() {
  const parts = buildContactSentence(getContact())

  return (
    <p className="text-body text-ink leading-[1.6]">
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          part
        ) : (
          <a
            key={index}
            href={part.href}
            {...(part.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="text-accent underline underline-offset-4 transition-colors duration-150"
          >
            {part.label}
            {part.external && (
              <span className="sr-only"> (opens in a new tab)</span>
            )}
          </a>
        ),
      )}
    </p>
  )
}
