# bt-portfolio: Glossary

_Last updated: 2026-12-08_

## Terms

| Term | Meaning | Avoid |
|---|---|---|
| A8 | The confirmed prototype (Sand rail) the visual identity is built from | |
| App layer | `src/app/`: router, routes and section registry; the only place features meet | |
| Audience variant | A version of the site showing a different project subset/order for one job application (S2) | tailored build |
| Band | The solid sand layer behind all text from the hero to Contact (D18) | block, sheet, content block |
| Blob | One of ten blurred colour shapes rising behind the page (D20) | orb, bubble |
| Circle reveal | Opening a thought: the page appears in a circle growing from the upper left | |
| Click ring | Thin ring that expands and fades wherever the visitor clicks | click burst |
| Contact me button | Liquid-glass button under the status line that scrolls to Contact | CTA |
| Content loader | A feature's `lib/load-<content>.ts`, exporting pure `parseX(raw)` and cached `getX()` | data fetcher |
| Dark theme | The dark palette, one `[data-theme='dark']` token block (S8, stretch); light stays the default | dark mode, Dusk theme |
| Deploy guide | `docs/DEPLOY.md`: Budhil's gitignored step-by-step AWS console walkthrough (R14, D32) | runbook, setup doc |
| Deploy job | The GitHub Actions job that runs when a Release is published: builds the site, syncs it to S3 and invalidates CloudFront (R9.3, D34) | Vercel deploy |
| Deploy role | The IAM role the deploy job assumes through GitHub OIDC; trusts only `v*` release tags (D31, N7.3) | deploy user, access keys |
| Endorsement | One quote entry (name, role, quote) shown in Kind words | testimonial, review |
| Feature | One folder in `src/features/<name>/` owning a section's components, loader and types | module |
| Featured project | A project with `featured: true`; only these show on the main page | |
| Free plan | CloudFront's flat-rate $0/month pricing plan, with no overage charges (D38) | free tier |
| Glass header pill | The sticky, centred liquid-glass nav bar | navbar, header bar |
| Glass sheet | The glass panel the mobile menu button opens below 768px | drawer |
| Grain overlay | The SVG noise layer above the blobs | |
| Hero | Top block: name, tagline and status line | |
| Kind words | The section listing endorsements | testimonials |
| Liquid glass | The edge-refracting glass of VISUAL-IDENTITY; only on the header pill and Contact me button | frosted glass |
| Main page | The single scroll page at `/` holding every section | explore, home |
| Nav dot | Small dot under the active nav item that slides between items | indicator |
| OG card | The static 1200×630 image link previews show for every URL (D43) | social image, thumbnail |
| Profile | `src/content/profile.ts`: name, tagline, bio, skills, current focus | |
| Project row | One project's title, period, summary and tech list, separated by a rule; never a card | project card |
| Prototype round | A set of throwaway variants in `../prototypes`, switched by `?variant=`, from which Budhil picks one | mockup, spike |
| Rail | The two-column section layout: sticky section label left, content right | |
| Release | A GitHub Release with a semver tag `vX.Y.Z` on `main`; publishing one deploys production (D34) | deploy tag, version push |
| Ripple | Press feedback spreading from the press point, clipped to the link or button | |
| Section | One labelled block of the main page (About, headed "Who I am", nav link "About"; Projects, Kind words, Thoughts, Contact) | |
| Section entry | A `SectionEntry` file: id, label, `Component`, optional `hidden` and `hasContent` | |
| Section label | The sticky left-column heading of a section | |
| Section registry | The ordered list in `src/app/sections/sections.ts` that drives sections, nav and anchors | |
| Shared layer | `src/components/`, `hooks/`, `lib/`, `config/`, `types/`, `utils/`; never imports features or app | |
| Status line | The current-focus sentence under the tagline; no dot | |
| Terracotta spill | Going back from a thought: terracotta floods from the upper left, then home is revealed | |
| Theme toggle | The header control switching light and dark themes, remembered per visitor | dark mode switch |
| Thought | One short note from a `YYYY-MM-DD-slug` file, shown at `/thoughts/:slug` | post, blog |
| Thought sink | A pressed thought row sinking 4px and scaling to 0.98 | |
| Token | A CSS custom property holding one visual value, mapped into Tailwind `@theme` | hard-coded value |
| Updraft | The blob motion: blobs rise and loop; scroll down speeds them, scroll up reverses | float, scroll travel |
