# bt-portfolio

Budhil Thijm's portfolio site: one main page (hero plus a rail of sections), a
page per thought and a 404. React 19, Vite, TypeScript, Tailwind v4, react-router,
react-markdown and zod. Node 22.18 or newer.

```sh
npm install
npm run dev       # http://localhost:5173
```

## Scripts

| Script                  | What it does                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `npm run dev`           | Vite dev server with hot reload.                                                                 |
| `npm run build`         | Content check, `tsc -b`, then `vite build` into `dist/`. Fails on invalid content.               |
| `npm run preview`       | Serves `dist/` locally (http://localhost:4173). Run `npm run build` first.                       |
| `npm run check`         | Lint, typecheck, Prettier check, Vitest and the content check. Exits non-zero if any one fails.  |
| `npm run lint`          | ESLint, including the layer boundaries and file-naming rules.                                    |
| `npm run typecheck`     | `tsc -b`.                                                                                        |
| `npm run test`          | Vitest, once.                                                                                    |
| `npm run format`        | Prettier, writing fixes.                                                                         |
| `npm run check:content` | Loads every content file through its loader and fails naming the file and each bad field.        |

GitHub Actions (`.github/workflows/check.yml`) runs `npm run check` on every pull
request.

## Architecture

### Layers

Imports flow one way: **shared → features → app**. ESLint enforces it
(`eslint.config.js`), so a wrong import fails `npm run lint`.

| Layer    | Folders                                                                                 | May import          |
| -------- | --------------------------------------------------------------------------------------- | ------------------- |
| shared   | `src/components`, `src/content`, `src/hooks`, `src/lib`, `src/styles` (and `config`, `types`, `utils` if added) | shared only         |
| features | `src/features/<name>/` (about, background, contact, endorsements, header, hero, projects, thoughts) | shared, and its own folder |
| app      | `src/app/`                                                                              | anything            |

- A feature never imports another feature; `src/app` composes them.
- Every folder in `src/features/` is picked up by the lint rules automatically; a
  new feature needs no config edit.
- File and folder names are kebab-case. Features have no barrel `index.ts`; import
  the file you need. Cross-folder imports use the `@/` alias (`@/` is `src/`);
  ESLint rejects a relative import that leaves the file's own folder.
- Inside a feature: `components/`, `lib/` (pure logic and loaders), `types/`
  (zod schemas and their types), `hooks/` as needed.

### Routes

Defined in `src/app/app.tsx`. A shared layout (skip link, glass header, `<main>`,
background blobs) wraps all three.

| Route             | Page                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `/`               | Hero, then every visible section from the registry. `/#<section-id>` scrolls to that section on load.                      |
| `/thoughts/:slug` | One thought: `.md` rendered as Markdown, `.txt` as paragraphs, with a link back to `/#thoughts`. Lazy-loaded chunk. |
| anything else     | 404 page with a link home.                                                                                                  |

Off the main page the header's links point to `/#<id>`, so they return to the
main page and scroll to the section.

### Section registry

`src/app/sections/` decides what the main page shows:

- `section-entry.ts`: the `SectionEntry` type: `id` (the anchor, `/#id`),
  `label` (heading and nav text), `Component` (the body), optional
  `hidden: true`, and optional `hasContent()` (return `false` to drop the
  section when it has nothing to show).
- One entry file per section (`about.ts`, `projects.ts`, `kind-words.ts`,
  `thoughts.ts`, `contact.ts`).
- `sections.ts`: `allSections`, the ordered list. Its order is the page order and
  the nav order.
- `select-sections.ts`: pure selectors. `selectVisibleSections` drops hidden and
  empty entries; `selectNavItems` maps what's left to nav links. The page, the
  header nav and the active-section highlight all read from these, so they always
  agree.

### Content loaders

Content lives in `src/content/`. Each feature reads its file through a loader in
`src/features/<name>/lib/`:

- `parseX(raw)`: pure. Validates with the feature's zod schema via
  `parseContent` (`src/lib/parse-content.ts`) and throws one error naming the file
  and every bad field, e.g. `Invalid content in src/content/projects/<slug>/project.ts:` then
  `  - title: …`.
- `getX()`: calls `parseX` on the content file once and caches the result.

Thoughts are files, not a list: `src/features/thoughts/lib/load-thoughts.ts`
reads metadata only (via the `thought-meta` Vite plugin in
`scripts/thought-meta-plugin.ts`), so no thought body reaches the main bundle;
`load-thought-bodies.ts` loads bodies and is imported only from the lazy thought
page. `scripts/check-content.ts` runs the loaders before every build and in
`npm run check`.

### Tokens

Every colour, type size and spacing value is a CSS custom property in
`src/styles/tokens.css`, on `:root`, and mapped into Tailwind's `@theme` (e.g.
`--ink` → `text-ink`, `--space-section` → `py-section`). `--space-unit` backs
Tailwind's numeric spacing scale (`mt-4` is `calc(var(--space-unit) * 4)`), so
those utilities are token-backed too. Components use only these token-backed
utilities. A test (`tests/tokens.test.ts`) fails on any colour literal or raw
length (`6rem`, `leading-[1.6]`) outside the tokens file, fails on a `:root`
token that no `@theme` line reads, and checks every text colour reaches 4.5:1
contrast on all three background tones.

## Adding a section

Example: a "Talks" section.

1. **Feature folder.** Create `src/features/talks/components/talks-section.tsx`:

   ```tsx
   /** Talks: one row per talk. */
   export function TalksSection() {
     return <p className="text-body text-ink">Coming soon.</p>
   }
   ```

   If it has content, add `src/content/talks.ts`, a schema in
   `src/features/talks/types/`, and a `parseTalks`/`getTalks` loader in
   `src/features/talks/lib/` (copy `load-endorsements.ts`), with a test for
   `parseTalks`.

2. **Entry file.** Create `src/app/sections/talks.ts`:

   ```ts
   import { TalksSection } from '@/features/talks/components/talks-section'
   import type { SectionEntry } from './section-entry'

   export const talksSection: SectionEntry = {
     id: 'talks',
     label: 'Talks',
     Component: TalksSection,
     // hasContent: () => getTalks().length > 0,
   }
   ```

3. **Registry line.** In `src/app/sections/sections.ts`, import `talksSection`
   and add it to `allSections` where it should appear on the page:

   ```ts
   export const allSections: SectionEntry[] = [
     aboutSection,
     projectsSection,
     talksSection,
     // …
   ]
   ```

The section renders in the rail under its label, appears in the header nav and
is reachable at `/#talks`. To park it, add `hidden: true` to the entry. To
reorder sections, reorder the list. Run `npm run check`.

## Adding a project

Each project is a folder in `src/content/projects/`; the folder name is the slug
and the page is `/projects/<slug>`. Example: `japanese-dictionary/`.

```
src/content/projects/japanese-dictionary/
  project.ts
  page.md              (or page.tsx; exactly one of the two)
  images/
    home.jpg
    search-options.jpg
    og.png             (optional)
```

1. **`project.ts`.** A default export, validated by zod. Every field is required
   unless marked optional:

   ```ts
   export default {
     title: 'Japanese Dictionary',
     summary: 'A Japanese-English dictionary built for language learners.',
     tech: ['React', 'TypeScript', 'Spring Boot'],
     links: {}, // optional repo and demo, full https URLs
     preview: 'search-options.jpg', // optional, a file in images/
     startDate: '2026-02', // YYYY-MM
     endDate: '2026-09', // optional; leave out for ongoing work
     order: 1, // position on the main page, lowest first, unique
     featured: true, // false keeps it off the main page (its page still exists)
   }
   ```

   `preview` is the image that fades in when you hover the project's row on the
   main page; without it, no image shows.

2. **The page: `page.md` or `page.tsx`.** Exactly one; none or both fails the
   check, naming the folder.
   - `page.md` is Markdown. Images use paths relative to the folder
     (`![alt](images/home.jpg)`). The title, dates, tech and links header is added
     for you.
   - `page.tsx` is for a page that needs more than Markdown. Default-export a
     component that takes the parsed project and wraps its content in
     `ProjectPage`. The blocks:
     - `ProjectPage`: the shared header (title, dates, tech, repo and demo links)
       and the container for everything below.
     - `Step title="…"`: a titled section.
     - `Figure`: an image with required `alt` and optional `caption`.
     - `SiteLink to="…"`: a link to another page of the site or to a full URL.

   ```tsx
   import { Figure } from '@/features/projects/components/figure'
   import { ProjectPage } from '@/features/projects/components/project-page'
   import { SiteLink } from '@/features/projects/components/site-link'
   import { Step } from '@/features/projects/components/step'
   import type { Project } from '@/features/projects/types/project'
   import home from './images/home.jpg?image-meta'

   export default function Page({ project }: { project: Project }) {
     return (
       <ProjectPage project={project}>
         <Step title="Search">
           <Figure {...home} alt="The home page with its search box" caption="Home." />
           <p>
             More in <SiteLink to="/thoughts/first-note">a thought</SiteLink>.
           </p>
         </Step>
       </ProjectPage>
     )
   }
   ```

   The `?image-meta` import gives `Figure` the image's URL, size and responsive
   variants.

3. **Images.** Put them in the folder's `images/`. Every image needs alt text
   (`![alt](…)` or `alt=`), must exist, and must weigh at most 300 KB; a missing
   file, missing alt or oversize image fails the check naming the file. The
   build makes smaller WebP size variants of each image, and the first image of a
   page loads eagerly; the rest load lazily.

4. **Link preview.** The page's link preview (LinkedIn, Slack and so on) uses
   `images/og.png` when present; it must be exactly 1200×630 or the build fails.
   Without one, the build generates a card from the title and summary.

5. **Site links.** In `page.md` (and in thoughts) a Markdown link to a site path
   (`/thoughts/<slug>`, `/projects/<slug>`, `/#<section>`) opens in the same tab
   with the page transition; a full `https://` link opens in a new tab with an
   ↗. In `page.tsx`, `SiteLink to` does the same, and `to` must be a string
   literal so the check can read it. A link to a thought, project or section that
   doesn't exist fails `npm run check` and `npm run build`.

6. **Check it.** Run `npm run check`, then `npm run build`. The build writes
   `dist/projects/<slug>/index.html` and `dist/projects/<slug>/og.png`. Look at
   the page with `npm run dev` (`/projects/<slug>`), and at the main page if the
   project is featured.

## Editing content

All content is in `src/content/`. Edit, then run `npm run dev` (or
`npm run check`); an invalid entry fails with the file and the field named.

| File              | Shows up as                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------- |
| `profile.ts`      | Hero (name, tagline, `currentFocus`), About (bio paragraphs, skill groups), the header monogram (initials), the tab title and meta description. |
| `projects/`       | Projects, one folder each; see Adding a project.                                                         |
| `endorsements.ts` | Kind words. `role` is optional. Delete every entry to hide the section and its nav link.                  |
| `contact.ts`      | Contact sentence. Leave `linkedin` or `github` blank to drop that link.                                   |
| `thoughts/`       | Thoughts, newest first, each with its own page.                                                           |

### Adding a thought

Drop a file named `YYYY-MM-DD-slug.md` or `YYYY-MM-DD-slug.txt` into
`src/content/thoughts/`. The date and slug come from the name; the page is
`/thoughts/slug`.

- `.md`: title from frontmatter (`title: …`) or, without one, the first line
  (a leading `#` is stripped, so `# My title` works). The body renders as
  Markdown.
- `.txt`: the first line is the title; the rest splits into paragraphs on blank
  lines.

A misnamed file or a thought with no title fails the build, naming the file.

## Changing the theme

Edit the values in `src/styles/tokens.css`; components pick them up, no component
edits needed. Colours, the background gradient stops, blob colours, glass
settings, type sizes, the font stack and spacing are all there.

An alternate theme is one block, placed after the `:root` block in
`tokens.css`, that overrides the same tokens:

```css
[data-theme='dusk'] {
  --bg-top: …;
  --ink: …;
  --accent: …;
}
```

Put `data-theme="dusk"` on `<html>` to apply it. Keep any new colour inside
`tokens.css` (the colour-literal test fails otherwise), and run `npm run test`
to confirm every text colour still reaches 4.5:1 contrast.

## Docs

| File                                                 | What it holds                                         |
| ---------------------------------------------------- | ----------------------------------------------------- |
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)         | Requirements (R, N), decisions (D), open questions (O) |
| [docs/PLAN.md](docs/PLAN.md)                         | Phases and their order                                |
| [docs/VISUAL-IDENTITY.md](docs/VISUAL-IDENTITY.md)   | Palette, type, layout, components, motion             |
| [docs/GLOSSARY.md](docs/GLOSSARY.md)                 | Terms                                                 |
| [docs/JUMPPOINT.md](docs/JUMPPOINT.md)               | Where to start reading                                |
