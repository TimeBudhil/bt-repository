import { getProfile } from '../lib/load-profile'

/** "Who I am": bio, skills grouped by category, and current focus. */
export function AboutSection() {
  const { name, tagline, bio, skillGroups, currentFocus } = getProfile()

  return (
    <div>
      <p>
        {name} · {tagline}
      </p>
      {bio.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {currentFocus ? <p>{currentFocus}</p> : null}
      {skillGroups.map((group) => (
        <section key={group.label} aria-label={group.label}>
          <h3>{group.label}</h3>
          <ul>
            {group.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
