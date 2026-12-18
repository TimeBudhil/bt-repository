import { Figure } from '@/features/projects/components/figure'
import { ProjectPage } from '@/features/projects/components/project-page'
import { SiteLink } from '@/features/projects/components/site-link'
import { Step } from '@/features/projects/components/step'
import type { Project } from '@/features/projects/types/project'

export default function Page({ project }: { project: Project }) {
  return (
    <ProjectPage project={project}>
      <Step title="First step">
        <p>The first step body.</p>
      </Step>
      <Figure src="/sketch.png" alt="A small sketch" caption="The sketch." />
      <p>
        See <SiteLink to="/thoughts/first-note">a thought</SiteLink>.
      </p>
    </ProjectPage>
  )
}
