import { Suspense, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { NotFoundPage } from '@/components/not-found-page'
import { getProjectPage } from '@/features/projects/lib/load-project-pages'
import { getProjects } from '@/features/projects/lib/load-projects'

/**
 * One project at `/projects/:slug`. Imports the page loader, so it is only
 * ever loaded lazily (R15.3); an unknown slug shows the 404.
 */
export default function ProjectRoute({
  profileTitle,
}: {
  /** The site's base tab title, from the profile title helper (R3.4). */
  profileTitle: string
}) {
  const { slug = '' } = useParams()
  const project = getProjects().find((p) => p.slug === slug)
  const title = project?.title

  // Tab title `<project title> · <profile name>`; leaving restores the profile
  // title (D47). No robots meta: project pages stay indexable (D58).
  useEffect(() => {
    if (!title) return
    document.title = `${title} · ${profileTitle}`
    return () => {
      document.title = profileTitle
    }
  }, [title, profileTitle])

  const page = project && getProjectPage(slug, project)
  if (!page) return <NotFoundPage />
  return <Suspense fallback={null}>{page}</Suspense>
}
