import { Link } from 'react-router-dom'

/** Shown for any unknown path or thought slug (R7.3). */
export function NotFoundPage() {
  return (
    <section className="pt-hero pb-section">
      <p className="text-label text-ink-muted">404</p>
      <h1 className="text-title text-ink-strong mt-2 font-semibold">
        Page not found
      </h1>
      <p className="text-body text-ink mt-4">
        That page doesn't exist or has moved.
      </p>
      <Link
        to="/"
        className="text-body text-accent mt-6 inline-block underline underline-offset-4"
      >
        Go home
      </Link>
    </section>
  )
}
