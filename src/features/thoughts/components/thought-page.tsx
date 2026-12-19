import { ArrowLeft } from '@/components/icons/arrows'
import { useEffect } from 'react'
import Markdown from 'react-markdown'
import { Link, useParams } from 'react-router-dom'
import { markdownComponents } from '@/components/markdown-components'
import { Band } from '@/components/band'
import { Prose } from '@/components/prose'
import { NotFoundPage } from '@/components/not-found-page'
import { getThoughts } from '@/features/thoughts/lib/load-thought-bodies'
import { toParagraphs } from '@/features/thoughts/lib/paragraphs'
import { THOUGHT_HEADING_ID } from '@/lib/focus-ids'
import { formatThoughtDate } from '@/features/thoughts/lib/thought-date'

/**
 * One thought at `/thoughts/:slug`. Imports the bodies, so it is only ever
 * loaded lazily (R7.4); an unknown slug shows the 404 (R7.3).
 */
export default function ThoughtPage({
  profileTitle,
}: {
  /** The site's base tab title, from the profile title helper (R3.4). */
  profileTitle: string
}) {
  const { slug = '' } = useParams()
  const thought = getThoughts().getBySlug(slug)
  const title = thought?.title

  // Tab title `<thought title> · <profile name>`; leaving restores the profile
  // title (D47, R3.4).
  useEffect(() => {
    if (!title) return
    const base = profileTitle
    document.title = `${title} · ${base}`
    return () => {
      document.title = base
    }
  }, [title, profileTitle])

  // Keep thought pages out of search results with a robots meta tag, removed
  // on leaving so the main page stays indexable (N4.4, D39).
  useEffect(() => {
    if (!title) return
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => {
      meta.remove()
    }
  }, [title])

  if (!thought) return <NotFoundPage />

  return (
    <Band>
      <article data-page className="pt-hero pb-section">
        <Link
          to="/#thoughts"
          className="text-meta text-accent underline-offset-4 hover:underline"
        >
          <ArrowLeft /> Back to thoughts
        </Link>
        <h1
          id={THOUGHT_HEADING_ID}
          tabIndex={-1}
          className="text-title text-ink-strong mt-6 font-semibold outline-none"
        >
          {thought.title}
        </h1>
        <time
          dateTime={thought.date}
          className="text-meta text-ink-muted mt-1 block tabular-nums"
        >
          {formatThoughtDate(thought.date, 'long')}
        </time>
        <Prose>
          {thought.format === 'md' ? (
            <Markdown components={markdownComponents}>{thought.body}</Markdown>
          ) : (
            toParagraphs(thought.body).map((p) => (
              <p key={p} className="whitespace-pre-line">
                {p}
              </p>
            ))
          )}
        </Prose>
      </article>
    </Band>
  )
}
