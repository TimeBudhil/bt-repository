import { ArrowUpRight } from '@/components/icons/arrows'
import { buildContactItems } from '@/features/contact/lib/contact-items'
import { getContact } from '@/features/contact/lib/load-contact'
import type { Contact } from '@/features/contact/types/contact'

/** Contact items: logo, name and handle, with a glass-coloured hover pill. */
export function ContactItems({ contact }: { contact: Contact }) {
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-4">
      {buildContactItems(contact).map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="contact-link group text-ink-strong relative isolate -mx-3 flex items-center gap-3 rounded-2xl px-3 py-2"
          >
            {/* Always composited; only opacity animates (N1.5, R12.4). */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-contact-hover opacity-0 transition-opacity duration-200 backdrop-blur-contact-hover backdrop-saturate-contact-hover backdrop-brightness-contact-hover [will-change:opacity] group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <svg
              viewBox="0 0 24 24"
              className="size-7 shrink-0 fill-current"
              aria-hidden
            >
              <path d={item.iconPath} />
            </svg>
            <span className="flex flex-col leading-tight">
              <span className="font-medium">{item.name}</span>
              <span className="text-ink-muted text-sm break-all">
                {item.handle}
              </span>
            </span>
            <ArrowUpRight className="nudge-in nudge-in-contact hidden" />
            {item.external && (
              <span className="sr-only"> (opens in a new tab)</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function ContactSection() {
  return <ContactItems contact={getContact()} />
}
