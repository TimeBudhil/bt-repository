# 15: Project HTML pages

**What to build:** After the build, a script writes each project's own index.html with its title, description, canonical, og:url and og:image (D63). The CloudFront Function rewrites a project URL to that file, its Vitest test is extended, and the other cases stay unchanged (D44). The deploy guide gets a note to re-paste the function.

**Blocked by:** 09

**Covers:** R18.1, R18.3

**Status:** `✅` verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R18.1's criterion holds in a build-output test: each project's HTML holds its own title, description, canonical, `og:url` and `og:image`
- [x] R18.3's criterion holds: the CloudFront Function test covers the project rewrite and the existing cases
- [x] The deploy guide notes the function must be re-pasted
- [ ] `curl` on a production project URL returns that project's tags (manual)
- [ ] LinkedIn Post Inspector shows the project's card for its URL (manual)
- [x] npm run check passes

_Moved:_ the `curl` and LinkedIn Post Inspector items need the live site; by Budhil's call on 2026-12-17 they are checked in task 18 after deploy (its LinkedIn/`curl` item), and this task is marked done on its build and function tests.
