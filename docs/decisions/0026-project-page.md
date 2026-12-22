# 0026. Project page: an article with its facts in the left margin

- Status: Proposed
- Date: 2026-12-23
- Category: design
- Amends: [0025](0025-home-page.md) (the peek takes its project from the project index)
- Revisit when: a project needs facts the margin cannot hold, projects should join the feed, or there are enough projects for the list page to need more than a title and a line

## Context

[0023](0023-article-layout.md) tells projects as articles, and [0024](0024-article-pipeline.md) sets how an article is written and built. The home page of [0025](0025-home-page.md) shows "the project to show first", for now a placeholder. No project can be written yet: what a project carries beyond an article is not set.

A project page explains decisions, like an article. A hurried reader, a recruiter or a tech lead, also looks for a few facts: the year, the author's role, the tools, the code.

## Options considered

| Topic | Options |
|---|---|
| **Project facts** | F1. As an article: the year and the tools in the left margin, in place of the date and subjects. F2. The left margin extended: year, role, tools, links. F3. A sheet under the opening picture: the same facts in one row between two rules, before the text |
| **Project on the home page** | H1. The newest. H2. One chosen by the author, else the newest |
| **Feed** | R1. Projects join the feed of writing. R2. Writing only |
| **End of page** | E1. Previous and next among projects, as articles. E2. A link back to the list |

## Constraints (pass or fail)

- **The article layout of [0023](0023-article-layout.md)** and the pipeline of [0024](0024-article-pipeline.md).
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %, targets of 44 px.
- **No script added.**
- **Both languages** with translated addresses ([0020](0020-default-language-and-addresses.md), [0024](0024-article-pipeline.md)).

## Criteria, in order of importance

1. **The story comes first;** the facts a hurried reader looks for are at hand.
2. **Consistent with articles.**
3. **Few new parts,** checked at build time.

## How the options were compared

- **Project pages of personal sites,** measured at 1440 × 900 and 390 × 844: Paul Stamatiou (Stocketa), Leland Jansen (Spoor), Rasmus Andersson (Pointer latency, Inter), Jake Lazaroff (SongRender), Maggie Appleton; and the project lists of Anthony Fu, Arpit Bhayani, Rauno Freiberg and Paco Coursey.
- **Earlier notes on case studies** for developers: three to five case studies rather than many projects, each giving the context, the author's own role, the choices and trade-offs, the results and the lessons; tech leads want the repository.
- **Test page.** A copy of the built site with a placeholder project in the article layout and each option for the facts, in light and dark, at 390, 900 and 1440 px.

What the research and the test showed:

- **Well-made personal sites tell a project as an article:** a title, a line, a date, a picture, then the story. Almost none shows a table of role, tools and team.
- **The one frequent addition is a link to the project itself,** its site or repository, near the title.
- **Hiring guides ask for the role, the tools and the repository at a glance;** the context, trade-offs, results and lessons belong to the story.
- **A sheet under the picture reads as a form,** and on a computer its four narrow columns break the tools word by word. The left margin holds the same facts beside the text, as the date and subjects of an article.

## Decision

**F2, H2, R2, E1.**

### Writing a project

- **One folder per project** in `content/projects/<id>/`: `fr.mdx`, `en.mdx`, the opening picture `cover.png` and the other pictures, as articles ([0024](0024-article-pipeline.md)).
- **Frontmatter:** `title`, `slug`, `summary`, `date`, `stack` (at least one tool), `cover.alt`, and optionally `role`, `links` (`repository` and `site`, full addresses) and `featured`. The index checks every field at build time and stops the build with the file and the field.
- **The same vocabulary and checks as articles:** Markdown, `Figure`, notes beside their paragraph; each project in both languages; no two projects share a name in a language.

### The project page

- **The article layout of [0023](0023-article-layout.md),** at `/fr/projets/<slug>/` and `/en/projects/<slug>/`, its pair in the other language for hreflang and the language switch; Projects stays marked in the menu.
- **The facts in the left margin,** in place of the date and subjects: Year, Role, Stack, Links, each a label in Geist Mono with its value below; Role and Links only when written. From 80 rem in columns 1 to 2 beside the first paragraph; under 80 rem under the opening picture, in two columns. Each link is 44 px high and marked with an arrow hidden from screen readers.
- **Previous and next among projects** at the end of the page, as articles.

### The home page

- **The peek shows the project marked `featured`,** else the newest. More than one marked stops the build. Its picture, label, title and summary come from the project; the title links to its page.
- **This amends [0025](0025-home-page.md):** the placeholder project gives way to the project index; a placeholder project in both languages stays among the example content until real projects are written.

### Feed

- **Writing only.** Projects stay out of the feed for now.

## Consequences

- **Articles and projects share their pipeline:** the index, the checks and the layout are written once and used for both, with the facts as the one difference.
- **The list page of Projects is not designed yet;** it stays a placeholder until its own decision.
- **Tests** check, in both languages and every engine: the facts sit in columns 1 to 2 from 80 rem and under the picture below; every link is 44 px high; contrast of at least 4.5 in both themes; nothing overflows from 320 px, at text 200 % and zoom 400 %; the language switch, previous and next, and the menu; no script is added; the home page links to the project shown first. Unit tests check the frontmatter, the language pairs, the names and the rule of the featured project.

## Sources

- Paul Stamatiou, [Stocketa](https://paulstamatiou.com/stocketa) (2023).
- Jake Lazaroff, [SongRender](https://jakelazaroff.com/projects/songrender).
- Rasmus Andersson, [Pointer latency](https://rsms.me/projects/pointer-latency/).
- Free-Work, [Portfolio développeur : exemples, structure et conseils](https://www.free-work.com/fr/tech-it/blog/talents-it/portfolio-developpeur-exemples-structure-et-conseils-pour-se-demarquer) (June 2026).
