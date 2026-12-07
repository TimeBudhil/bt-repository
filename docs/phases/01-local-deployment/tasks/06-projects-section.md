# 06: Projects section

**What to build:** Port the projects loader and placeholder projects. Show only featured projects, in content order (D8), as project rows: title linking to the demo, else the repo, with ↗; period right-aligned with tabular numbers; summary; tech list joined with " · "; rows separated by light rules, no cards.

**Blocked by:** 04

**Covers:** R3.1 [projects], R6.2

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t06`)

- [ ] R3.1's criterion holds for projects: Vitest covers the parse step
- [ ] R6.2's criterion holds: Vitest shows the featured selector drops non-featured projects and keeps content order, and the link helper falls back to the repo
- [ ] Vitest shows the period helper renders `YYYY-MM – YYYY-MM`, and `YYYY-MM – now` for an ongoing project
- [ ] The Projects section renders featured project rows in the rail
