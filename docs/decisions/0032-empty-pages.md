# 0032. Empty pages: one line and a link to where the work lives, and placeholders as drafts

- Status: Accepted, amended by [0034](0034-about-empty-page.md) (the About page shows the empty state) and [0037](0037-introduction-and-colophon-line.md) (the Colophon's line in French)
- Date: 2026-12-23
- Category: design
- Amends: [0025](0025-home-page.md) (the peek is hidden while nothing is published), [0027](0027-list-pages.md) (an empty list shows the empty state), [0030](0030-practices-by-domain.md) (Practices shows the empty state until a domain is published)
- Revisit when: the first article, project or domain is published, or the owner wants a page to say something else while it is empty

## Context

Writing and Projects ([0027](0027-list-pages.md)) list two placeholder items each, Practices ([0030](0030-practices-by-domain.md)) eight placeholder domains, and the home page ([0025](0025-home-page.md)) a peek of placeholder items. The Colophon page holds the placeholder line of [0021](0021-page-opening-and-contact.md).

The owner has published nothing on the site yet. Lorem ipsum on a public site says nothing true. His work already lives elsewhere: his repositories on GitHub, his articles on Hashnode, and the decision records of this repository.

The placeholders are also what the browser tests use to check the layouts of the article ([0023](0023-article-layout.md)), the project ([0026](0026-project-page.md)) and the practices ([0030](0030-practices-by-domain.md)).

A page with no content yet is an empty state, not an error: its address exists, and it answers with the site's header and footer.

## Options considered

| Topic | Options |
|---|---|
| **What an empty page shows** | E1. An icon, one line, and a link to where the work lives. E2. The line and the link, without the icon. E3. Hide the page from the navigation until it has content. E4. Keep the placeholders public |
| **What becomes of the placeholders** | D1. Delete them. D2. Mark them as drafts: left out of the published site, kept for the tests. D3. Move them into the test folders |

## Constraints (pass or fail)

- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %.
- **No script added.**
- **Both languages,** saying the same thing.
- **The words are the owner's.**
- **Every address stays:** the navigation of [0017](0017-navigation.md) and the addresses of [0020](0020-default-language-and-addresses.md) do not change.

## Criteria and weights

| Criterion | Weight |
|---|---|
| Honest: nothing on the site that is not true | 30 |
| Points to real work | 25 |
| Reads on every screen, the phone included | 20 |
| Sober, and the same on every page | 15 |
| Cost to build and to keep | 10 |

The weights were set before any option was scored.

## How the options were compared

- **Test page.** A copy of the built site with the four pages empty and the home page without its peek, at 375 and 1440 px, in both languages: E1 and E2 side by side.
- **E3 fails the constraint on addresses** in spirit: the navigation would change shape with each first publication, and a link shared to a hidden page would still have to answer.
- **E4 shows text that is not true** and points to nothing.

| Option | Honest 30 | Real work 25 | Screens 20 | Sober 15 | Cost 10 | Score |
|---|---|---|---|---|---|---|
| **E1** | 5 | 5 | 5 | 5 | 4 | **98** |
| E3 | 5 | 1 | 5 | 3 | 3 | 70 |
| E4 | 1 | 1 | 5 | 2 | 5 | 47 |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5. E1 was chosen over E2 by the owner on the test page: the icon gives each page its own mark in one shared form.

D2 keeps the layout tests and gives the owner drafts in git: an article can be written and reviewed before it is published. D1 loses the layout tests until the first real item; D3 splits the content in two places and keeps the published pipeline from being tested on real files.

## Decision

**E1 and D2.**

### The empty state

- **Under the page's title,** centred in the content area, on every screen: an icon, one line, then a link. Nothing else.
- **The icon:** Phosphor Light at 24 px ([0003](0003-icons.md)), in muted ink, hidden from assistive technology. One per page: a pencil for Writing, a hammer for Projects, a compass for Practices, a flask for the Colophon.
- **The line,** in the owner's words, the same on the three content pages:
  - English: "I'm still building this."
  - French: "Je construis encore cette page."
  - The Colophon has its own line: "Still A/B testing this museum." The French line is the owner's to write; until then it is a placeholder.
- **The link** leads to where the work lives, marked ↗, at least 44 px high:
  - Writing → his profile on Hashnode;
  - Projects → his profile on GitHub;
  - Practices → the decision records of this repository;
  - Colophon → the repository of this site.
- **The page keeps its title and its address,** and the language switch leads to the empty page of the other language.

### The home page

- **The peek is hidden** while no article and no project is published. It returns with the first one.

### Drafts

- **An article, a project or a domain can be marked as a draft.** The placeholders become drafts.
- **The published build leaves drafts out:** no page, no item in a list or in the peek, no entry in the feed.
- **A build with drafts** is used by the browser tests of the layouts, and by the owner to read a draft before publishing it.
- **A page shows the empty state** when none of its items is published.

## Consequences

- **The pages are true from the first deployment,** and each fills itself as soon as one item is published.
- **The feed is valid and empty** until the first article.
- **CI builds twice:** the published build, checked for the size budget and for the empty states; the build with drafts, checked by the layout tests.
- **Tests** check, in both languages: each empty page shows its icon, its line and its link; the link leads to the right public page and is 44 px high; the home page has no peek; drafts have no page and no entry in the published build; nothing overflows from 320 px, at text 200 % and zoom 400 %; no script added.
- **The About page** is not covered: it keeps its placeholder until its own decision.

## Sources

- Nielsen Norman Group, [Designing Empty States in Complex Applications](https://www.nngroup.com/articles/empty-state-interface-design/).
- W3C, [Understanding Success Criterion 2.5.8: Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
