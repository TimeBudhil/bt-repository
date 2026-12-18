import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/icons/arrows'
import type { ImageMeta } from '@/features/projects/types/image-meta'
import type { Project } from '@/features/projects/types/project'
import { getFeaturedProjects } from '@/features/projects/lib/load-projects'
import {
  projectPreview,
  type PreviewImages,
} from '@/features/projects/lib/project-preview'
import { previewImages } from '@/features/projects/lib/load-preview-images'
import { projectPeriod } from '@/features/projects/lib/project-format'

/**
 * A row's preview (R16, D59): a small lazy thumbnail on phones and touch-only
 * devices, and from 640px on pointer devices an image that fades in beside the
 * row, fetched only once the row is hovered or focused. CSS shows one of the two.
 */
function RowPreview({ image }: { image: ImageMeta }) {
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt=""
      loading="lazy"
      decoding="async"
      className="project-thumb mt-3"
    />
  )
}

function Row({
  project,
  image,
}: {
  project: Project
  image: ImageMeta | undefined
}) {
  const [wanted, setWanted] = useState(false)
  const links = [
    { label: 'Repo', href: project.links.repo },
    { label: 'Demo', href: project.links.demo },
  ].filter((link) => link.href)
  return (
    <li
      className="project-row border-rule/70 py-6 first:pt-0 last:pb-0 [&:not(:first-child)]:border-t"
      onMouseEnter={image ? () => setWanted(true) : undefined}
      onFocus={image ? () => setWanted(true) : undefined}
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
      {image && (
        <>
          <RowPreview image={image} />
          <img
            src={wanted ? image.src : undefined}
            width={image.width}
            height={image.height}
            alt=""
            decoding="async"
            className="project-hover-preview"
          />
        </>
      )}
    </li>
  )
}

/** Project rows for the given projects, in the order given. */
export function ProjectRows({
  projects,
  images = previewImages,
}: {
  projects: readonly Project[]
  images?: PreviewImages
}) {
  return (
    <ul>
      {projects.map((project) => (
        <Row
          key={project.slug}
          project={project}
          image={projectPreview(project, images)}
        />
      ))}
    </ul>
  )
}

/** "Projects": featured projects as rows, in content order. */
export function ProjectsSection() {
  return <ProjectRows projects={getFeaturedProjects()} />
}
