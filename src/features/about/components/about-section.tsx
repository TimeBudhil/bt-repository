import { getProfile } from '@/features/about/lib/load-profile'

/** "Who I am": bio paragraphs and skills grouped by category. */
export function AboutSection() {
  const { bio, skillGroups } = getProfile()

  return (
    <div>
      {bio.map((paragraph) => (
        <p key={paragraph} className="text-body text-ink mb-4 leading-[1.6]">
          {paragraph}
        </p>
      ))}
      <dl className="text-meta mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <dt className="text-ink-muted">{group.label}</dt>
            <dd className="text-ink">{group.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
