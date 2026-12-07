# 09: Thought discovery and Thoughts section

**What to build:** Port thought discovery: files named `YYYY-MM-DD-slug` with `.md` or `.txt` are found at build time, titled from frontmatter or the first line, and validated by the thoughts loader before the build; a bad name or a missing title fails the build naming the file. Drop the old thought-count virtual module. Render the Thoughts section: every thought newest first, title linking to its thought page, date right-aligned.

**Blocked by:** 04

**Covers:** R3.1 [thoughts], R3.3, R6.4

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t09`)

- [ ] R3.1's criterion holds for thoughts: Vitest covers the parse step for `.md` with frontmatter, `.md` with a `#` title and `.txt`
- [ ] R3.3's criterion holds: a misnamed file and a thought with no title each fail `npm run build` naming the file
- [ ] R6.4's criterion holds: Vitest shows thoughts come out newest first, and each title links to `/thoughts/<slug>`
- [ ] `npm run check` runs the thought check as its content check
