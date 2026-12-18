import type { ReactNode } from 'react'

/** Reading-text styling shared by thought and project pages. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="text-body text-ink mt-8 space-y-4 [&_a]:text-accent [&_a]:underline [&_code]:text-ink-strong">
      {children}
    </div>
  )
}
