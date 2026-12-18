// Validates content before it reaches the browser: runs every content file
// through its loader (via Vite, see import-from-src.ts). The first invalid file
// throws the loader's error, naming the file and every bad field, and fails
// `npm run check` and `npm run build`.
import { join } from 'node:path'
import { importFromSrc, root } from './import-from-src.ts'
import { assertProjectImages } from './project-images.ts'

type ContentLoader = { loader: string; getter: string }

/** Every file and folder in `src/content`, with the loader that validates it. */
export const CONTENT_LOADERS: Record<string, ContentLoader> = {
  'src/content/profile.ts': {
    loader: 'src/features/about/lib/load-profile.ts',
    getter: 'getProfile',
  },
  'src/content/projects/': {
    loader: 'src/features/projects/lib/load-projects.ts',
    getter: 'getProjects',
  },
  'src/content/endorsements.ts': {
    loader: 'src/features/endorsements/lib/load-endorsements.ts',
    getter: 'getEndorsements',
  },
  'src/content/contact.ts': {
    loader: 'src/features/contact/lib/load-contact.ts',
    getter: 'getContact',
  },
  'src/content/thoughts/': {
    loader: 'src/features/thoughts/lib/load-thought-bodies.ts',
    getter: 'getThoughts',
  },
}

/** Loads and validates all content; throws naming file and bad fields. */
export async function checkContent(): Promise<void> {
  for (const { loader, getter } of Object.values(CONTENT_LOADERS)) {
    const module = await importFromSrc<Record<string, () => unknown>>(loader)
    module[getter]()
  }
  assertProjectImages(join(root, 'src/content/projects'))
  const links = await importFromSrc<{ checkSiteLinks: () => void }>(
    'src/app/check-site-links.ts',
  )
  links.checkSiteLinks()
}

if (import.meta.main) {
  try {
    await checkContent()
  } catch (error) {
    console.error((error as Error).message)
    process.exit(1)
  }
}
