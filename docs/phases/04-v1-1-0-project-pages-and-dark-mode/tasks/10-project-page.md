# 10: Project page

**What to build:** Add `/projects/:slug`. It renders `page.md` through the Markdown renderer, or lazy-loads `page.tsx` with the parsed project (D56). The page blocks ProjectPage, Step, Figure and SiteLink exist (SiteLink may be a plain placeholder link until task 13). An unknown slug shows the 404. The tab reads the project title then the profile name and is restored on leaving (D47), with no noindex (D58), a back link to Projects and focus on the heading, and no band (D29). On the main page a project row's title links to its page and repo and demo are small SVG up-right links, with none shown when absent.

**Blocked by:** 06, 09

**Covers:** R15.3, R15.4, R15.6, R6.2

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R15.3 and R15.4 hold in render tests: the Markdown and TSX fixtures render with the shared header, and `/projects/nope` shows the 404
- [x] R15.6's criterion holds in a render test: tab title, no robots meta, back link to `/#projects`, focus on the heading
- [x] R6.2's criterion holds in a render test: a title's href is `/projects/<slug>`, non-featured projects are excluded, a project without links shows no up-right link
- [x] Build-output test: project page bodies are in separate chunks (R15.3)
- [ ] The back link lands on Projects (manual)
- [x] npm run check passes

_Unverified:_ the back link landing on Projects: manual check by Budhil
