// R17.1-R17.4, D57, D72: seam is the link classifier and the checks behind the content check.
import { describe, expect, it } from 'vitest'
import {
  classifyHref,
  findMarkdownLinks,
  scanSiteLinkTargets,
  siteLinkProblem,
} from './site-links'

const known = {
  thoughtSlugs: ['first-note'],
  projectSlugs: ['nexpath'],
  sectionIds: ['about', 'projects'],
}

describe('classifyHref', () => {
  it('sorts site paths, full URLs and everything else', () => {
    expect(classifyHref('/thoughts/first-note')).toBe('site')
    expect(classifyHref('/#projects')).toBe('site')
    expect(classifyHref('https://example.com/x')).toBe('external')
    expect(classifyHref('http://example.com')).toBe('external')
    expect(classifyHref('mailto:a@b.c')).toBe('other')
    expect(classifyHref('#local')).toBe('other')
    expect(classifyHref('//evil.example')).toBe('other')
    expect(classifyHref(undefined)).toBe('other')
  })
})

describe('siteLinkProblem', () => {
  it('accepts links to existing thoughts, projects and sections', () => {
    for (const to of [
      '/',
      '/thoughts/first-note',
      '/projects/nexpath',
      '/projects/nexpath#next',
      '/#projects',
    ]) {
      expect(siteLinkProblem(to, known)).toBeUndefined()
    }
  })

  it('names the missing thought, project or section', () => {
    expect(siteLinkProblem('/thoughts/nope', known)).toMatch(/thought "nope"/)
    expect(siteLinkProblem('/projects/nope', known)).toMatch(/project "nope"/)
    expect(siteLinkProblem('/#nope', known)).toMatch(/section "nope"/)
    expect(siteLinkProblem('/elsewhere', known)).toMatch(/\/elsewhere/)
  })
})

describe('findMarkdownLinks', () => {
  it('finds inline link targets and skips code', () => {
    const body = [
      'See [a](/thoughts/x) and [b](https://e.com "t") and ![img](pic.png).',
      '`[c](/no)`',
      '```',
      '[d](/no)',
      '```',
    ].join('\n')
    expect(findMarkdownLinks(body)).toEqual(['/thoughts/x', 'https://e.com'])
  })
})

describe('scanSiteLinkTargets', () => {
  it('reads literal to props in every literal form', () => {
    const src =
      '<SiteLink to="/a">x</SiteLink><SiteLink to={\'/b\'}>y</SiteLink><SiteLink\n to={`/c`}>z</SiteLink>'
    expect(scanSiteLinkTargets(src)).toEqual({
      literals: ['/a', '/b', '/c'],
      nonLiterals: 0,
    })
  })

  it('counts a non-literal or missing to', () => {
    expect(
      scanSiteLinkTargets('<SiteLink to={x}>a</SiteLink>').nonLiterals,
    ).toBe(1)
    expect(
      scanSiteLinkTargets('<SiteLink to={`/p/${x}`}>a</SiteLink>').nonLiterals,
    ).toBe(1)
    expect(
      scanSiteLinkTargets('<SiteLink {...p}>a</SiteLink>').nonLiterals,
    ).toBe(1)
  })
})
