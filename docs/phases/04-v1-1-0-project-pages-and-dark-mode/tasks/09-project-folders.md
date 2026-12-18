# 09: Project folders

**What to build:** Move the three projects into project folders, each with a zod-validated `project.ts` (D55) and exactly one of `page.md` or `page.tsx`. A projects loader discovers the folders and the content check runs it in place of the old central projects file, which is removed. A bad field or a folder with neither or both page files fails the build naming the folder and field. The main page lists the same three projects as before.

**Blocked by:** None (can start immediately)

**Covers:** R15.1, R15.2

**Status:** `🟡` in progress (branch `phase/04-v1-1-0-project-pages-and-dark-mode-t09`)

- [x] R15.1's criterion holds: a bad `project.ts` fixture fails the content check naming the folder and field
- [x] R15.2's criterion holds: fixtures with neither and with both page files fail naming the folder
- [x] The old central projects file is gone and the content check runs the new loader
- [x] Loader test: the main page lists the same three featured projects, in content order
- [x] npm run check passes
