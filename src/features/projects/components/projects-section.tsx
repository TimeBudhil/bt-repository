import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/icons/arrows'
import type { ImageMeta } from '@/features/projects/types/image-meta'
import type { Project } from '@/features/projects/types/project'
import { getFeaturedProjects } from '@/features/projects/lib/load-projects'
import {
  placePreview,
  projectPreview,
  type Point,
  type PreviewImages,
} from '@/features/projects/lib/project-preview'
import { previewImages } from '@/features/projects/lib/load-preview-images'
import { projectPeriod } from '@/features/projects/lib/project-format'

/** A CSS length ("1.5rem" or "24px") in pixels. */
function lengthToPx(value: string): number {
  const n = parseFloat(value)
  if (value.trim().endsWith('rem')) {
    return n * parseFloat(getComputedStyle(document.documentElement).fontSize)
  }
  return n
}

/**
 * A row's preview (R16, D59): a small lazy thumbnail on phones and touch-only
 * devices, and from 640px on pointer devices an image that fades in at the
 * mouse pointer and follows it (beside the row on keyboard focus), kept inside
 * the viewport, fetched only once the row is hovered or focused. CSS shows one
 * of the two; the position moves by transform only (D19).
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
  const rowRef = useRef<HTMLLIElement>(null)
  const previewRef = useRef<HTMLImageElement>(null)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Move the preview to `anchor`, at most once per frame.
  function follow(anchor: () => Point) {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const el = previewRef.current
      if (!el) return
      const gap = lengthToPx(
        getComputedStyle(el).getPropertyValue('--preview-offset'),
      )
      const { x, y } = placePreview({
        anchor: anchor(),
        size: { width: el.offsetWidth, height: el.offsetHeight },
        viewport: { width: window.innerWidth, height: window.innerHeight },
        offset: gap,
        margin: gap / 2,
      })
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    })
  }
  const followPointer = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return
    const point = { x: e.clientX, y: e.clientY }
    setWanted(true)
    follow(() => point)
  }
  const besideRow = () => {
    setWanted(true)
    follow(() => {
      const r = rowRef.current?.getBoundingClientRect()
      return { x: r?.right ?? 0, y: r?.top ?? 0 }
    })
  }
  const links = [
    { label: 'Repo', href: project.links.repo },
    { label: 'Demo', href: project.links.demo },
  ].filter((link) => link.href)
  return (
    <li
      className="project-row border-rule/70 py-6 first:pt-0 last:pb-0 [&:not(:first-child)]:border-t"
      ref={rowRef}
      onPointerEnter={image ? followPointer : undefined}
      onPointerMove={image ? followPointer : undefined}
      onFocus={image ? besideRow : undefined}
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
            ref={previewRef}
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
