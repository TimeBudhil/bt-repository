interface HeroProps {
  name: string
  tagline: string
  /** Status line text; the line is hidden when empty. */
  currentFocus?: string
}

/** Page hero: name, tagline and the current-focus status line. */
export function Hero({ name, tagline, currentFocus }: HeroProps) {
  return (
    <header className="mx-auto max-w-page px-gutter py-hero">
      <h1 className="text-name font-semibold tracking-tight text-ink-strong">
        {name}
      </h1>
      <p className="mt-4 max-w-xl text-tagline text-ink-soft">{tagline}</p>
      {currentFocus ? (
        <p className="mt-8 inline-flex items-center gap-2 text-meta text-ink-soft">
          <span className="size-2 shrink-0 rounded-full bg-accent-decor" />
          {currentFocus}
        </p>
      ) : null}
    </header>
  )
}
