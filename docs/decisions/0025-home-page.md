# 0025. Home page: the name, an introduction, a peek of three items and a Klein square

- Status: Accepted, amended by [0026](0026-project-page.md) (the peek takes its project from the project index), by [0031](0031-home-texts-now-and-footer.md) (the texts, a Now block, a link to Contact), by [0032](0032-empty-pages.md) (the peek is hidden while nothing is published), and by [0033](0033-klein-square-quote.md) (the Klein square holds a quote)
- Date: 2026-12-22
- Category: design
- Amends: [0002](0002-colour.md) (a Klein square on the home page from 40 rem), [0021](0021-page-opening-and-contact.md) (the home page's title spans the grid)
- Revisit when: the texts are written, the first project is published, the content of the Klein square is chosen, or more than about twelve items are published and an index becomes useful

## Context

The home page is a placeholder: the name as a title, nothing else. [0017](0017-navigation.md) says the home page is composed from the others, and [0022](0022-header-and-phone-menu.md) counts on it, with the footer, to keep the pages within reach on a phone, where they sit behind Menu.

The site is the portrait of a person, not a product page: the home page says who he is and leads to the work, without status, availability or claims. A private test page (version D, 21 December) already set a first home page on the real grid: the name across the grid, a rule, an introduction in the narrow column, a register of projects, a Klein square. It was a test, not a decision.

## Options considered

| Option | What it shows |
|---|---|
| **1. The card** | The name, two or three sentences with links in the text, the contacts. The page fits in one screen. |
| **2. Version D set to the system** | The name across the grid, a 2 px rule, an introduction in the narrow column, a dated register of four to six projects and three articles, the contacts, and a Klein square beside the introduction. |
| **3. The register** | The name, one line, then a single numbered list of everything published (number, title, type, date) in Geist Mono. |
| **4. The poster** | A sentence of eight to twelve words holding the name, set large, its following lines indented to column 3; then three columns: projects, writing, elsewhere. |
| **5. The top of 2, with a peek** | The top of option 2, then three items in pictures (one project, the two latest articles) in the narrow column, instead of the register. |

## Constraints (pass or fail)

- **The system already set:** the type scale of [0008](0008-type-scale.md), the spacing of [0009](0009-spacing-scale.md), the grid of [0010](0010-grid-layout.md), sizes only from these.
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %, targets of 44 px.
- **No JavaScript added.**
- **Not selling:** no status, availability, skills list or claims.
- **Both languages,** English first ([0020](0020-default-language-and-addresses.md)).

Option 3 needs ten to twelve real items to work; the site has two. Option 4 makes a sentence the most exposed text of the site, in two languages, and fills a phone's first screen with it. Both pass, but fail criterion 1 or 4 for now.

## Criteria, in order of importance

1. **Says who the person is in a few seconds, calmly:** one strong element, the rest held by the grid.
2. **Leads to the work in one step.**
3. **Consistent with the identity and the other pages.**
4. **Easy to keep up to date.**

## How the options were compared

- **Pioneers of the front page.** Vignelli (The Vignelli Canon: one or two sizes per page, flush left, white space "more important than black"), Müller-Brockmann (Grid Systems; the *musica viva* poster), Gerstner (Designing Programmes: a programme rather than one layout), Tschichold (Die neue Typographie: asymmetry, and a warning against meagreness), Rams's ten principles; on the web, Reichenstein and Chimero.
- **Twenty-six personal home pages measured** at 1440 × 900 and 390 × 844 in Microsoft Edge: engineers (among them Emil Kowalski, Paco Coursey, Rasmus Andersson, Guillermo Rauch, Dan Abramov, Julia Evans, Simon Willison) and designers and writers (among them Frank Chimero, Maggie Appleton, Craig Mod, Bret Victor, Matthew Butterick, Experimental Jetset).
- **Test page.** A copy of the built site with each option set in the real home page (header, grid, fonts, curtain footer), in light and dark, at 390, 900 and 1440 px. Its texts and pictures are placeholders, not decisions.

What the research and the test showed:

- **The calm home pages put the name small and the work early.** Among the engineers, the name is 1 to 2 times the text (median about 1.9), the introduction 20 to 35 words, the list 6 to 20 items; 13 of 16 pages are static, 9 show no picture in the first screen.
- **The pioneers agree on one strong element, few sizes, and a grid that forbids arbitrary placement.** None writes about screens: what they imply for the web is a transposition.
- **A register reads as an archive** on the home page; it belongs on Projects and Writing. A peek of a few items in pictures gives a first taste and makes the page alive without motion.
- **A large peek competes with the name.** Set across the grid, the project's picture became the strongest element of the page. Inside the narrow column, it stays below the name.
- **A status panel ("Now") reads as an announcement** and was turned down. The Klein square stays as composition; its content is not chosen.
- **On a phone, the square brings nothing:** it comes after the peek, just above the Klein curtain footer, and becomes the heaviest block of the page.

## Decision

**Option 5.**

### Layout, on the grid of [0010](0010-grid-layout.md)

| Element | 12 columns | 8 columns | 4 columns | Type |
|---|---|---|---|---|
| Title (`h1`): the name | 1 to 12 | 1 to 8 | 1 to 4 | "title" size of [0021](0021-page-opening-and-contact.md) |
| Rule, 2 px, ink | 1 to 12 | 1 to 8 | 1 to 4 | — |
| Introduction: one sentence in muted ink, then a paragraph of 50 words at most | 3 to 8 | 1 to 6 | 1 to 4 | step 1, then text 18/28 |
| Klein square | 10 to 12, beside the introduction | 7 to 8 | none | label 12 and data 14, Geist Mono |
| Label "Peek" ("Aperçu" in French), a heading (`h2`) | 3 to 8 | 1 to 6 | 1 to 4 | label 12, Geist Mono |
| Peek: two items stacked, then one taller item | 3 to 5 and 6 to 8 | 1 to 3 and 4 to 6 | three items stacked | see below |
| Links "All projects →", "All writing →" | 3 to 8 | 1 to 6 | 1 to 4 | data 14, Geist Mono |
| Contacts: the contact links of [0021](0021-page-opening-and-contact.md) (email, GitHub, LinkedIn) | 3 to 8 | 1 to 6 | 1 to 4 | as on the Contact page |

- **The title spans the grid** on the home page only; every other page keeps the opening of [0021](0021-page-opening-and-contact.md).
- **Spaces** come from [0009](0009-spacing-scale.md): 3.5 rem above the title, 1.75 rem around the rule, 3.5 rem between the blocks.

### The peek

- **Three items:** the project to show first, and the two latest articles.
- **Each item:** a picture, then a label (type and date, Geist Mono), the title, one line of summary in muted ink. The title is the link; it changes colour on hover like every link. No frame, no shadow, sharp corners ([0005](0005-corners.md)), no motion ([0014](0014-motion.md)).
- **From 40 rem:** the two articles stacked on the left, a square picture on one column and the text beside it; the project on the right, its picture at 3:2 above the text.
- **Under 40 rem:** the three items alike and stacked, the project first: a square picture on one column, the text on three.
- **Pictures** are the opening picture of each article ([0024](0024-article-pipeline.md)) and of each project, with their width and height, loaded lazily.

### The Klein square

- **From 40 rem only:** a square of flat Klein beside the introduction, its top on the introduction's first line. Under 40 rem it is not drawn.
- **Its content is not chosen.** It holds placeholder text until a later decision; it is not a status panel.
- **This amends [0002](0002-colour.md)**, which says Klein never fills large areas: the curtain footer of [0017](0017-navigation.md) and this square are the two exceptions.

## Consequences

- **The name appears three times** on the home page: in the header, as the title and in the curtain footer. Accepted for now: each has its role (way home, title of the page, signature).
- **Projects need an opening picture.** The project page is not designed yet; its record must give each project a picture, as articles have.
- **Until the first project is published,** a placeholder project holds its place in the peek and leads to Projects. When projects get their own index, the peek takes the project chosen to show first from it.
- **The texts are placeholders:** the introduction, the square's content and the summaries.
- **Tests** check, in both languages and every engine: the title and every block sit on their columns at 4, 8 and 12 columns; the peek shows the latest articles from the index and links to them; the square shows from 40 rem and not under; every link is 44 px high; nothing overflows from 320 px, at text 200 % and zoom 400 %; contrast of at least 4.5 in both themes, the square's text included; no script is added.

## Sources

- Massimo Vignelli, [The Vignelli Canon](https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf) (2010).
- Helen Armstrong (ed.), *Graphic Design Theory: Readings from the Field* (2009): Müller-Brockmann, Gerstner, Tschichold.
- Vitsœ, [Dieter Rams: ten principles for good design](https://www.vitsoe.com/us/about/good-design).
- Oliver Reichenstein, [Web Design is 95% Typography](https://ia.net/topics/the-web-is-all-about-typography-period) (2006).
- Frank Chimero, [The Web's Grain](https://frankchimero.com/blog/2015/the-webs-grain/) (2015).
