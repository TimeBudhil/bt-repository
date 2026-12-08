# 01: Newsreader typography

**What to build:** All text is set in Newsreader, self-hosted from committed Latin variable woff2 files (roman and italic, `opsz` and `wght`) at a fixed public path (D15, D24). `@font-face` uses `font-display: swap`; `index.html` preloads the roman file; the font token replaces the system sans stack with fallback `Georgia, serif`. Name and project titles get weight 500, −0.015em tracking and 1.1× their scale size; quotes are italic (VISUAL-IDENTITY § Typography).

**Blocked by:** None (can start immediately)

**Covers:** R11.1, R11.2, N1.4

**Status:** `🟡` in progress (branch `phase/02-refinement-t01`)

- [ ] R11.1's criterion holds: the build output holds the woff2 files, no request goes to a font CDN, and body and name compute to Newsreader
- [ ] R11.2's criterion holds: computed weight, tracking and size on the name and a project title match; a quote is italic
- [ ] A Vitest check finds a preload link for the roman Newsreader file in the built `index.html` (N1.4)
- [ ] With the network throttled, text shows at once in Georgia and swaps to Newsreader (no blank text)
- [ ] `npm run check` passes, including the R4.1 token check and the N2.1 contrast test
