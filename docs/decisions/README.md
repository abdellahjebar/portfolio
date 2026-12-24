# Decision records

Each significant choice is recorded once: the context, the options compared, the criteria, the decision and its consequences. A record is never rewritten to change its decision. A new record supersedes it, or amends part of it, so the reasoning stays visible over time. Only the status line of the older record changes, to point to the newer one.

| No. | Decision | Category | Status |
|---|---|---|---|
| [0001](0001-typography.md) | Typography: Geist Mono, Satoshi and Zodiak | design | Accepted, amended by 0004 |
| [0002](0002-colour.md) | Colour: Papier clair background with a single Klein blue accent | design | Accepted (provisional) |
| [0003](0003-icons.md) | Icons: Phosphor, weight chosen by size | design | Accepted (provisional) |
| [0004](0004-typography-roles.md) | Typography roles: one voice per family | design | Accepted |
| [0005](0005-corners.md) | Corners: sharp | design | Accepted (provisional) |
| [0006](0006-dark-theme.md) | Dark theme: automatic, same warm hue | design | Accepted (provisional) |
| [0007](0007-base-unit.md) | Base unit and rhythm: 4 px, 18 on 28, from 320 to 1440 px | design | Accepted |
| [0008](0008-type-scale.md) | Type scale: fluid major third, calm titles | design | Accepted |
| [0009](0009-spacing-scale.md) | Spacing scale: the unit inside, the rhythm between | design | Accepted |
| [0010](0010-grid-layout.md) | Grid and layout: twelve columns on the line | design | Accepted |
| [0011](0011-responsive-and-input.md) | Screens and input: two widths, visible navigation, 44 px targets | design | Accepted |
| [0012](0012-framework-and-rendering.md) | Framework and rendering: Next.js 16 as a static export | technical | Accepted |
| [0013](0013-languages-and-urls.md) | Languages and URLs: `/fr/` and `/en/`, the browser's language at `/` | technical | Accepted |
| [0014](0014-motion.md) | Motion: quiet when frequent, calm when rare | design | Accepted |
| [0015](0015-design-tokens-and-fonts.md) | Design tokens and fonts: CSS tokens only, fonts fetched and checked at build | technical | Accepted |
| [0016](0016-code-structure.md) | Code structure: five layers under `src/`, imports checked by lint | technical | Accepted |
| [0017](0017-navigation.md) | Navigation: a fixed one-line header, a curtain footer, FR / EN at the top | design | Accepted, amended by 0022, 0031 |
| [0018](0018-site-defaults.md) | Site defaults: no bounce, Klein selection, a drawn scrollbar, a steady layout | design | Accepted |
| [0019](0019-browser-tests.md) | Browser tests: Playwright Test on the built site, in three engines | technical | Accepted, amended by 0039 |
| [0020](0020-default-language-and-addresses.md) | Default language and addresses: English at `/`, page addresses in each language | technical | Accepted |
| [0021](0021-page-opening-and-contact.md) | Page opening and contact page: a title and a narrow column, an address and two links | design | Accepted, amended by 0025, 0035, 0038 |
| [0022](0022-header-and-phone-menu.md) | Header at 56 px and a Menu on phones | design | Accepted, amended by 0036 |
| [0023](0023-article-layout.md) | Article layout: the column and its margins, an opening picture under the title | design | Accepted |
| [0024](0024-article-pipeline.md) | How articles are written and built: MDX with a typed index, code block A, translated addresses, a full feed | technical | Accepted |
| [0025](0025-home-page.md) | Home page: the name, an introduction, a peek of three items and a Klein square | design | Accepted, amended by 0026, 0031, 0032, 0033 |
| [0026](0026-project-page.md) | Project page: an article with its facts in the left margin | design | Accepted |
| [0027](0027-list-pages.md) | List pages: Writing as text, Projects with pictures | design | Accepted, amended by 0032 |
| [0028](0028-practices-page.md) | Practices page: a few principles, then the practices with their proof | design | Accepted, amended by 0030 |
| [0029](0029-diagram-language.md) | Diagram language: drawn on the grid, in the tokens, made at build | design | Accepted |
| [0030](0030-practices-by-domain.md) | Practices by domain: a list page, then one page per domain | design | Accepted, amended by 0032 |
| [0031](0031-home-texts-now-and-footer.md) | Home page texts, a Now block, a link to Contact, and a footer without its first line | design | Accepted, amended by 0037 |
| [0032](0032-empty-pages.md) | Empty pages: one line and a link to where the work lives, and placeholders as drafts | design | Accepted, amended by 0034, 0037 |
| [0033](0033-klein-square-quote.md) | The Klein square holds a quote | design | Accepted |
| [0034](0034-about-empty-page.md) | The About page shows the empty state, with a link to LinkedIn | design | Accepted |
| [0035](0035-site-mark-and-icons.md) | The site's mark "aj" and its icons, social image and X | design | Accepted, amended by 0036 |
| [0036](0036-mark-in-the-header.md) | The mark "aj" replaces the name in the header | design | Accepted |
| [0037](0037-introduction-and-colophon-line.md) | "Software engineer" without "backend", and the Colophon's line in French | design | Accepted |
| [0038](0038-cv-on-the-contact-page.md) | The CV on the Contact page, one PDF per language | design | Accepted |
| [0039](0039-parallel-checks-and-auto-merge.md) | Shorter checks: browser tests in parallel, none for documentation, and auto-merge | technical | Accepted |
| [0040](0040-hosting.md) | Hosting: Cloudflare Workers, on its free address first | technical | Accepted |
| [0041](0041-pages-address.md) | Free address: Cloudflare Pages, so that LinkedIn shows the site's card | technical | Proposed |
