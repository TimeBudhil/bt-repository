import type { ReactNode } from 'react'

type RailProps = {
  /** Anchor id, e.g. `about` -> `/#about`. */
  id: string
  /** Section label, rendered as the heading in the left column. */
  label: string
  children: ReactNode
}

/**
 * One rail row: the label on the left (sticky from 768px), content on the
 * right, a top rule above. Stacks, with the label scrolling away, below 768px.
 */
export function Rail({ id, label, children }: RailProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className="border-rule py-section grid scroll-mt-header-clear gap-4 border-t outline-none md:grid-cols-[var(--size-rail)_1fr] md:gap-x-rail-gap"
    >
      <h2 className="text-section-label text-ink-muted font-medium md:sticky md:top-header-clear md:self-start">
        {label}
      </h2>
      <div>{children}</div>
    </section>
  )
}
