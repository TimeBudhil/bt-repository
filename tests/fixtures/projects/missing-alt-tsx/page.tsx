import { Figure } from '@/features/projects/components/figure'
import { ProjectPage } from '@/features/projects/components/project-page'
import type { Project } from '@/features/projects/types/project'

export default function Page({ project }: { project: Project }) {
  return (
    <ProjectPage project={project}>
      <Figure src="images/sketch.png" alt="" />
    </ProjectPage>
  )
}
