import { ProjectsSection } from '@/features/projects/components/projects-section'
import { getProjects } from '@/features/projects/lib/load-projects'
import type { SectionEntry } from './section-entry'

export const projectsSection: SectionEntry = {
  id: 'projects',
  label: 'Projects',
  Component: ProjectsSection,
  hasContent: () => getProjects().featured.length > 0,
}
