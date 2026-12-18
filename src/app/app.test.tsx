import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './app'
import { sections } from '@/app/sections/sections'
import { getProfile } from '@/features/about/lib/load-profile'
import { getContact } from '@/features/contact/lib/load-contact'
import { getEndorsements } from '@/features/endorsements/lib/load-endorsements'
import { getFeaturedProjects } from '@/features/projects/lib/load-projects'
import { projectPeriod } from '@/features/projects/lib/project-format'

// Expected values come from the content files, so editing content never
// breaks these tests; they check that the content renders, not what it says.
/** Text as React's static markup escapes it. */
const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;')

/** Text made safe to embed in a RegExp. */
const escapeRe = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

describe('App', () => {
  const html = renderToStaticMarkup(
    <MemoryRouter>
      <AppRoutes />
    </MemoryRouter>,
  )

  it('renders every registry section in the rail with its label as heading', () => {
    for (const { id, label } of sections) {
      expect(html).toMatch(new RegExp(`<section[^>]*id="${id}"`))
      expect(html).toMatch(new RegExp(`<h2[^>]*>${label}</h2>`))
    }
  })

  it('renders the hero above the first section', () => {
    expect(html.indexOf('<h1')).toBeGreaterThan(-1)
    expect(html.indexOf('<h1')).toBeLessThan(html.indexOf('id="about"'))
  })

  it('renders About with every bio paragraph and a column per skill group', () => {
    const { bio, skillGroups } = getProfile()
    for (const paragraph of bio) expect(html).toContain(escape(paragraph))
    for (const { label, skills } of skillGroups) {
      expect(html).toMatch(
        new RegExp(`<dt[^>]*>${escapeRe(escape(label))}</dt>`),
      )
      expect(html).toContain(escape(skills.join(', ')))
    }
  })

  it('renders Kind words quotes with caption, omitting the role when absent', () => {
    const endorsements = getEndorsements()
    expect(endorsements.length).toBeGreaterThan(0)
    for (const { name, role, quote } of endorsements) {
      expect(html).toMatch(
        new RegExp(`<blockquote[^>]*>[\\s\\S]*?${escapeRe(escape(quote))}`),
      )
      if (role) expect(html).toContain(escape(`— ${name}, ${role}`))
      else {
        expect(html).toMatch(
          new RegExp(`— ${escapeRe(escape(name))}</(figcaption|p|cite)>`),
        )
        expect(html).not.toContain(escape(`— ${name},`))
      }
    }
  })

  it('renders featured project rows in the rail with period, tech and any link', () => {
    const projects = html.slice(html.indexOf('id="projects"'))
    const featured = getFeaturedProjects()
    expect(featured.length).toBeGreaterThan(0)
    for (const project of featured) {
      expect(projects).toContain(escape(project.title))
      expect(projects).toContain(projectPeriod(project))
      if (project.tech.length > 0) {
        expect(projects).toContain(escape(project.tech.join(' · ')))
      }
      expect(projects).toContain(`href="/projects/${project.slug}"`)
      for (const href of [project.links.repo, project.links.demo]) {
        if (href) expect(projects).toContain(`href="${escape(href)}"`)
      }
    }
  })

  it('renders Contact as logo items linking out', () => {
    const match = html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)
    expect(match).not.toBeNull()
    const section = match![0]
    expect(section.match(/<svg/g)?.length).toBeGreaterThanOrEqual(1)
    const { email, github, linkedin } = getContact()
    expect(section).not.toContain('mailto:')
    expect(section).toContain(escape(email))
    if (github) expect(section).toContain(`href="${escape(github)}"`)
    if (linkedin) expect(section).toContain(`href="${escape(linkedin)}"`)
  })

  it('opens with a skip link that targets the main content', () => {
    // First thing in the page, inside the overlay slot that stays empty off a transition.
    expect(html).toMatch(/^<div><a href="#main"[^>]*>Skip to content<\/a>/)
    expect(html).not.toContain('data-overlay')
    expect(html).toContain('<main id="main"')
  })

  it('mounts the header with a nav link for each visible section', () => {
    expect(html).toMatch(
      /<nav aria-label="Sections"[^>]*>.*href="\/#about".*<\/nav>/,
    )
  })
})
