# 0030. Practices by domain: a list page, then one page per domain

- Status: Accepted, amended by [0032](0032-empty-pages.md) (Practices shows the empty state until a domain is published)
- Date: 2026-12-23
- Category: design
- Amends: [0028](0028-practices-page.md) (the four sections and the proof rule)
- Revisit when: a domain holds a single practice for long, the list passes about twelve domains, or a practice belongs to two domains

## Context

Decision [0028](0028-practices-page.md) made Practices one long page: principles, a diagram, then the practices in four sections that follow the work (Decide, Build, Verify, Keep). Built and read on a phone, it is one long scroll, and the four sections only fit the practices this repository proves today.

The owner's practices reach past this site: working with AI, interface design, backend and data, architecture, decisions, Git and GitHub, tests, security, and more later. Some of them have no public proof yet (working with AI), and others are proven in another public repository (Paraphe), not in this one.

The words of the domains, of their order and of each practice are the owner's to write; until then the pages hold placeholders.

## Options considered

| Option | Description |
|---|---|
| **A** | A list page (introduction, principles, the list of domains), then one page per domain with its practices |
| **B** | One page with a list of domains at the top that leads to sections further down the same page |
| **C** | Pages per domain, and the list page also shows the title of every practice under its domain |

## Constraints (pass or fail)

- **The article layout of [0023](0023-article-layout.md)** for every domain page, and the list style of [0027](0027-list-pages.md) for the domains.
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %, targets of 44 px.
- **No script added.**
- **Both languages** with translated addresses ([0020](0020-default-language-and-addresses.md), [0024](0024-article-pipeline.md)).

## Criteria and weights

| Criterion | Weight |
|---|---|
| Find a practice quickly, without scrolling through all of them | 30 |
| Grow: add a domain or a practice without reworking the rest | 25 |
| Sober and consistent with the other pages (lists, articles) | 20 |
| Cost to build and to keep | 15 |
| Share the link of one domain | 10 |

The weights were set before any option was scored.

## How the options were compared

- **The 24 pages of [0028](0028-practices-page.md), read again for how they split:** an index that leads to one page per part (Linear's method, the GitLab and 37signals handbooks); one page with a side summary (Oxide RFD 1, Shape Up); one grouped page with no summary (Rauno Freiberg, Lee Robinson).
- **The 27 practices of the inventory, grouped by domain:** decisions 6, Git and GitHub 8, architecture and code 6, tests and accessibility 4, security and dependencies 3. Domains beyond this repository (working with AI, interface design, backend and data) were added as placeholders.
- **Test page.** A copy of the built site with the list page and eight domain pages, placeholder text, the real diagram on the Decisions page, at 390 and 1440 px.

| Option | Find 30 | Grow 25 | Site 20 | Cost 15 | Share 10 | Score |
|---|---|---|---|---|---|---|
| **A** | 5 | 5 | 5 | 3 | 5 | **94** |
| B | 3 | 2 | 4 | 5 | 3 | 65 |
| C | 5 | 4 | 3 | 2 | 5 | 78 |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5.

## Decision

**A.**

### The list page

1. **The page opening of [0021](0021-page-opening-and-contact.md),** with the date of the last update and the history link in the margin, as in [0028](0028-practices-page.md).
2. **A short introduction.**
3. **Principles,** numbered, unchanged from [0028](0028-practices-page.md); each has an anchor so a practice can link to it.
4. **Domains:** one row per domain, between thin rules: its number (01, 02… in the data font), its name as the link, the number of practices at the end of the row, one line of description in muted ink.
5. **Reading** and **Changes,** unchanged from [0028](0028-practices-page.md); Changes covers every domain.

### A domain page

- **The article layout of [0023](0023-article-layout.md):** the name of the domain as the title; in the margin, a link back to all practices, the date of the domain's last update and the history link. Under 80 rem they sit on the line under the title.
- **A short introduction,** then the practices numbered 1, 2, 3… in the template of [0028](0028-practices-page.md): Why, How, then the facts Proof, Source, Serves.
- **Serves links to the principle** on the list page.
- **A diagram belongs to the domain it explains.** The diagram of the way a decision becomes code moves to the Decisions page.
- **Addresses:** `/en/practices/<domain>/` and `/fr/pratiques/<domaine>/`, the slug translated.

### Order of the domains

- **By importance to the owner,** set by hand in the content file. Numbers follow that order.

### Proof (this amends [0028](0028-practices-page.md))

- **A proof is optional.** When it exists it is shown, and it may be a file, a record, an issue or a pull request in any of the owner's public repositories, or one of his articles.
- **A practice without a proof says so:** "No public proof yet", in muted ink, in place of the link. Nothing is hidden and nothing is implied.
- **Private notes are never cited,** as in [0028](0028-practices-page.md).

### Kept from [0028](0028-practices-page.md)

- The practice template, the sources in two lists, the boundaries with About, Colophon and Projects, the dated changes, and a dropped practice that keeps its number with its reason.

## Consequences

- **The content becomes one file per domain** in each language, checked at build: a name, a slug, a description, an introduction, the date of the last update, and the practices.
- **The proof check widens** from this repository to the owner's account on GitHub and to the site's own articles; a missing proof is allowed and labelled.
- **A project page links to a practice** by its domain and number, for example Decisions 2, with an anchor on the domain page.
- **Tests** check, in both languages and every engine: the order of the list page; every domain row leads to a page that exists, with the count of its practices; every domain page has its margin links, its practices in order, and either a proof link or the label; every Serves link reaches a principle; contrast, sizes, zoom and text 200 % as in [0028](0028-practices-page.md); no script added.

## Sources

- Linear, [The Linear Method](https://linear.app/method).
- GitLab, [Handbook](https://handbook.gitlab.com/).
- 37signals, [Employee Handbook](https://basecamp.com/handbook).
- Oxide Computer Company, [RFD 1: Requests for Discussion](https://rfd.shared.oxide.computer/rfd/0001).
- Rauno Freiberg, [Web Interface Guidelines](https://interfaces.rauno.me/).
