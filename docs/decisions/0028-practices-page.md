# 0028. Practices page: a few principles, then the practices with their proof

- Status: Accepted, amended by [0030](0030-practices-by-domain.md) (one page per domain, proof optional)
- Date: 2026-12-23
- Category: design
- Revisit when: a practice changes or is dropped, a principle no longer holds, or the page grows past what a reader can take in one visit

## Context

Navigation ([0017](0017-navigation.md)) names Practices among the site's pages; it is still a placeholder, the title and the line of [0021](0021-page-opening-and-contact.md). The site is the person and his principles: the page says how he works, helps others who want to work the same way (the why, the sources, a method they can reuse), and makes the work visible. It is not written to persuade.

The work in this repository already follows practices that leave public traces: decision records, the issue and pull request workflow, architecture boundaries checked by the linter, tests on five browser projects, a size budget, checks required on `main`, merge commits, dependency maintenance. What the page holds, in which form, how a practice is proven, and where the page stops against About and Colophon are not set.

The words of the principles and of each practice are the owner's to write; until then the page holds placeholders.

## Options considered

| Topic | Options |
|---|---|
| **Form** | P1. A short list of principles, one line each with a link. P2. A handbook: sections that follow the work, every practice in the same template. P3. A long dated essay, in prose. P4. A mix: a few principles first, then the handbook sections, each practice marked with the principle it serves |

## Constraints (pass or fail)

- **Nothing shown without a public proof:** a file on `main`, a decision record, an issue or a pull request. A practice without one is not on the page.
- **The article layout of [0023](0023-article-layout.md)** and the page opening of [0021](0021-page-opening-and-contact.md).
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %, targets of 44 px.
- **No script added.**
- **Both languages** with translated addresses ([0020](0020-default-language-and-addresses.md), [0024](0024-article-pipeline.md)).

## Criteria and weights

| Criterion | Weight |
|---|---|
| Faithful to proof: every statement has a public link | 25 |
| Real help: the why, the sources, a method others can reuse | 20 |
| Expresses the person and his principles | 15 |
| Easy to keep up to date, and dated | 15 |
| Consistent with the site: narrow column, figures, notes in the margin | 10 |
| Reads on a phone, at a fair length | 10 |
| Clear boundaries with About, Colophon and Projects | 5 |

The weights were set before any option was scored.

## How the options were compared

- **Pages of principles and handbooks,** 24 surveyed and 8 captured at 1440 and 390 px: Lee Robinson, Rauno Freiberg, Julia Evans, Dan Abramov, Steph Ango, Simon Willison, Will Larson, Patrick McKenzie, Gwern, Derek Sivers, Brian Lovin; Oxide (Principles and RFD 1), Basecamp (Shape Up), GitLab, Stripe, Linear. For each: what it says, the level, the number of items, the length, the structure, whether items link to proof, the tone, the sources, a date or a history, diagrams.
- **The practices of this repository,** listed from its files, workflows, records, issues and pull requests, each with its proof: 26 have one; versioning with release notes does not exist yet.
- **Test page.** A copy of the built site with the page in form P4, placeholder text, and a real diagram, in light and dark, at 390, 768 and 1440 px.

What the research showed:

- **Few people keep a lasting page of principles:** 2 of the 12 individuals first surveyed (Lee Robinson's beliefs, Rauno's interface guidelines). The others write dated essays.
- **Pages that help give a reason and a proof for each item,** and something to reuse: Simon Willison links each practice to his own posts, Steph Ango offers a template, Oxide cites real RFDs. Lists of values with no proof read as declarations.
- **Will Larson's test** for a useful value: it can be applied, it could be reversed, and it is honest; behaviour changes first, the text second. The UK Home Office template for a principle: statement, rationale, implications (the costs included), and a date.
- **Most pages call themselves living and show no date.** The clearest show one, with dated notes on what changed (Patrick McKenzie) or a history (Gwern, Oxide).
- **No individual page lists the books behind the practices.**

| Option | Proof 25 | Help 20 | Person 15 | Upkeep 15 | Site 10 | Phone 10 | Boundaries 5 | Score |
|---|---|---|---|---|---|---|---|---|
| P1 | 4 | 2 | 3 | 5 | 3 | 5 | 4 | 72 |
| P2 | 5 | 5 | 2 | 4 | 4 | 3 | 4 | 81 |
| P3 | 3 | 4 | 5 | 2 | 4 | 3 | 3 | 69 |
| **P4** | 5 | 5 | 5 | 3 | 5 | 3 | 4 | **89** |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5.

## Decision

**P4.**

### The page, in order

1. **The page opening of [0021](0021-page-opening-and-contact.md):** the title, then the date of the last update and a link to the page's history in git, in the left margin from 80 rem, in the label style.
2. **A short introduction,** one paragraph.
3. **Principles:** four or five, numbered, each a statement in bold and its why in one or two sentences. Each passes Larson's test.
4. **A diagram of the whole,** the way a decision becomes code, from research to merge, with a real example (issue #107, pull request #108, issue #109, pull request #110), drawn in the language of [0029](0029-diagram-language.md).
5. **The practices, in four numbered sections that follow the work:** Decide, Build, Verify, Keep.
6. **Reading:** the sources behind the practices, in two lists.
7. **Changes:** dated notes, newest first.

### A practice

- **A number and a title:** 1.1, 1.2… in the data font, the title at step 0.
- **Why,** then **How,** one short paragraph each.
- **Three facts, as in the project page ([0026](0026-project-page.md)):** Proof (a link to the public file, record, issue or pull request), Source (a book or a reference, when there is one), Serves (the principle it serves).
- **Its cost,** when it has one, in the Why.
- **A soft rule** between practices; a diagram as a figure of [0023](0023-article-layout.md) where a practice is a process.

### Proof and sources

- **Every proof is public and on `main`;** private notes are never cited.
- **A practice not yet in place is not shown.** It may appear once it is, with its proof.
- **Two lists of reading:** books on the owner's shelf that shaped a practice, and references cited in the decision records. A book is listed as an influence only when the owner confirms it.

### Boundaries

- **Practices:** what would hold on another project.
- **Colophon:** what concerns this site only (its fonts, its stack, how it is built and hosted).
- **About:** the person, his interests and his reading in general ([0017](0017-navigation.md)). Practices lists only the sources behind a practice.
- **Projects:** the practices at work in context; a project page may link to a practice by its number.

### Keeping it true

- **The date of the last update** changes with every change to the page, and a dated note says what changed.
- **A dropped practice keeps its number,** marked as dropped with the reason, rather than disappearing.

## Consequences

- **The words are the owner's:** the principles, the practices kept or merged, the books that shaped them. The page is built with placeholders and filled when they are written.
- **Each practice needs a public link that lasts:** files are linked on `main`, issues and pull requests by number.
- **Tests** check, in both languages and every engine: the order of the page; every practice has a proof link; every link leads to a page or address that exists; the date and history link; the facts in the margin style; contrast of at least 4.5 in both themes; nothing overflows from 320 px, at text 200 % and zoom 400 %; every link 44 px high; no script added.

## Sources

- Will Larson, [Setting engineering org values](https://lethain.com/setting-engineering-org-values/).
- UK Home Office, [Writing a principle](https://engineering.homeoffice.gov.uk/standards/writing-a-principle).
- Lee Robinson, [Beliefs](https://leerob.com/beliefs).
- Rauno Freiberg, [Web Interface Guidelines](https://interfaces.rauno.me/).
- Simon Willison, [My approach to running a link blog](https://simonwillison.net/2024/Dec/22/link-blog/) (2024).
- Steph Ango, [How I use Obsidian](https://stephango.com/vault) (2023).
- Oxide Computer Company, [RFD 1: Requests for Discussion](https://rfd.shared.oxide.computer/rfd/0001).
- Ryan Singer, [Shape Up](https://basecamp.com/shapeup) (Basecamp, 2019).
