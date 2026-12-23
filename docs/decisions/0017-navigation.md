# 0017. Navigation: a fixed one-line header, a curtain footer, FR / EN at the top

- Status: Accepted, amended by [0022](0022-header-and-phone-menu.md) (the header's height and its phone layout), and by [0031](0031-home-texts-now-and-footer.md) (the footer without its first line)
- Date: 2026-12-21
- Category: design
- Revisit when: the header needs a sixth entry, the site gains a third language, the fixed header hides content when zoomed or on a real phone, or the curtain footer gets in the way of a component that stacks above the page

## Context

The site will have these pages: Projects (each told as an article that follows the work), Writing, Practices, About (with Reading and Interests), Colophon and Contact. The home page is composed from the others. Decision [0011](0011-responsive-and-input.md) set the rules every navigation must follow: always visible, no menu button, at most five entries, 44 px targets. Decision [0013](0013-languages-and-urls.md) set the addresses `/fr/` and `/en/` and a language switch that leads to the same page in the other language.

This decision sets what the reader sees at the top and the bottom of every page, and where the language switch sits.

## Options considered

Header:

| Option | Principle |
|---|---|
| **E1.** Name and language | The home page and the footer carry the site map |
| **E2.** Name, menu, language on every page | One line, the same everywhere |
| **E3.** As E2, without name and menu on the home page | The home page is already the table of contents |

Header position:

| Option | Principle |
|---|---|
| **P1.** Scrolls with the page | The header leaves with the top of the page |
| **P2.** Fixed at the top | The header stays on screen |
| **P3.** Hides on the way down, returns on the way up | Partly fixed |

Footer:

| Option | Principle |
|---|---|
| **F1.** A small footer | A line and a year, as on most personal sites |
| **F2.** A curtain footer | The page slides up like a curtain and uncovers a footer that waits behind it, holding the site map and the name set large |

Language switch:

| Option | Principle |
|---|---|
| **L1.** "English" / "Français", top and bottom | The other language, named in its own language |
| **L2.** "FR / EN", top and bottom | Both codes, the current one marked |
| **L3.** "FR / EN", top only | As L2, not repeated in the footer |
| **L4.** Bottom only | The most discreet |

## Constraints (pass or fail)

| Constraint | E1 | E2 | E3 |
|---|---|---|---|
| A reader can reach every page from any page without scrolling to the end | Fail | Pass | Fail on the home page, Pass elsewhere |
| Repeated navigation in the same relative order on every page (WCAG 2.2, 3.2.3) | Pass | Pass | Pass |
| Always visible, no menu button, at most five entries ([0011](0011-responsive-and-input.md)) | Pass | Pass | Pass |

| Constraint | L1 | L2 | L3 | L4 |
|---|---|---|---|---|
| Found at once by a reader who arrived in the wrong language | Pass | Pass | Pass | Fail |
| Leads to the same page in the other language ([0013](0013-languages-and-urls.md)) | Pass | Pass | Pass | Pass |

The navigation, the header position and the footer need no JavaScript in every option, except P3, which watches the scroll direction.

## Criteria, in order of importance

1. **A reader finds the pages and the other language from anywhere, without guessing.**
2. **Consistent with the identity**: editorial and calm; the content and the name come first; the navigation reads like the running head of a magazine, not an application bar.
3. **Accessible** with keyboard, touch and screen readers, at every width and when zoomed.
4. **The same on every page**, so the grid never moves between pages.

## How the options were compared

- **Research.**
  - Visible navigation is used far more than hidden navigation on desktop: 17 % against over 43 % in a study of 179 people (Nielsen Norman Group).
  - In a 2024 experiment with 24 participants, a fixed header made search tasks slightly faster (46.9 s against 50.0 s) with the same errors. 75 % preferred it, mostly because the navigation was easier to find (6.0 against 4.6 out of 7).
  - Nielsen Norman Group asks for a fixed header that is small, opaque and barely animated. It finds the header that hides and returns (P3) "works moderately well", because it distracts readers who scroll up to reread.
  - Guides for two-language sites place the switch at the top, on every page, and name languages in their own language rather than with codes or flags.
  - A footer can hold the full site map on a site of about 25 pages or fewer. It complements the top navigation; it does not replace it.
- **Observation.** Sixteen personal sites, studios and magazines were surveyed. Personal sites show the same links on phones as on computers, keep a small footer, and 13 of 16 headers scroll with the page. None is bilingual.
- **Test page.** E1, E2 and E3, P1 and P2, F2 and L1 to L3 were rendered on the private test page with fictional content: a home page and one project told as an article. Widths were 360, 390, 768, 1024, 1440 and 1920 px, plus a phone held sideways, in light and dark. Its texts and layout are not decisions.

What the test showed:

- **E3** hides the name and the menu on the home page only: entering an article makes the menu appear. **E2** keeps one line everywhere.
- **F2** fills the grid width with the name at every size (98 to 99 %), never scrolls sideways, and fits within the screen height. On a phone held sideways it does not fit and becomes an ordinary footer.
- **L2** keeps both languages visible and shorter than L1; screen readers announce each code by its language name.

## Decision

**E2, fixed (P2), with the curtain footer (F2) and FR / EN at the top only (L3).**

### Header

- **One line on every page:** the name (link to the home page), the menu **Projets, Écrits, Pratiques, À propos**, and **FR / EN**. Four entries, under the limit of five of 0011.
- **Set on the grid** of [0010](0010-grid-layout.md): the name at the start of the columns, the language at their end, and **the menu in the middle of the space between them**, the same space on both sides at every width. Under 40 rem, two rows: the name and the language, then the menu; it wraps, it never overflows.
- **Why the menu leaves the column lines:** it first started on one (column 7 on 12, column 3 on 8). Since the name and the language are not the same width, the space on each side then changed with the screen: 192 px on the left and 487 on the right at 1229 px, so the menu leaned toward the name, and 577 and 297 at 1440 px, so it leaned the other way. Four placements were compared on a test page: that one, from the middle column, the most balanced column at each width, and centred. Only the centred one gives equal space everywhere (339 / 339 px at 1229, 437 / 437 at 1440). The name, the language and the rule keep the grid's edges.
- **Geist Mono in small capitals**, the `data` role of [0001](0001-typography.md). The current page is underlined and marked `aria-current="page"`. Klein blue is not used here: the accent stays rare.
- **A 1 px rule** under the header, on the grid columns, not across the page margins.
- **Targets of 44 px** for every link, by finger and by mouse ([0011](0011-responsive-and-input.md)). The header is one row of 44 px targets above its rule, two rows under 40 rem.
- **A skip link** ("Aller au contenu" / "Skip to content") comes first, hidden until it receives keyboard focus, 44 px high, and leads to `main`.

### Position

- **Fixed at the top** (`position: sticky`), opaque, on the paper colour, with no shrinking or hiding.
- **Released below 30 rem of height**, as 0011 requires for anything sticky (WCAG technique C34), and when printing.
- **`scroll-padding-top`** equals the header height, so a focused element or an anchor is never hidden under it (WCAG 2.4.11).
- The header's motion stays the one of [0014](0014-motion.md): its signature once per visit, nothing on scroll.

### Language switch

- **"FR / EN" in the header only**, at the end of the line. The current language is underlined and marked `aria-current="true"`.
- **Each code has its language name as accessible name, in its own language:** `lang="fr" aria-label="Français"`, `lang="en" aria-label="English"`, with `hreflang`. Guides advise against codes; this is a deliberate exception, chosen for its brevity in the small-capital line, and the accessible names make up for it.
- The link leads to the same page in the other language, as [0013](0013-languages-and-urls.md) requires.

### Footer

- **A curtain footer, in CSS only.** `main` sits above, opaque, at least the screen's height (`min-height: 100svh`). The footer waits behind it at the bottom (`position: sticky; bottom: 0`), and the page slides up to uncover it. The movement follows the scroll exactly: nothing is animated, nothing to reduce.
- **Klein blue flat with paper text**, the light blue with dark text in the dark theme ([0006](0006-dark-theme.md)). Contrast 9.5:1 and 9.2:1; the smaller lines, at 72 % opacity, keep at least 4.6:1.
- **Content:** a line naming the person, the fonts and the year; **Pages** (the four menu entries); **Le site** (Colophon, Contact, GitHub); the name set large across the grid width, cut by the bottom edge, hidden from screen readers since the name is already in the header.
- **The name's size follows the grid width** (`min(16.1cqi, 32svh)`): it fills the columns at every width and never takes more than a third of the screen's height. The factor depends on the name: 21.8 was measured on the test page's shorter name; "Abdellah Jebar" in Satoshi is 6.2 times its font size wide, so 16.1 fills the columns, as the browser tests check.
- **Released below 30 rem of height and when printing**: it becomes an ordinary footer.
- No language switch in the footer (L3).

## Consequences

- **0011 said "The header is not sticky."** This decision makes it sticky, under the conditions 0011 had set for that case: released below 30 rem of height, with `scroll-padding-top`. A note in 0011 points here.
- **The test page used smaller targets with a mouse** (28 px) and a 64 rem breakpoint. The real header follows 0011: 44 px targets and the breakpoints of 40 and 80 rem.
- **The fixed header takes vertical space:** one row of 44 px on wide screens, two rows (about 90 px) under 40 rem, which is about a tenth of a phone screen held upright. To check on a real phone.
- **The footer repeats the menu.** This follows the footer guidance: the top navigation and the footer site map complement each other.
- **Anything that stacks above the page** (a dialog, a menu) must sit above both `main` and the footer.
- **The scrollbar track beside the footer** and the selection colours belong to the site's default behaviours (issue [#58](https://github.com/abdellahjebar/portfolio/issues/58)), not to this decision.
- **Tests** check, at every width of 0011, that the header holds on one row (two under 40 rem) with the same space on both sides of the menu, that no target is under 44 px, that nothing scrolls sideways, that the keyboard order is skip link, name, menu, language, and that each page's language link points to its pair.

## Sources

- Nielsen Norman Group, [Beyond the hamburger: navigation discoverability on desktop](https://www.nngroup.com/articles/find-navigation-desktop-not-hamburger/) (2016) and [Hamburger menus and hidden navigation](https://www.nngroup.com/articles/hamburger-menus/).
- Nielsen Norman Group, [Sticky headers: 5 ways to make them better](https://www.nngroup.com/articles/sticky-headers/) (2021).
- Murano and Kongshaug, [Persistent and non-persistent website headers](https://scitepress.org/publishedPapers/2024/125549/pdf/index.html), ICEIS 2024.
- Nielsen Norman Group, [Web page footers 101](https://www.nngroup.com/articles/footers/) (2019).
- U.S. Web Design System, [Select a language: two languages](https://designsystem.digital.gov/patterns/select-a-language/two-languages/).
- Smashing Magazine, [Designing a perfect language selector UX](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/) (2022).
- W3C, [Understanding WCAG 2.2, 3.2.3 Consistent navigation](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation) and [technique C34](https://www.w3.org/WAI/WCAG22/Techniques/css/C34).
- Fancy Components, [Sticky footer](https://www.fancycomponents.dev/docs/components/blocks/sticky-footer), MIT: the curtain technique.
