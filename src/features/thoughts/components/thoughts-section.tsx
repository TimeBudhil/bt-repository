import { ArrowRight } from '@/components/icons/arrows'
import { Link } from 'react-router-dom'
import { getThoughtList } from '@/features/thoughts/lib/load-thoughts'
import { thoughtHref } from '@/features/thoughts/lib/parse-thoughts'
import { formatThoughtDate } from '@/features/thoughts/lib/thought-date'

/** "Thoughts": every thought newest first, title left, date right. */
export function ThoughtsSection() {
  return (
    <ul>
      {getThoughtList().map(({ slug, title, date }) => (
        <li
          key={slug}
          className="thought-row flex items-baseline justify-between gap-4 py-2"
        >
          <Link
            to={thoughtHref(slug)}
            className="text-row text-ink hover:text-accent underline-offset-4 hover:underline"
          >
            {title}
            <ArrowRight className="nudge-in hidden" />
          </Link>
          <time
            dateTime={date}
            className="text-meta text-ink-muted shrink-0 tabular-nums"
          >
            {formatThoughtDate(date, 'short')}
          </time>
        </li>
      ))}
    </ul>
  )
}
