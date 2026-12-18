import type { ReactNode } from 'react'

/** One titled step of a project page (R15.4). */
export function Step({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="space-y-4 pt-4">
      <h2 className="text-project-title text-ink-strong font-display tracking-display">
        {title}
      </h2>
      {children}
    </section>
  )
}
