// R3.2: the content check runs a loader for every content file, so an invalid
// file anywhere in src/content fails `npm run check` and `npm run build`.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { CONTENT_LOADERS } from '../scripts/check-content.ts'
import { importFromSrc, root } from '../scripts/import-from-src.ts'
import {
  type KnownTargets,
  findMarkdownLinkProblems,
  scanSiteLinkTargets,
  siteLinkProblem,
} from '../src/lib/site-links.ts'

type SiteLinkCheck = {
  checkSiteLinks: () => void
  getKnownTargets: () => KnownTargets
}

describe('content check (R3.2)', () => {
  it('has a loader for every file and folder in src/content', () => {
    const content = readdirSync(join(root, 'src/content'), {
      withFileTypes: true,
    }).map((entry) =>
      entry.isDirectory()
        ? `src/content/${entry.name}/`
        : `src/content/${entry.name}`,
    )
    expect(Object.keys(CONTENT_LOADERS).sort()).toEqual(content.sort())
  })

  it.each(Object.entries(CONTENT_LOADERS))(
    '%s: its loader exports the getter the check calls',
    async (_file, { loader, getter }) => {
      const module = (await import(join(root, loader))) as Record<
        string,
        unknown
      >
      expect(typeof module[getter]).toBe('function')
      expect(() => (module[getter] as () => unknown)()).not.toThrow()
    },
  )
})

// R17.4, D72: a site link to a missing thought, project or section fails the check.
describe('site links (R17.4, D72)', () => {
  const known = {
    thoughtSlugs: ['first-note'],
    projectSlugs: ['nexpath'],
    sectionIds: ['projects'],
  }
  const read = (path: string) =>
    readFileSync(join(root, 'tests/fixtures', path), 'utf8')

  it('passes on the real content', async () => {
    const { checkSiteLinks } = await importFromSrc<SiteLinkCheck>(
      'src/app/check-site-links.ts',
    )
    expect(() => checkSiteLinks()).not.toThrow()
  })

  it('fails on a Markdown link to /thoughts/nope, naming the file', () => {
    const problems = findMarkdownLinkProblems(
      [
        {
          file: 'broken-thought.md',
          body: read('site-links/broken-thought.md'),
        },
      ],
      known,
    )
    expect(problems).toEqual([
      expect.stringMatching(/broken-thought\.md.*thought "nope"/),
    ])
  })

  it('passes the fixture thought with internal and external links', () => {
    const body = read('thoughts/2026-03-14-first-note.md')
    expect(body).toContain('(/thoughts/reading-list)')
    expect(body).toContain('(https://example.com)')
    expect(
      findMarkdownLinkProblems([{ file: 'first-note.md', body }], {
        ...known,
        thoughtSlugs: ['reading-list'],
      }),
    ).toEqual([])
  })
})

// D72: every SiteLink `to` in a page.tsx is a literal that points somewhere.
describe('SiteLink scan (R17.4, D72)', () => {
  const known = {
    thoughtSlugs: ['first-note'],
    projectSlugs: ['nexpath'],
    sectionIds: ['projects'],
  }
  const scan = (source: string) => {
    const { literals, nonLiterals } = scanSiteLinkTargets(source)
    return [
      ...(nonLiterals > 0 ? [`${nonLiterals} non-literal to`] : []),
      ...literals.flatMap((to) => siteLinkProblem(to, known) ?? []),
    ]
  }

  it('fails on to="/projects/nope"', () => {
    expect(
      scan(
        readFileSync(
          join(root, 'tests/fixtures/site-links/unknown-project.tsx.txt'),
          'utf8',
        ),
      ),
    ).toEqual([expect.stringMatching(/project "nope"/)])
  })

  it('fails on a non-literal to', () => {
    expect(
      scan(
        readFileSync(
          join(root, 'tests/fixtures/site-links/non-literal.tsx.txt'),
          'utf8',
        ),
      ),
    ).toEqual(['1 non-literal to'])
  })

  it('passes on every page.tsx in src/content', async () => {
    const { getKnownTargets } = await importFromSrc<SiteLinkCheck>(
      'src/app/check-site-links.ts',
    )
    const real = getKnownTargets()
    const pages = readdirSync(join(root, 'src/content/projects'), {
      withFileTypes: true,
    }).flatMap((e) => {
      const page = join(root, 'src/content/projects', e.name, 'page.tsx')
      return e.isDirectory() && existsSync(page) ? [page] : []
    })
    for (const page of pages) {
      const { literals, nonLiterals } = scanSiteLinkTargets(
        readFileSync(page, 'utf8'),
      )
      expect(nonLiterals, page).toBe(0)
      for (const to of literals) {
        expect(siteLinkProblem(to, real), page).toBeUndefined()
      }
    }
  })
})

describe('section ids for site links', () => {
  it('reads the five main-page sections', async () => {
    const { getKnownTargets } = await importFromSrc<SiteLinkCheck>(
      'src/app/check-site-links.ts',
    )
    expect([...getKnownTargets().sectionIds].sort()).toEqual(
      ['about', 'contact', 'kind-words', 'projects', 'thoughts'].sort(),
    )
  })
})
