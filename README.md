# Portfolio

Personal portfolio and engineering notebook, in French and in English.

**Status: under construction.** The repository holds the site skeleton: tooling and one empty page per language, no content yet. Nothing here is published yet.

## Decisions taken

| Topic | Choice |
|---|---|
| Framework | Next.js 16, static export (`output: 'export'`), React 19.3, see [decision 0012](docs/decisions/0012-framework-and-rendering.md) |
| Language | TypeScript 6.0.3, strict, each dependency pinned to the newest version older than seven days, see [decision 0012](docs/decisions/0012-framework-and-rendering.md) |
| Styling | Tailwind CSS 4.3, design tokens in one file, see [decision 0012](docs/decisions/0012-framework-and-rendering.md) |
| Design tokens and fonts | Tokens as CSS variables named after the records, no Tailwind defaults beside them; Satoshi and Zodiak downloaded from Fontshare at build and checked by checksum, never stored in the repository, see [decision 0015](docs/decisions/0015-design-tokens-and-fonts.md) |
| Code structure | Five layers under `src/` (`app`, `sections`, `components`, `content`, `lib`), each importing only the layers below, checked by lint, see [decision 0016](docs/decisions/0016-code-structure.md) |
| Hosting | Cloudflare Pages, static files |
| Languages | French and English under `/fr/` and `/en/`, one typed text file per language, see [decision 0013](docs/decisions/0013-languages-and-urls.md); the root sends to English, see [decision 0020](docs/decisions/0020-default-language-and-addresses.md) |
| Typography | Geist Mono, Satoshi and Zodiak, one role each, see decisions [0001](docs/decisions/0001-typography.md) and [0004](docs/decisions/0004-typography-roles.md) |
| Colour | Papier clair `#F4F1E8` with a single Klein blue accent `#002FA7`, provisional, see [decision 0002](docs/decisions/0002-colour.md) |
| Icons | Phosphor, weight chosen by size, provisional, see [decision 0003](docs/decisions/0003-icons.md) |
| Corners | Sharp (0 px) everywhere, except shapes round by nature, provisional, see [decision 0005](docs/decisions/0005-corners.md) |
| Dark theme | Automatic, follows the system setting, same warm hue, lightened Klein for text, provisional, see [decision 0006](docs/decisions/0006-dark-theme.md) |
| Base unit and rhythm | 4 px unit, reading text 18 px on a 28 px line on every screen, designed for 320 to 1440 px, see [decision 0007](docs/decisions/0007-base-unit.md) |
| Type scale | Fluid major third (1.2 at 320 px to 1.25 at 1440 px), four title levels, data 14 px, labels 12 px, see [decision 0008](docs/decisions/0008-type-scale.md) |
| Spacing scale | 4 px steps inside components, 28 px line between blocks and paragraphs, 56 to 112 px between sections, see [decision 0009](docs/decisions/0009-spacing-scale.md) |
| Grid and layout | 4, 8 then 12 columns with a 28 px gutter, margins 20 to 56 px, content at most 1328 px, running text at most 30 rem, see [decision 0010](docs/decisions/0010-grid-layout.md) |
| Screens and input | Breakpoints at 640 and 1280 px wide and 480 px high, navigation always visible, targets at least 44 px, hover for mice only, see [decision 0011](docs/decisions/0011-responsive-and-input.md) |
| Motion | Quiet for frequent gestures, calm for rare moments, nothing tied to scroll; durations from 0 to 600 ms, no bounce, CSS and view transitions only, provisional, see [decision 0014](docs/decisions/0014-motion.md) |
| Navigation | One header line on every page (name, Projets, Écrits, Pratiques, À propos, FR / EN), fixed and released below 480 px of height; a curtain footer in Klein blue with the site map and the name set large, CSS only, see [decision 0017](docs/decisions/0017-navigation.md) |
| Site defaults | No overscroll bounce, Klein selection, a drawn 12 px scrollbar with sharp corners that takes the footer colour beside the curtain footer, reserved scrollbar space, no tap flash, balanced line breaks, see [decision 0018](docs/decisions/0018-site-defaults.md) |
| Browser tests | Playwright Test 1.66.0 on the built site, in Chromium, Firefox and WebKit, tests in `e2e/*.spec.ts` beside the Vitest unit tests, no screenshot comparison for now, see [decision 0019](docs/decisions/0019-browser-tests.md) |
| Default language and addresses | `/` sends every visitor to the English site; each page has an address in each language (`/en/projects/`, `/fr/projets/`), see [decision 0020](docs/decisions/0020-default-language-and-addresses.md) |
| Page opening and contact | Every page opens with a title at the "title" size and a narrow column on the grid; Contact shows one sentence, the address and two links, the address protected at build time without a script, see [decision 0021](docs/decisions/0021-page-opening-and-contact.md) |
| Header and phone menu | A 56 px header on every screen; on phones one row with the word Menu, opening a full panel of the four pages without animation, see [decision 0022](docs/decisions/0022-header-and-phone-menu.md) |
| Article layout | Text in the narrow column, an opening picture across the grid under the title, pictures in three widths with captions, notes in the right margin, date and subjects in the left margin, see [decision 0023](docs/decisions/0023-article-layout.md) |
| Articles | Written in MDX, one folder per article with its French and English files; a typed index checks every article at build time; code block A on the paper; translated addresses; a full feed per language; no search yet, see [decision 0024](docs/decisions/0024-article-pipeline.md) |
| Home page | The name across the grid, an introduction in the narrow column, a peek of three items in pictures (a project and the two latest articles), links to all projects and all writing, the contacts; a Klein square beside the introduction from 40 rem, see [decision 0025](docs/decisions/0025-home-page.md) |
| Project page | A project is an article with its facts in the left margin (year, role, tools, links), under the opening picture on smaller screens; the home page shows the project marked featured, else the newest; projects stay out of the feed, see [decision 0026](docs/decisions/0026-project-page.md) |
| List pages | Writing lists its articles as text, the date in the left margin; Projects shows its projects with their pictures, two per row; a feed link in the footer, see [decision 0027](docs/decisions/0027-list-pages.md) |
| Practices page | A few principles, then the practices in four sections that follow the work, each with its why, its how, a public proof, a source and the principle it serves; nothing shown without a proof, see [decision 0028](docs/decisions/0028-practices-page.md) |
| Diagram language | Diagrams drawn as inline SVG at build on the 4 px grid and in the tokens: 1 px ink strokes, one element in the accent, open chevrons, real text of 12 px or more, a wide and a vertical layout chosen by the figure's width, a text description, see [decision 0029](docs/decisions/0029-diagram-language.md) |
| Practices by domain | Practices lists its principles and its domains, ordered by importance; each domain has its own page in the article layout, with its practices, a proof when there is one and "No public proof yet" when there is not, see [decision 0030](docs/decisions/0030-practices-by-domain.md) |
| Home texts and footer | The owner's introduction, a "Contact →" link in place of the contact links, and a dated Now block beside the Klein square; the footer without its line naming the person, the fonts and the year, see [decision 0031](docs/decisions/0031-home-texts-now-and-footer.md) |
| Empty pages | While nothing is published, Writing, Projects, Practices and the Colophon show an icon, one line and a link to where the work lives; the home page hides its peek; placeholders become drafts, left out of the published site, see [decision 0032](docs/decisions/0032-empty-pages.md) |
| Klein square | A quote by Alberto Brandolini in the Klein square of the home page, in Zodiak with a large opening mark, shown when the square is wide enough, see [decision 0033](docs/decisions/0033-klein-square-quote.md) |
| About page | While its text is not written, the About page shows the empty state, with a link to LinkedIn, see [decision 0034](docs/decisions/0034-about-empty-page.md) |
| Mark and icons | "aj" in lower case Geist Mono, paper on a Klein square, for the tab icon, the home-screen icons, the manifest and the social image, not in the header; X joins the contact links, see [decision 0035](docs/decisions/0035-site-mark-and-icons.md) |
| Mark in the header | The header starts with "aj", the letters alone at 24 px in the accent, in place of the name, see [decision 0036](docs/decisions/0036-mark-in-the-header.md) |
| Introduction and Colophon line | The introduction says "software engineer", without "backend"; the Colophon's empty state says "Ce musée est encore en test A/B." in French, see [decision 0037](docs/decisions/0037-introduction-and-colophon-line.md) |
| CV | "CV (PDF)" at the end of the links of the Contact page, one PDF per language, without a phone number, see [decision 0038](docs/decisions/0038-cv-on-the-contact-page.md) |
| Checks and merge | The browser tests run on several machines at the same time, and not at all when only documentation changes; GitHub merges a reviewed pull request once its checks pass, see [decision 0039](docs/decisions/0039-parallel-checks-and-auto-merge.md) |
| Hosting | Cloudflare Pages serves the static files at `abdellahjebar.pages.dev` until the site has its own domain; deployments are started by hand from `main`, see [decision 0040](docs/decisions/0040-hosting.md) and [decision 0041](docs/decisions/0041-pages-address.md) |

Page structure and content are not decided yet. Every decision is recorded in [`docs/decisions`](docs/decisions/README.md).

## Typography

| Role | Font | Licence | In this repository |
|---|---|---|---|
| Data: numbers, dates, labels, navigation, code | Geist Mono | SIL OFL 1.1 | yes |
| Titles and reading text | Satoshi | ITF Free Font License 2.0 | **no**, fetched at build |
| Announcements and quotes | Zodiak | ITF Free Font License 2.0 | **no**, fetched at build |

The ITF licence allows a site to serve these fonts from its own server. It does not allow publishing the font files in a public repository, so they are never committed. A script will download them from the official source, check their checksum and place them in `fonts/itf/`, which git ignores. A CI check will fail if one of these files ever enters the tree.

## Develop

Node 22 or later (CI uses the version in `.nvmrc`) and npm.

| Command | What it does |
|---|---|
| `npm ci` | Installs the exact versions of `package-lock.json` |
| `npm run fonts` | Downloads Satoshi and Zodiak from Fontshare into `fonts/itf/` and checks their SHA-256; `dev` and `build` run it first |
| `npm run dev` | Starts the development server |
| `npm run typecheck` | Generates the route types, then checks types |
| `npm run lint` | ESLint with the Next.js, React, Hooks and accessibility rules |
| `npm run format` | Checks formatting (`npm run format:write` fixes it) |
| `npm test` | Unit tests (Vitest) |
| `npm run test:browser` | Browser tests on the built site (Playwright): run `npm run build` first; once, `npx playwright install chromium firefox webkit` |
| `npm run build` | Static export to `out/` |
| `npm run check:size` | Fails if a page of `out/` can load more than 200 KB of JavaScript (gzip), lazily loaded chunks included, or if a JavaScript file is reached by no page; warns above 170 KB |

Every dependency is pinned to the newest version published more than seven days earlier ([decision 0012](docs/decisions/0012-framework-and-rendering.md)).

**Fonts.** Satoshi and Zodiak are under the ITF Free Font License, which allows serving them from the site but not publishing the files: they are downloaded before each build, never committed, and a CI check fails if one is tracked. Their checksums are in `scripts/fonts.json`; when Fontshare publishes a new version, the build stops until the checksum is updated on purpose ([decision 0015](docs/decisions/0015-design-tokens-and-fonts.md)). Geist Mono comes from the `geist` package.

**Design tokens.** `src/app/styles/tokens.css` holds every value of the visual identity, named after the decision records, and removes Tailwind's defaults: a colour, size or space that is not a token has no class. `src/app/styles/tokens.test.ts` checks the tokens against the records.

`package.json` overrides the ESLint version accepted by three plugins of `eslint-config-next` (`eslint-plugin-react`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`). They still declare ESLint 9 at most, and ESLint 9 reached end of life on 6 August 2026; they were checked to report their rules on ESLint 10. The overrides go once these plugins declare ESLint 10.

## Working rules

- `main` is protected: changes arrive by pull request, as merge commits, with the full history kept.
- Commits and pull request titles follow [Conventional Commits](https://www.conventionalcommits.org/), in English.
- Merge with `.github/scripts/merge-pr.sh <number>`, which keeps the merge commit body neutral.

## Licence

Code: MIT, see `LICENSE`. Texts, images and identity: all rights reserved, see `LICENSE-CONTENT.md`. Fonts keep their own licences.
