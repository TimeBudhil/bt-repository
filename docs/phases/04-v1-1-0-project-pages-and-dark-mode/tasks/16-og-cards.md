# 16: OG cards

**What to build:** A project OG card is its `og.png` when present (must be 1200x630, else the build fails), otherwise rendered with resvg from an SVG template in Newsreader using a committed Latin TTF (D64, D74). The same script regenerates the main OG card from its SVG source: name, tagline, professional summary, a drawn frosted Contact me button and the URL, with og:description matching the summary (N4.1).

**Blocked by:** 15

**Covers:** R18.2, N4.1

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R18.2's criterion holds in build-output tests: an `og.png` is used, a wrong-size one fails the build, and a project without one gets a generated 1200x630 PNG
- [x] Build-output test: the main OG card is regenerated at 1200x630 and `og:description` equals the summary (N4.1)
- [x] The generated cards use the committed Newsreader TTF with no system font dependency
- [ ] Both cards show the intended content when viewed (manual)
- [ ] Lighthouse SEO is at least 95 and LinkedIn Post Inspector shows the new card on the main URL (manual)
- [x] npm run check passes

_Unverified:_ "Both cards show the intended content when viewed" is a manual check for Budhil (copies of the main and Japanese Dictionary cards saved to the scratchpad for him). "Lighthouse SEO and LinkedIn Post Inspector" run on the live site after deploy.
