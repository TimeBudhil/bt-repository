import Markdown from 'react-markdown'
import { Link, useParams } from 'react-router-dom'
import { NotFoundPage } from '@/components/not-found-page'
import { getThoughts } from '../lib/load-thought-bodies'
import { toParagraphs } from '../lib/paragraphs'

const formatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

/**
 * One thought at `/thoughts/:slug`. Imports the bodies, so it is only ever
 * loaded lazily (R7.4); an unknown slug shows the 404 (R7.3).
 */
export default function ThoughtPage() {
  const { slug = '' } = useParams()
  const thought = getThoughts().getBySlug(slug)
  if (!thought) return <NotFoundPage />

  return (
    <article className="max-w-prose pt-hero pb-section">
      <Link
        to="/#thoughts"
        className="text-meta text-accent underline-offset-4 hover:underline"
      >
        ← Back to thoughts
      </Link>
      <h1 className="text-title text-ink-strong mt-6 font-semibold">
        {thought.title}
      </h1>
      <time
        dateTime={thought.date}
        className="text-meta text-ink-muted mt-1 block tabular-nums"
      >
        {formatter.format(new Date(`${thought.date}T00:00:00Z`))}
      </time>
      <div className="text-body text-ink mt-8 space-y-4 [&_a]:text-accent [&_a]:underline [&_code]:text-ink-strong">
        {thought.format === 'md' ? (
          <Markdown>{thought.body}</Markdown>
        ) : (
          toParagraphs(thought.body).map((p) => (
            <p key={p} className="whitespace-pre-line">
              {p}
            </p>
          ))
        )}
      </div>
    </article>
  )
}
