# 0027. List pages: Writing as text, Projects with pictures

- Status: Accepted, amended by [0032](0032-empty-pages.md) (an empty list shows the empty state)
- Date: 2026-12-23
- Category: design
- Revisit when: a list grows long enough to need grouping by year, filters by subject or more than one page, or a project has no picture worth showing

## Context

The Projects and Writing pages are still placeholders: the title and the line of [0021](0021-page-opening-and-contact.md). The home page of [0025](0025-home-page.md) links to both, "All projects" and "All writing". Articles ([0024](0024-article-pipeline.md)) and projects ([0026](0026-project-page.md)) have their index, with a title, a summary, a date, and for projects the tools and an opening picture. How each list shows its entries, whether the two lists share one form, and where the feed of [0024](0024-article-pipeline.md) is offered are not set.

Grouping by year and filters by subject are left for later.

## Options considered

| Topic | Options |
|---|---|
| **Form** | O1. One form for both lists. O2. A form for each list, on the same grid and type sizes |
| **Writing** | W1. Text: the date, the title, a line of summary. W2. The same with each article's opening picture |
| **Projects** | P1. Pictures: the opening picture, the year and tools, the title, a line of summary. P2. A table of facts: year, project and line, tools, links |
| **Feed** | R1. A visible link at the top of Writing, besides the link in the page head. R2. The link in the page head only, as today. R3. A visible link in the footer of every page, besides the link in the page head |

## Constraints (pass or fail)

- **The page opening of [0021](0021-page-opening-and-contact.md)** and the grid of [0010](0010-grid-layout.md).
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %, targets of 44 px.
- **No script added.**
- **Both languages** with translated addresses ([0020](0020-default-language-and-addresses.md), [0024](0024-article-pipeline.md)).

## Criteria, in order of importance

1. **Each list reads at a glance:** what it holds, how recent it is, where to go.
2. **Consistent with the pages already built:** articles, projects and the home peek.
3. **Few new parts.**

## How the options were compared

- **List pages of personal sites,** measured at 1440 × 1000 and captured at 390 px: 8 lists of projects (Rasmus Andersson, Anthony Fu, Paco Coursey, Brittany Chiang, Shu Ding, Rauno Freiberg, Jake Lazaroff, Frank Chimero) and 17 lists of writing (Guillermo Rauch, Thorsten Ball, Dan Abramov, Craig Mod, Jake Lazaroff, Paco Coursey, Anthony Fu, Pedro Duarte, Julia Evans, Shu Ding, Brent Jackson, Emil Kowalski, Lee Robinson, Maxime Heckel, Arpit Bhayani, Paul Stamatiou, Maggie Appleton). For each: what a row shows, pictures, dates, words per row, columns, and where a feed link sits.
- **Pioneers on lists and tables:** Bringhurst and Tschichold (columns held by alignment and space, no vertical rules, thin horizontal rules only when they help the eye), Tufte (keep only what is read), Müller-Brockmann (every element on the grid).
- **Test page.** A copy of the built site with the Writing list and both Projects options, in light and dark, at 390, 768 and 1440 px.

What the research and the test showed:

- **Writing is text:** 15 lists of 17 show no picture. The date is there in 15 of 17, often in a left margin (Rauch, Paco, Thorsten Ball, Julia Evans). A row holds the title and at most one line, about 9 words at the median.
- **Projects divide:** pictures in 3 lists of 8, from people whose work is seen (Rauno, Lazaroff, Chimero); text in 5 of 8, from engineers. Brittany Chiang alone gives the facts as a table.
- **Every site where both lists were measured gives them two forms** (Paco, Anthony Fu, Lazaroff, Shu Ding, Rasmus Andersson): a project is known by what it shows, an article by its title and date.
- **A feed link is visible in 7 sites of 11,** at the top of the writing page in 5 of them, as a word or a sentence rather than an icon (Thorsten Ball, Julia Evans, Lazaroff).
- **Checked on a phone with the built pages,** a subscription link at the top of Writing drew the eye for a use few readers have; the footer already holds the links about the site (Colophon, Contact, GitHub).
- **On the test page,** the table of facts beside the Writing list read as two lists of rules almost alike, and with a few projects it looks empty; the pictures keep the year and tools in their label and carry on the home peek.

## Decision

**O2, W1, P1, R3.**

### Writing

- **A list in text, newest first:** the date, then the title as a link, then the summary in one line, between thin soft rules.
- **On the grid of the article ([0023](0023-article-layout.md)):** from 80 rem the date in columns 1 to 2, the title and summary in columns 3 to 8 with the rule above them; under 80 rem the date above the title, in the narrow column of [0021](0021-page-opening-and-contact.md).
- **No picture,** even when the article has one.

### The feed

- **"RSS feed ↗" / "Flux RSS ↗" in the footer of every page,** after GitHub among the links about the site, in their style, 44 px high, the arrow hidden from screen readers. It leads to the feed of the page's language. The link in the head of every page stays.

### Projects

- **Pictures, newest first:** the opening picture of each project, a label with the year and the tools, the title as a link, the summary.
- **Two per row in columns 3 to 10 from 80 rem** (the wide width of [0023](0023-article-layout.md)), two per row on 8 columns, one on 4. The pictures at 3 by 2, with the soft outline of the article's pictures.
- **The project marked `featured` ([0026](0026-project-page.md)) is not singled out** in the list; it leads only on the home page.

### Both

- **The page opening of [0021](0021-page-opening-and-contact.md)** above each list, the type sizes of [0008](0008-type-scale.md) and the spaces of [0009](0009-spacing-scale.md); every link at least 44 px high.
- **The lists read the existing indexes** of articles and projects; nothing new to write.

## Consequences

- **Each project needs a picture worth showing:** a diagram, a screenshot or a photo. The index already requires one ([0026](0026-project-page.md)).
- **Grouping by year, filters by subject and more than one page** wait for their own decision, when the lists are long enough.
- **Tests** check, in both languages and every engine: the date in the left margin from 80 rem and above the title below; projects two per row and then one; every link 44 px high; contrast of at least 4.5 in both themes; nothing overflows from 320 px, at text 200 % and zoom 400 %; the order, newest first; every link leads to a page that exists; the feed link in the footer; no script added.

## Sources

- Robert Bringhurst, _The Elements of Typographic Style_, version 4.0 (2012), on tables and lists.
- Edward Tufte, _The Visual Display of Quantitative Information_, 2nd edition (2001), on data-ink.
- Josef Müller-Brockmann, _Grid Systems in Graphic Design_ (1981).
- Thorsten Ball, [Blog](https://thorstenball.com/blog/).
- Brittany Chiang, [All projects](https://brittanychiang.com/archive).
- Rauno Freiberg, [Craft](https://rauno.me/craft).
- Jake Lazaroff, [Projects](https://jakelazaroff.com/projects).
