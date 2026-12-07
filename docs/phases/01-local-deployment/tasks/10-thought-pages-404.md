# 10: Thought pages and 404

**What to build:** Add the routes (D3): `/` is the main page; `/thoughts/:slug` is a lazy route that renders a `.md` thought as Markdown and a `.txt` thought as paragraphs, with its title, date and a link back to `/#thoughts`; any unknown path or unknown slug shows a 404 page with a link home.

**Blocked by:** 09

**Covers:** R7.2, R7.3, R7.4

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t10`)

- [ ] R7.2's criterion holds: one `.md` and one `.txt` thought both render correctly with a working back link
- [ ] R7.3's criterion holds: `/nope` and `/thoughts/nope` both show the 404 with a link home
- [ ] R7.4's criterion holds: the build output puts thought bodies in a chunk separate from the main page
