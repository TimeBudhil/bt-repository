# 15: Project HTML pages

**What to build:** After the build, a script writes each project's own index.html with its title, description, canonical, og:url and og:image (D63). The CloudFront Function rewrites a project URL to that file, its Vitest test is extended, and the other cases stay unchanged (D44). The deploy guide gets a note to re-paste the function.

**Blocked by:** 09

**Covers:** R18.1, R18.3

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R18.1's criterion holds in a build-output test: each project's HTML holds its own title, description, canonical, `og:url` and `og:image`
- [x] R18.3's criterion holds: the CloudFront Function test covers the project rewrite and the existing cases
- [x] The deploy guide notes the function must be re-pasted
- [ ] `curl` on a production project URL returns that project's tags (manual)
- [ ] LinkedIn Post Inspector shows the project's card for its URL (manual)
- [x] npm run check passes

_Unverified:_ the `curl` on a production project URL and the LinkedIn Post Inspector items: manual check by Budhil after deploy.
