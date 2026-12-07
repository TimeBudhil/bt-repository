import { getEndorsements } from '@/features/endorsements/lib/load-endorsements'

/** Body of "Kind words": each endorsement as a plain quote with its caption. */
export function KindWordsSection() {
  return (
    <div className="grid gap-8">
      {getEndorsements().map(({ name, role, quote, linkedinUrl }) => (
        <figure key={linkedinUrl}>
          <blockquote className="text-body text-ink leading-[1.6]">
            <p>{`“${quote}”`}</p>
          </blockquote>
          <figcaption className="text-meta text-ink-muted mt-2">
            {role ? `— ${name}, ${role}` : `— ${name}`}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
