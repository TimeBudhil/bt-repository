// Runs after `vite build` (see the `build` script): writes the per-project
// HTML pages (R18.1). Takes the build folder as its argument, default `dist`.
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { importFromSrc, root } from './import-from-src.ts'
import { writeOgCards } from './og-cards.ts'
import { writeProjectPages } from './project-pages.ts'

type ProjectsModule = {
  getProjects: () => { slug: string; title: string; summary: string }[]
}

export async function postBuild(distDir: string): Promise<void> {
  const { getProjects } = await importFromSrc<ProjectsModule>(
    'src/features/projects/lib/load-projects.ts',
  )
  const { profile } = await importFromSrc<{
    profile: { name: string; tagline: string; currentFocus: string }
  }>('src/content/profile.ts')
  writeProjectPages({
    distDir,
    projects: getProjects(),
    profileName: profile.name,
  })
  // After the pages: a project's og.png path is fixed by the page tags (R18.2).
  writeOgCards({
    distDir,
    projectsDir: join(root, 'src/content/projects'),
    projects: getProjects(),
    profile,
    tokensCss: readFileSync(join(root, 'src/styles/tokens.css'), 'utf8'),
  })
}

if (import.meta.main) {
  try {
    await postBuild(resolve(root, process.argv[2] ?? 'dist'))
  } catch (error) {
    console.error((error as Error).message)
    process.exit(1)
  }
}
