import { lazy, Suspense, useEffect } from 'react'
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { Band } from '@/components/band'
import { Rail } from '@/components/rail'
import { getProfile } from '@/features/about/lib/load-profile'
import { usePointerFeedback } from '@/features/feedback/hooks/use-pointer-feedback'
import { Background } from '@/features/background/components/background'
import { SiteHeader } from '@/features/header/components/site-header'
import { Hero } from '@/features/hero/components/hero'
import { useRouteTransitions } from '@/features/transitions/hooks/use-route-transitions'
import {
  getFeaturedProjects,
  getProjects,
} from '@/features/projects/lib/load-projects'
import {
  prefetchLoaders,
  prefetchWhenIdle,
} from '@/features/transitions/lib/prefetch'
import { getThoughtList } from '@/features/thoughts/lib/load-thoughts'
import { useHashScroll } from '@/hooks/use-hash-scroll'
import { profileMonogram, profileTitle } from '@/lib/profile-meta'
import { NotFoundPage } from '@/components/not-found-page'
import { sectionNavItems, sections } from '@/app/sections/sections'

// The thought page pulls in every thought body and the Markdown renderer, so
// it gets its own chunk (R7.4).
const ThoughtPage = lazy(
  () => import('@/features/thoughts/components/thought-page'),
)

// Likewise the project page, which loads each project's page body on demand
// (R15.3, N1.8).
const ProjectRoute = lazy(
  () => import('@/features/projects/components/project-route'),
)

/** Skip link, header and `<main>`, shared by every route (D3). */
function Layout() {
  useHashScroll()
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Keyed by route: the active-section observer only finds the sections
          on `/`, so arriving there client-side (Back to thoughts, Go home)
          must set it up afresh (R5.2). */}
      <SiteHeader
        key={pathname}
        items={sectionNavItems}
        monogram={profileMonogram(getProfile())}
      />
      <main id="main" tabIndex={-1} className="max-w-page px-gutter mx-auto">
        <Outlet />
        <Background />
      </main>
    </>
  )
}

function HomePage() {
  // Once the main page has settled, fetch the page chunks it can open (D71).
  useEffect(() => {
    prefetchWhenIdle(
      prefetchLoaders(
        {
          thought: () => import('@/features/thoughts/components/thought-page'),
          project: async (slug) => {
            await import('@/features/projects/components/project-route')
            const { getProjectPage } =
              await import('@/features/projects/lib/load-project-pages')
            await getProjectPage.preload(slug)
          },
        },
        getFeaturedProjects().map((project) => project.slug),
      ),
    )
  }, [])
  return (
    <Band>
      <Hero {...getProfile()} />
      {sections.map(({ id, label, Component }) => (
        <Rail key={id} id={id} label={label}>
          <Component />
        </Rail>
      ))}
    </Band>
  )
}

/** Pages that play page transitions (D27): the main page, a known thought and a known project. */
function isTransitionPath(pathname: string) {
  if (pathname === '/') return true
  const project = /^\/projects\/([^/]+)$/.exec(pathname)?.[1]
  if (project) return getProjects().some((p) => p.slug === project)
  const slug = /^\/thoughts\/([^/]+)$/.exec(pathname)?.[1]
  return slug !== undefined && getThoughtList().some((t) => t.slug === slug)
}

/** The route table (D3): the main page, a thought page and a 404. */
export function AppRoutes() {
  const { location, underlay } = useRouteTransitions(
    useLocation(),
    isTransitionPath,
  )
  const routes = (at: typeof location) => (
    <Routes location={at}>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route
          path="thoughts/:slug"
          element={
            <Suspense fallback={null}>
              <ThoughtPage profileTitle={profileTitle(getProfile())} />
            </Suspense>
          }
        />
        <Route
          path="projects/:slug"
          element={
            <Suspense fallback={null}>
              <ProjectRoute profileTitle={profileTitle(getProfile())} />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
  // While a thought opens, the main page stays rendered beneath it and the thought
  // sits in a fixed overlay the Circle reveal grows over (AN5). The overlay div is
  // always present, so the page does not remount when the overlay is dropped.
  return (
    <>
      {underlay ? <div inert>{routes(underlay)}</div> : null}
      <div data-overlay={underlay ? '' : undefined}>{routes(location)}</div>
    </>
  )
}

export function App() {
  usePointerFeedback()
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
