import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from '@/components/icons/arrows'
import { Band } from '@/components/band'
import { Prose } from '@/components/prose'
import { projectPeriod } from '@/features/projects/lib/project-format'
import type { Project } from '@/features/projects/types/project'
import { PROJECT_HEADING_ID } from '@/lib/focus-ids'

/**
 * The shared header of a project page (title, dates, tech, repo and demo
 * links), with the page's blocks below it (R15.4, D56). Moves focus to the
 * heading when it opens (D26); on the Band, like the main and thought pages.
 */
export function ProjectPage({
  project,
  children,
}: {
  project: Project
  children?: ReactNode
}) {
  useEffect(() => {
    document.getElementById(PROJECT_HEADING_ID)?.focus({ preventScroll: true })
  }, [])

  const links = [
    { label: 'Repo', href: project.links.repo },
    { label: 'Demo', href: project.links.demo },
  ].filter((link) => link.href)

  return (
    <Band>
      <article data-page className="pt-hero pb-section">
        <Link
          to="/#projects"
          className="text-meta text-accent underline-offset-4 hover:underline"
        >
          <ArrowLeft /> Back to projects
        </Link>
        <h1
          id={PROJECT_HEADING_ID}
          tabIndex={-1}
          className="text-title text-ink-strong mt-6 font-semibold outline-none"
        >
          {project.title}
        </h1>
        <p className="text-meta text-ink-muted mt-1 tabular-nums">
          {projectPeriod(project)}
        </p>
        {project.tech.length > 0 && (
          <p className="text-meta text-ink-muted mt-1">
            {project.tech.join(' · ')}
          </p>
        )}
        {links.length > 0 && (
          <p className="text-meta mt-2 flex gap-4">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline-offset-4 hover:underline"
              >
                {label} <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </p>
        )}
        <Prose>{children}</Prose>
      </article>
    </Band>
  )
}
