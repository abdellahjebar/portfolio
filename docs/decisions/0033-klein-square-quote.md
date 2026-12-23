# 0033. The Klein square holds a quote

- Status: Accepted
- Date: 2026-12-24
- Category: design
- Amends: [0025](0025-home-page.md) (the content of the Klein square is chosen)
- Revisit when: the owner wants another quote, or the home page's introduction changes

## Context

[0025](0025-home-page.md) placed a square of flat Klein beside the introduction on computers, as composition, and left its content open. A status panel was turned down, and [0031](0031-home-texts-now-and-footer.md) gave what the owner is doing now its own block in the column.

The references studied for the home page keep their one colour block mostly free of text: a yellow disc at Rauno Freiberg's, a picture at Frank Chimero's, coloured squares at Brent Jackson's. The owner wants the square to say something of his.

## Options considered

| Option | Content |
|---|---|
| K1 | The flat square, nothing in it |
| K2 | A typographic sign, such as initials |
| K3 | A quote, with its author |
| K4 | What the owner is listening to, updated by hand, with the month |

## Constraints (pass or fail)

- **No script added.**
- **Computers only:** the square is not drawn under 40 rem ([0025](0025-home-page.md)).
- **Both languages.**
- **The owner chooses the words.**
- **A quote has a verified primary source:** the exact text, read in the work it comes from. No quote known only from quote sites.

## Criteria and weights

| Criterion | Weight |
|---|---|
| Like the owner: his voice and interests | 30 |
| Sober: nothing that announces or sells, nothing that repeats Now | 25 |
| Faithful to the composition: one colour block, the grid | 20 |
| Little to maintain | 15 |
| Cost to build | 10 |

The weights were set before any option was scored.

## How the options were compared

- **Test page.** A copy of the built site with each option in the real square, at 768, 1024, 1280, 1440 and 1920 px.
- **K4 repeats Now:** a second "what I am doing", and it ages every month.
- **K1 and K2 are faithful** to the references, but say little of the owner.

| Option | Like the owner 30 | Sober 25 | Composition 20 | Maintain 15 | Cost 10 | Score |
|---|---|---|---|---|---|---|
| **K3** | 5 | 4 | 4 | 4 | 4 | **86** |
| K1 | 2 | 5 | 5 | 5 | 5 | 82 |
| K2 | 3 | 4 | 5 | 5 | 4 | 81 |
| K4 | 4 | 2 | 4 | 1 | 4 | 61 |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5.

### Choosing the quote

- **Research in four parts:** primary essays, conference talks with transcripts, books (the owner's library included), and a filter for clichés and misattributions. The candidates were scored on: verifiable primary source 30, fits the idea 25, human tone 25, 20 words or fewer 10, author recognised in the craft 10.
- **Excluded:** quotes that are misattributed or known only from quote sites (for example "benefits of everything and tradeoffs of nothing", "Make it work, make it right, make it fast", "Frameworks come and go"), and quotes worn out by posters (Kay, Knuth, Fowler, Torvalds).
- **The owner widened the theme** beyond the first idea, and chose from the epigraphs of his own library:

> It's developers' (mis)understanding, not domain experts' knowledge, that gets released in production.

Alberto Brandolini, quoted as the epigraph of chapter 2 of Vlad Khononov, *Learning Domain-Driven Design* (O'Reilly, 2021), p. 21. Thirteen words, verified in the book.

### Choosing the layout

Five layouts were set in the square: the quote at the top with its marks; the name as a label at the top and the quote in mono below; the quote in Satoshi; a "Quote" label with the quote and the name grouped below; a large opening mark above the quote. The owner chose the last one (Q4).

## Decision

**K3, with the quote above, in layout Q4.**

- **A large opening mark** in Zodiak, then **the quote in Zodiak**, at the top of the square; **the author's name** in Geist Mono at data 14, at the bottom. No closing mark.
- **The size follows the square:** the quote grows with the square's width, from 16 px to about 22 px.
- **When the inside of the square is narrower than 190 px** (on screens under about 1280 px wide), the quote and the name are hidden and the square stays flat, as in K1. Under 40 rem the square is not drawn at all.
- **The quote stays in English** on both language versions, marked `lang="en"` on the French pages: a quote is given as it was written.
- **Markup:** a `blockquote` for the quote, the name below it; the large mark is decorative and hidden from assistive technology.
- **Colours:** the existing tokens of the flat ([0015](0015-design-tokens-and-fonts.md)); nothing new.

## Consequences

- **The square says something** of the owner and of what he is learning, without announcing anything.
- **Changing the quote** means checking its source the same way, and a new version of this record.
- **Tests** check, in both languages: the square holds the quote and the name from the width where they fit, and is flat below; nothing overflows the square at any width, at text 200 % and zoom 400 %; the quote is marked in English on the French page; no script added.

## Sources

- Vlad Khononov, *Learning Domain-Driven Design* (O'Reilly, 2021), chapter 2, p. 21.
- MDN, [`<blockquote>`: The Block Quotation element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/blockquote).
