import { lazyComponent } from '@/lib/lazy-component'

// The thought page pulls in every thought body and the Markdown renderer, so
// it gets its own chunk (R7.4).
export const ThoughtPage = lazyComponent(
  () => import('@/features/thoughts/components/thought-page'),
)

// Likewise the project page, which loads each project's page body on demand
// (R15.3, N1.8).
export const ProjectRoute = lazyComponent(
  () => import('@/features/projects/components/project-route'),
)

/**
 * Fetches the chunks the page at `pathname` renders from, so a first load of a
 * thought or project mounts it in place instead of committing a Suspense
 * fallback first (React holds the page back 300ms after one, N1.6). Gives up
 * waiting after `waitMs`: on a slow link the shell shows meanwhile.
 */
export async function preloadFirstPage(pathname: string, waitMs: number) {
  const project = /^\/projects\/([^/]+)$/.exec(pathname)?.[1]
  const loading = project
    ? ProjectRoute.preload().then(async () => {
        const { getProjectPage } =
          await import('@/features/projects/lib/load-project-pages')
        await getProjectPage.preload(project)
      })
    : /^\/thoughts\/[^/]+$/.test(pathname)
      ? ThoughtPage.preload()
      : undefined
  if (!loading) return
  await Promise.race([
    loading.catch(() => undefined),
    new Promise((done) => setTimeout(done, waitMs)),
  ])
}
