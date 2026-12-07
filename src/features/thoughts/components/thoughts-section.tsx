import { Link } from 'react-router-dom'
import { getThoughtList } from '../lib/load-thoughts'
import { thoughtHref } from '../lib/parse-thoughts'

const formatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

/** "Thoughts": every thought newest first, title left, date right. */
export function ThoughtsSection() {
  return (
    <ul>
      {getThoughtList().map(({ slug, title, date }) => (
        <li
          key={slug}
          className="flex items-baseline justify-between gap-4 py-2"
        >
          <Link
            to={thoughtHref(slug)}
            className="text-row text-ink hover:text-accent underline-offset-4 hover:underline"
          >
            {title}
          </Link>
          <time
            dateTime={date}
            className="text-meta text-ink-muted shrink-0 tabular-nums"
          >
            {formatter.format(new Date(`${date}T00:00:00Z`))}
          </time>
        </li>
      ))}
    </ul>
  )
}
