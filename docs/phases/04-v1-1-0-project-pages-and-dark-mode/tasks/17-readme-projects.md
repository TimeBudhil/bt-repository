# 17: README: adding a project

**What to build:** Add a README section on adding a project end to end: the folder, `project.ts`, `page.md` or `page.tsx`, images and alt text, the optional `og.png`, site links, and running the checks.

**Blocked by:** 11, 13, 16

**Covers:** N5.3

**Status:** `🟡` in progress (branch `phase/04-v1-1-0-project-pages-and-dark-mode-t17`)

- [x] The README section names each of the six parts above
- [x] N5.3's criterion holds: following it adds a project that renders, shows when featured and passes `npm run check` (manual)
- [x] npm run check passes

_Checked:_ agent dry run in a throwaway copy, following only the README: a featured test project with one image, once as `page.md` and once as `page.tsx`, passed `npm run check` and `npm run build`; `dist/projects/<slug>/index.html` and a 1200x630 `og.png` appeared. Rendering in a browser is still Budhil's.
