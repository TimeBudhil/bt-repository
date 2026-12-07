import type { Project } from '@/features/projects/types/project'

/** `2025-02 – now` for ongoing work, else `2024-06 – 2024-12`. */
export function projectPeriod({
  startDate,
  endDate,
}: Pick<Project, 'startDate' | 'endDate'>): string {
  return `${startDate} – ${endDate ?? 'now'}`
}

/** The title link target: the demo, else the repo, else none. */
export function projectLink(links: Project['links']): string | undefined {
  return links.demo ?? links.repo
}
