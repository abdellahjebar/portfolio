# 0037. "Software engineer" without "backend", and the Colophon's line in French

- Status: Accepted
- Date: 2026-12-24
- Category: design
- Amends: [0031](0031-home-texts-now-and-footer.md) (the first sentence of the introduction) and [0032](0032-empty-pages.md) (the Colophon's line in French)
- Revisit when: the owner's work settles in one field, or the Colophon is written

## Context

The introduction of [0031](0031-home-texts-now-and-footer.md) opens with "I'm a backend software engineer". The owner trained as a full stack developer and also studied artificial intelligence. "Backend" is true but names one part of what he does, and may close doors on the rest.

The Colophon's empty state ([0032](0032-empty-pages.md)) says "Still A/B testing this museum." in English. Its French line was left as a placeholder, visible on the site.

## Options considered

| Topic | Options |
|---|---|
| **The role** | R1. "backend software engineer", as decided. R2. "full stack software engineer". R3. "software engineer" |
| **The French line** | L1. "Toujours en test A/B, ce musée." L2. "Ce musée est encore en test A/B." L3. "Je teste encore ce musée en A/B." |

## Constraints (pass or fail)

- **True:** nothing the owner cannot show.
- **Both languages** say the same thing.
- **The words stay the owner's:** the smallest change that does the job.

## How the options were compared

- **R1** leaves out the interface work and the artificial intelligence. **R2** is wider but is a label too, and still leaves out the second. **R3** closes nothing, and the rest of the sentence already says what he likes: architecture, system design, interfaces.
- **L1** is spoken, with its subject thrown to the end. **L3** moves the attention from the museum to the author. **L2** is the English sentence, in plain French.

No scoring: one word and one line, both cheap to change.

## Decision

**R3 and L2.**

- **English:** "hi. I'm a software engineer who likes architecture and system design, with a soft spot for design and user interfaces."
- **French:** "bonjour. Je suis ingénieur logiciel. J'aime l'architecture et la conception de systèmes, et j'ai un faible pour le design et les interfaces."
- **The Colophon in French:** "Ce musée est encore en test A/B."
- **Artificial intelligence and full stack work** have their place on the About page and in the projects, with what shows them.

## Consequences

- **No placeholder text is left** in the empty states.
- **The dictionaries change,** nothing else: no component, no style, no script.
