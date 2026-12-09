# 01: OG card and head tags

**What to build:** `index.html` gains a canonical link and the Open Graph tags (`og:type`, `og:url`, `og:title`, `og:description`, `og:image`), all in one place next to the existing title and description (D46). The site URL https://www.budhilthijm.com is written directly; `og:title` and `og:description` reuse the profile placeholders the build already fills (R3.4). `og:image` points at the OG card by absolute URL. The OG card is a committed 1200×630 SVG source (name and tagline in Newsreader on the sand background, colours from the tokens and VISUAL-IDENTITY), converted once to a committed PNG with an npx tool, adding no dependency (D43, D49).

**Blocked by:** None (can start immediately)

**Covers:** N4.1 [canonical and OG tags, OG card]

**Status:** `🔵` built, not verified (branch `phase/03-domain-and-aws-launch`)

- [ ] The built `index.html` has a canonical link and `og:url` both set to https://www.budhilthijm.com/
- [ ] The built `index.html` has `og:title` and `og:description` filled from the profile, matching the tab title and meta description
- [ ] The built `index.html` has `og:type` and an `og:image` absolute URL to the OG card
- [ ] The OG card PNG is 1200×630, shows the name and tagline on sand, and is in the build output
- [ ] The SVG source is committed and `package.json` has no new dependency
- [ ] `npm run check` passes
