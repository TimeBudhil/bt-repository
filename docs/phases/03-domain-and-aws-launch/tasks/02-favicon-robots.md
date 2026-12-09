# 02: Favicon and robots.txt

**What to build:** a `favicon.svg` with the BT monogram on sand and a 180×180 apple-touch PNG, both linked from `index.html` (D48), and a static robots.txt shipped with the build that has no rule against search engines and `Disallow: /` for known AI crawlers: GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-Web, anthropic-ai, CCBot, Google-Extended, Applebot-Extended, PerplexityBot, Bytespider, meta-externalagent and similar (D39). No sitemap (X9).

**Blocked by:** None (can start immediately)

**Covers:** N4.2, N4.3 [file content]

**Status:** `🔵` built, not verified (branch `phase/03-domain-and-aws-launch`)

- [x] The built `index.html` links the SVG favicon and the apple-touch icon
- [ ] The favicon SVG shows the BT monogram on sand in `npm run dev`'s browser tab
- [x] The apple-touch PNG is 180×180 and is in the build output
- [x] The built robots.txt has `Disallow: /` for each listed AI crawler and no rule for Googlebot or Bingbot, and names no sitemap
- [x] `npm run check` passes

_Unverified:_ the favicon in `npm run dev`'s browser tab: the user checks it in the browser (no headless runs). The SVG source and the 180x180 PNG were checked as files only.
