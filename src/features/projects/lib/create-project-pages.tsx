import {
  lazy,
  type ComponentType,
  type LazyExoticComponent,
  type ReactElement,
} from 'react'
import Markdown from 'react-markdown'
import { markdownComponents } from '@/components/markdown-components'
import { figureImageClass } from '@/features/projects/components/figure'
import { ProjectPage } from '@/features/projects/components/project-page'
import type { ImageMeta } from '@/features/projects/types/image-meta'
import type { Project } from '@/features/projects/types/project'

export type ProjectPageProps = { project: Project }
type PageComponent = LazyExoticComponent<ComponentType<ProjectPageProps>>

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
      lazy(async () => {
        const body = await load()
        return {
          default: ({ project }: ProjectPageProps) => (
            <ProjectPage project={project}>
              <Markdown
                components={{
                  ...markdownComponents,
                  img: ({ src, alt }) => {
                    const image = resolveImage(slug, src, images)
                    return (
                      <img
                        src={image.src}
                        alt={alt}
                        width={'width' in image ? image.width : undefined}
                        height={'height' in image ? image.height : undefined}
                        loading="lazy"
                        decoding="async"
                        className={figureImageClass}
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
    if (slug) pages.set(slug, lazy(load))
  }
  const getPage = (
    slug: string,
    project: Project,
  ): ReactElement | undefined => {
    const Page = pages.get(slug)
    return Page && <Page project={project} />
  }
  // Fetches a page's chunk ahead of its first render (D71); the module cache
  // makes the later lazy load instant.
  getPage.preload = async (slug: string) => {
    const mdPath = Object.keys(md).find((p) => folderOf(p) === slug)
    const tsxPath = Object.keys(tsx).find((p) => folderOf(p) === slug)
    if (mdPath) await md[mdPath]()
    else if (tsxPath) await tsx[tsxPath]()
  }
  return getPage
}
