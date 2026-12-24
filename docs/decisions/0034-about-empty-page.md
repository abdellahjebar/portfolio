# 0034. The About page shows the empty state, with a link to LinkedIn

- Status: Accepted
- Date: 2026-12-24
- Category: design
- Amends: [0032](0032-empty-pages.md) (the About page is now covered)
- Revisit when: the owner writes the About page

## Context

[0032](0032-empty-pages.md) gave Writing, Projects, Practices and the Colophon an empty state: under the page's title, an icon, one line and a link to where the work lives. It left the About page out: "it keeps its placeholder until its own decision".

The About page is in the navigation of [0017](0017-navigation.md), so visitors open it. It is now the only page of the site that shows lorem ipsum. The owner is still working out what to write there.

## Options considered

| Topic | Options |
|---|---|
| **What the About page shows** | A1. The empty state with a silhouette and a link to LinkedIn. A2. The empty state with a fingerprint and a link to LinkedIn. A3. The empty state with a silhouette and a link to the Contact page. A4. The empty state with a fingerprint and a link to the Contact page. A5. Keep the placeholder |

## Constraints (pass or fail)

The constraints of [0032](0032-empty-pages.md): every device of [0011](0011-responsive-and-input.md), no script added, both languages saying the same thing, the owner's words, every address stays.

## Criteria and weights

The criteria and weights of [0032](0032-empty-pages.md), so that every empty page is judged the same way:

| Criterion | Weight |
|---|---|
| Honest: nothing on the site that is not true | 30 |
| Points to real work | 25 |
| Reads on every screen, the phone included | 20 |
| Sober, and the same on every page | 15 |
| Cost to build and to keep | 10 |

For About, "real work" is read as the owner's path: what a visitor opens About to find.

## How the options were compared

- **Test page.** A copy of the built site with the four variants of the empty state on the About page, at 390 px, in both languages.
- **The fingerprint** reads at 24 px as a sign for security or signing in rather than "about me".
- **The Contact page** is already in the navigation and the footer: a link to it repeats what every page offers and shows nothing of the owner's path. Being on the site, it takes → rather than ↗.
- **The placeholder** shows text that is not true.

| Option | Honest 30 | Real work 25 | Screens 20 | Sober 15 | Cost 10 | Score |
|---|---|---|---|---|---|---|
| **A1** | 5 | 5 | 5 | 5 | 5 | **100** |
| A2 | 5 | 5 | 5 | 4 | 5 | 97 |
| A3 | 5 | 3 | 5 | 5 | 5 | 90 |
| A4 | 5 | 3 | 5 | 4 | 5 | 87 |
| A5 | 1 | 1 | 5 | 2 | 5 | 47 |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5. The owner chose A1 on the test page.

## Decision

**A1.** The About page shows the empty state of [0032](0032-empty-pages.md):

- **The icon:** Phosphor Light "user" at 24 px, in muted ink, hidden from assistive technology.
- **The line,** the same as on the content pages:
  - English: "I'm still building this."
  - French: "Je construis encore cette page."
- **The link** to the owner's LinkedIn profile, marked ↗, at least 44 px high:
  - English: "You can find me on LinkedIn"
  - French: "Tu peux me trouver sur LinkedIn"
- **The page keeps its title and its address.** The empty state is shown until the page has content of its own.

## Consequences

- **No page of the site shows lorem ipsum** apart from the French Colophon line, which waits for the owner's words.
- **The link reuses the LinkedIn address** of the contact details, so it changes in one place.
- **Tests** of [0032](0032-empty-pages.md) cover About too: its icon, its line, its link to LinkedIn at 44 px high, both languages, nothing sideways from 320 px, text 200 % and zoom 400 %.

## Sources

- The sources of [0032](0032-empty-pages.md).
