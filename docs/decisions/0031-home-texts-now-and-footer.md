# 0031. Home page texts, a Now block, a link to Contact, and a footer without its first line

- Status: Accepted, amended by [0037](0037-introduction-and-colophon-line.md) (the introduction says "software engineer")
- Date: 2026-12-23
- Category: design
- Amends: [0025](0025-home-page.md) (the introduction, a Now block, a link to Contact in place of the contact links), [0017](0017-navigation.md) (the footer loses its line naming the person, the fonts and the year)
- Revisit when: what the owner is learning or building changes, the Now block is more than a few months old, or the content of the Klein square is chosen

## Context

Decision [0025](0025-home-page.md) left the home page's introduction as placeholder text: one sentence in muted ink, then a paragraph of 50 words at most, beside a Klein square on computers. The owner has written his introduction, and wants to say what he is doing now, apart from who he is.

With a short introduction, a block placed under the Klein square leaves a tall empty space on computers. The home page also ends with the contact links of [0021](0021-page-opening-and-contact.md), which repeat the Contact page and the footer.

The footer of [0017](0017-navigation.md) opens with a line naming the person, the fonts and the year. The name is already in the header and set large at the foot of the same footer.

## Options considered

| Topic | Options |
|---|---|
| **Where Now sits** | N1. In the narrow column, under the introduction, beside the Klein square. N2. Under the Klein square, across the narrow column. N3. Inside the Klein square |
| **The contacts** | K1. Keep the contact links at the end of the page. K2. A link to the Contact page under the introduction, and no contact links on the home page |
| **The footer's first line** | F1. Keep it. F2. Keep the name and a role ("Abdellah Jebar, software engineer"). F3. Remove it |

## Constraints (pass or fail)

- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %.
- **No script added.**
- **Both languages,** saying the same thing.
- **The words are the owner's.**

## Criteria and weights

| Criterion | Weight |
|---|---|
| No empty space on a computer | 30 |
| Reads on every screen, the phone included | 30 |
| Sober: nothing repeated, nothing that sells | 20 |
| Consistent with the labels and links of the page | 10 |
| Cost to build and to keep | 10 |

The weights were set before any option was scored.

## How the options were compared

- **Test page.** A copy of the built site with the owner's texts, at 390 and 1440 px, in both languages: N1 and N2 side by side, then K2, then the footer without its line.
- **N3 fails on phones:** the Klein square is not drawn under 40 rem, so what the owner is doing would vanish there.
- **The Now page convention** (Derek Sivers, 2015): a short note on what one is doing now, dated, because a "now" ages.
- **F2 repeats the name** a few centimetres above the name set large, and the role is already said by the introduction.

| Option | Space 30 | Screens 30 | Sober 20 | Consistent 10 | Cost 10 | Score |
|---|---|---|---|---|---|---|
| **N1** | 5 | 5 | 4 | 5 | 4 | **94** |
| N2 | 2 | 5 | 4 | 5 | 5 | 78 |
| N3 | 5 | 1 | 3 | 3 | 3 | 60 |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5. K2 and F3 were chosen by the owner on the test page; K1 repeats the Contact page and the footer, F1 and F2 repeat the name.

## Decision

**N1, K2 and F3.**

### The introduction

- **One or two sentences in muted ink,** then the paragraph, as in [0025](0025-home-page.md). French needs two sentences where English has one.
- **The owner's words:**
  - English: "hi. I'm a backend software engineer who likes architecture and system design, with a soft spot for design and user interfaces." Then: "Other than tech, I enjoy writing articles, watching movies, and listening to a lot of music."
  - French: "bonjour. Je suis ingénieur logiciel backend. J'aime l'architecture et la conception de systèmes, et j'ai un faible pour le design et les interfaces." Then: "En dehors de la technique, j'écris des articles, je regarde des films et j'écoute beaucoup de musique."
- **"hi" and "bonjour" in lower case,** by choice.

### A link to Contact

- **"Contact →" under the paragraph,** in the style of "All projects →": data 14, Geist Mono, 44 px high. It leads to the Contact page.
- **The contact links leave the home page;** they stay on the Contact page and in the footer.

### Now

- **In the narrow column, under the link to Contact, beside the Klein square** on computers; on phones it follows the introduction.
- **A label "Now"** ("En ce moment" in French), a heading in the style of "Peek"; then **one paragraph**; then **the month of the last update**, in the label style without capitals.
- **The owner's words:** "Learning tactical and strategic design, and building Paraphe, a tool that tracks the approval of construction documents without a spreadsheet." In French: "Apprendre le design tactique et stratégique, et construire Paraphe, un outil qui suit la validation des documents de chantier sans tableur."
- **At most one link in the paragraph,** to a public page; here Paraphe leads to its repository on GitHub, marked ↗.
- **A link inside a sentence** keeps the height of its line: the 44 px target of [0011](0011-responsive-and-input.md) applies to links that stand alone, and WCAG 2.5.8 exempts links in a sentence.

### The footer

- **No first line.** On computers the two lists keep their place under the header's menu; on phones and tablets they start at the top of the flat. The rest of [0017](0017-navigation.md) holds: Pages, the site, and the name set large.

## Consequences

- **The texts move from placeholders to the dictionaries,** in both languages; the Now block takes its paragraph, its link and its month from them.
- **The Now block ages:** its month is shown, and changing what it says changes the month.
- **Tests** check, in both languages: the order of the introduction, the link to Contact and Now; the Contact link leads to the Contact page and is 44 px high; no contact links on the home page; the Now link leads to a public page; the month is shown; the footer has no first line; nothing overflows from 320 px, at text 200 % and zoom 400 %; no script added.

## Sources

- Derek Sivers, [The /now page movement](https://nownownow.com/about) (2015).
- W3C, [Understanding Success Criterion 2.5.8: Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
