import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/icons/arrows'
import type { Project } from '@/features/projects/types/project'
import { getFeaturedProjects } from '@/features/projects/lib/load-projects'
import { projectPeriod } from '@/features/projects/lib/project-format'

/** Project rows for the given projects, in the order given. */
export function ProjectRows({ projects }: { projects: readonly Project[] }) {
  return (
    <ul>
      {projects.map((project) => {
        const links = [
          { label: 'Repo', href: project.links.repo },
          { label: 'Demo', href: project.links.demo },
        ].filter((link) => link.href)
        return (
          <li
            key={project.slug}
            className="border-rule/70 py-6 first:pt-0 last:pb-0 [&:not(:first-child)]:border-t"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-project-title text-ink-strong font-display tracking-display">
                <Link
                  to={`/projects/${project.slug}`}
                  className="text-ink-strong hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="text-meta text-ink-muted shrink-0 tabular-nums">
                {projectPeriod(project)}
              </p>
            </div>
            <p className="text-row text-ink-soft mt-2">{project.summary}</p>
            {links.length > 0 && (
              <p className="text-meta mt-2 flex gap-4">
                {links.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link text-ink-muted hover:text-accent"
                  >
                    {label} <ArrowUpRight className="nudge-arrow inline" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </p>
            )}
            {project.tech.length > 0 && (
              <p className="text-meta text-ink-muted mt-2">
                {project.tech.join(' · ')}
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** "Projects": featured projects as rows, in content order. */
export function ProjectsSection() {
  return <ProjectRows projects={getFeaturedProjects()} />
}
