// Site links (R17, D57, D72): pure helpers shared by the link component, the
// content check and the SiteLink scan.

export type LinkKind = 'site' | 'external' | 'other'

/** A site path (`/...`), a full http(s) URL, or anything else (mailto:, #hash, ...). */
export function classifyHref(href: string | undefined): LinkKind {
  if (!href) return 'other'
  if (/^https?:\/\//i.test(href)) return 'external'
  if (href.startsWith('/') && !href.startsWith('//')) return 'site'
  return 'other'
}

/** What a site path may point at. */
export type KnownTargets = {
  thoughtSlugs: readonly string[]
  projectSlugs: readonly string[]
  sectionIds: readonly string[]
}

/** Why a site path points nowhere, or `undefined` when it is fine. */
export function siteLinkProblem(
  to: string,
  known: KnownTargets,
): string | undefined {
  const [pathAndQuery, hash = ''] = to.split('#')
  const path = pathAndQuery.split('?')[0]
  if (path === '/') {
    return hash === '' || known.sectionIds.includes(hash)
      ? undefined
      : `no section "${hash}" (${to})`
  }
  const thought = /^\/thoughts\/([^/]+)$/.exec(path)?.[1]
  if (thought !== undefined) {
    return known.thoughtSlugs.includes(thought)
      ? undefined
      : `no thought "${thought}" (${to})`
  }
  const project = /^\/projects\/([^/]+)$/.exec(path)?.[1]
  if (project !== undefined) {
    return known.projectSlugs.includes(project)
      ? undefined
      : `no project "${project}" (${to})`
  }
  return `${to} is not a thought, project or section path`
}

/** Targets of the inline Markdown links in a body, code spans and fences left out. */
export function findMarkdownLinks(body: string): string[] {
  const text = body
    .replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, '')
    .replace(/`[^`\n]*`/g, '')
  const targets: string[] = []
  for (const match of text.matchAll(/(!?)\[[^\]]*\]\(\s*<?([^)\s>]+)/g)) {
    if (match[1] === '') targets.push(match[2])
  }
  return targets
}

/**
 * The `to` of every `<SiteLink>` in a TSX source: literals, and a count of the
 * tags whose `to` is not a plain string literal (D72).
 */
export function scanSiteLinkTargets(source: string): {
  literals: string[]
  nonLiterals: number
} {
  const literals: string[] = []
  let nonLiterals = 0
  for (const tag of source.matchAll(/<SiteLink\b([\s\S]*?)>/g)) {
    const to =
      /\bto=(?:"([^"]*)"|'([^']*)'|\{\s*(?:"([^"]*)"|'([^']*)'|`([^`$]*)`)\s*\})/.exec(
        tag[1],
      )
    const value = to?.slice(1).find((v) => v !== undefined)
    if (value === undefined) nonLiterals += 1
    else literals.push(value)
  }
  return { literals, nonLiterals }
}

/** A Markdown file to check: its path (for the message) and its text. */
export type LinkedDocument = { file: string; body: string }

/** One line per Markdown site link that points at nothing, naming the file. */
export function findMarkdownLinkProblems(
  documents: readonly LinkedDocument[],
  known: KnownTargets,
): string[] {
  return documents.flatMap(({ file, body }) =>
    findMarkdownLinks(body)
      .filter((href) => classifyHref(href) === 'site')
      .flatMap((href) => siteLinkProblem(href, known) ?? [])
      .map((problem) => `${file}: broken site link: ${problem}`),
  )
}
