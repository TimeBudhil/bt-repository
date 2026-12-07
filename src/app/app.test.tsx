import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './app'
import { sections } from '@/app/sections/sections'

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

  it('renders About with the profile bio and three skill columns', () => {
    expect(html).toContain('Jane builds web apps')
    for (const label of ['Languages', 'Frameworks', 'Tools']) {
      expect(html).toMatch(new RegExp(`<dt[^>]*>${label}</dt>`))
    }
    expect(html).toContain('TypeScript')
  })

  it('renders Kind words quotes with caption, omitting the role when absent', () => {
    expect(html).toMatch(/<blockquote[^>]*>[\s\S]*Lorem ipsum/)
    expect(html).toContain('— Alex Rivera, Engineering Manager, Example Corp')
    expect(html).toMatch(/— Morgan Lee<\/(figcaption|p|cite)>/)
    expect(html).not.toContain('— Morgan Lee,')
  })

  it('renders featured project rows in the rail, links with an arrow, period and tech', () => {
    const projects = html.slice(html.indexOf('id="projects"'))
    expect(projects).toContain('Lorem Dashboard')
    expect(projects).toContain('Ipsum API')
    expect(projects).not.toContain('Dolor CLI')
    expect(projects).toContain('href="https://example.com/lorem-dashboard"')
    expect(projects).toContain('href="https://github.com/example/ipsum-api"')
    expect(projects).toContain('2025-02 – now')
    expect(projects).toContain('Java · Spring Boot · PostgreSQL')
    expect(projects).toContain('↗')
  })

  it('renders Contact as one sentence of links', () => {
    const match = html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)
    expect(match).not.toBeNull()
    const section = match![0]
    expect(section.match(/<p[\s>]/g)).toHaveLength(1)
    expect(section).toContain('href="mailto:jane.doe@example.com"')
    expect(section).toContain('href="https://github.com/example"')
    expect(section).toContain('href="https://www.linkedin.com/in/example"')
  })

  it('opens with a skip link that targets the main content', () => {
    expect(html).toMatch(/^<a href="#main"[^>]*>Skip to content<\/a>/)
    expect(html).toContain('<main id="main"')
  })

  it('mounts the header with a nav link for each visible section', () => {
    expect(html).toMatch(
      /<nav aria-label="Sections"[^>]*>.*href="\/#about".*<\/nav>/,
    )
  })
})
