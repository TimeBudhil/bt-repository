import { ArrowUpRight } from '@/components/icons/arrows'
import { useRef, useState } from 'react'
import { createCopier } from '@/features/contact/lib/copy-address'
import { buildContactItems } from '@/features/contact/lib/contact-items'
import { getContact } from '@/features/contact/lib/load-contact'
import type { Contact } from '@/features/contact/types/contact'
import type { ContactItem } from '@/features/contact/lib/contact-items'

const itemClass =
  'contact-link group text-ink-strong relative isolate -mx-3 flex items-center gap-3 rounded-2xl px-3 py-2'

/** Always composited; only opacity animates (N1.5, R12.4). */
const HoverPill = () => (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-contact-hover opacity-0 transition-opacity duration-200 backdrop-blur-contact-hover backdrop-saturate-contact-hover backdrop-brightness-contact-hover [will-change:opacity] group-hover:opacity-100 group-focus-visible:opacity-100"
  />
)

const Logo = ({ path }: { path: string }) => (
  <svg viewBox="0 0 24 24" className="size-7 shrink-0 fill-current" aria-hidden>
    <path d={path} />
  </svg>
)

const actionIconProps = {
  viewBox: '0 0 24 24',
  className: 'text-ink-muted size-5 shrink-0',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

/** Two overlapping squares, drawn in the current text colour. */
const CopyIcon = () => (
  <svg data-icon="copy" {...actionIconProps}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
)

/** Checkmark in the copy icon's box, shown in its place after a copy. */
const CheckIcon = () => (
  <svg data-icon="check" {...actionIconProps}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

/** The email item: copies the address, swaps to a checkmark for 2s, selects it if the clipboard is blocked (D61). */
function CopyEmailItem({ item }: { item: ContactItem }) {
  const [copied, setCopied] = useState(false)
  const handle = useRef<HTMLSpanElement>(null)
  const copier = useRef<ReturnType<typeof createCopier>>(null)
  const copy = () => {
    copier.current ??= createCopier({
      address: item.handle,
      writeText: navigator.clipboard?.writeText.bind(navigator.clipboard),
      select: () => {
        if (!handle.current) return
        const range = document.createRange()
        range.selectNodeContents(handle.current)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      },
      onCopied: setCopied,
    })
    void copier.current()
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      className={`${itemClass} cursor-pointer text-left`}
    >
      <HoverPill />
      <Logo path={item.iconPath} />
      <span className="flex flex-col leading-tight">
        <span className="font-medium">{item.name}</span>
        <span
          ref={handle}
          className="text-ink-muted text-sm break-all select-text"
        >
          {item.handle}
        </span>
      </span>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}

/** Contact items: logo, name and handle, with a glass-coloured hover pill. */
export function ContactItems({ contact }: { contact: Contact }) {
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-4">
      {buildContactItems(contact).map((item) => (
        <li key={item.name}>
          {item.href ? (
            <a
              href={item.href}
              {...(item.external
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
              className={itemClass}
            >
              <HoverPill />
              <Logo path={item.iconPath} />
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
          ) : (
            <CopyEmailItem item={item} />
          )}
        </li>
      ))}
    </ul>
  )
}

export function ContactSection() {
  return <ContactItems contact={getContact()} />
}
