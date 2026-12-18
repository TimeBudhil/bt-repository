import { type ComponentType, type ReactElement } from 'react'
import Markdown from 'react-markdown'
import { markdownComponents } from '@/components/markdown-components'
import { ProjectImage } from '@/features/projects/components/figure'
import { ProjectPage } from '@/features/projects/components/project-page'
import type { ImageMeta } from '@/features/projects/types/image-meta'
import type { Project } from '@/features/projects/types/project'
import { lazyComponent } from '@/lib/lazy-component'

export type ProjectPageProps = { project: Project }
type PageComponent = ReturnType<typeof lazyComponent<ProjectPageProps>>

/** Lazy globs of the project folders' page files, and their image URLs. */
export type ProjectPageGlobs = {
  md: Record<string, () => Promise<string>>
  tsx: Record<
    string,
    () => Promise<{ default: ComponentType<ProjectPageProps> }>
  >
  images: Record<string, ImageMeta>
}

const folderOf = (path: string) =>
  /\/([^/]+)\/page\.(?:md|tsx)$/.exec(path)?.[1]

/** The URL and size of a folder's relative image (`images/x.png`); other sources are left alone. */
function resolveImage(
  slug: string,
  src: string | undefined,
  images: Record<string, ImageMeta>,
) {
  if (!src || /^([a-z]+:|\/)/i.test(src)) return { src }
  const rel = src.replace(/^\.\//, '')
  const key = Object.keys(images).find((k) => k.endsWith(`/${slug}/${rel}`))
  return key ? images[key] : { src }
}

/**
 * Builds the page lookup over the globbed page files: each slug maps to a
 * lazy component, returned as an element for the parsed project, so no page body is loaded until
 * its project opens (R15.3, D56). `page.md` is wrapped in the shared header.
 */
export function createProjectPages({ md, tsx, images }: ProjectPageGlobs) {
  const pages = new Map<string, PageComponent>()
  for (const [path, load] of Object.entries(md)) {
    const slug = folderOf(path)
    if (!slug) continue
    pages.set(
      slug,
      lazyComponent<ProjectPageProps>(async () => {
        const body = await load()
        const firstSrc = /!\[[^\]]*\]\(\s*<?([^)\s>]*)/.exec(body)?.[1]
        return {
          default: ({ project }: ProjectPageProps) => (
            <ProjectPage project={project}>
              <Markdown
                components={{
                  ...markdownComponents,
                  img: ({ src, alt }) => {
                    const image = resolveImage(slug, src, images)
                    return (
                      <ProjectImage
                        src={image.src}
                        alt={alt}
                        width={'width' in image ? image.width : undefined}
                        height={'height' in image ? image.height : undefined}
                        srcSet={'srcSet' in image ? image.srcSet : undefined}
                        sizes={'sizes' in image ? image.sizes : undefined}
                        priority={src === firstSrc}
                      />
                    )
                  },
                }}
              >
                {body}
              </Markdown>
            </ProjectPage>
          ),
        }
      }),
    )
  }
  for (const [path, load] of Object.entries(tsx)) {
    const slug = folderOf(path)
    if (slug) pages.set(slug, lazyComponent(load))
  }
  const getPage = (
    slug: string,
    project: Project,
  ): ReactElement | undefined => {
    const Page = pages.get(slug)
    return Page && <Page project={project} />
  }
  // Fetches a page's chunk ahead of its first render (D71); once it is in, the
  // page renders in place, with no Suspense fallback to hold it back (N1.6).
  getPage.preload = async (slug: string) => {
    await pages.get(slug)?.preload()
  }
  return getPage
}
