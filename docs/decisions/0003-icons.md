# 0003. Icons: Phosphor, weight chosen by size

- Status: Accepted (provisional)
- Date: 2026-12-19
- Category: design
- Revisit when: the corner style is decided, or the weight rule fails on real pages

## Context

Icons sit next to text: in links, navigation, buttons and labels. They must look like they belong to the type, not compete with it.

## Options considered

- **Lucide** (ISC licence): stroke 2 by default, adjustable to any value.
- **Phosphor** (MIT licence): six coordinated weights, among them Light and Regular.
- Iconoir, Hugeicons, Heroicons and Tabler, compared on paper only.

Lucide at stroke 1.5 and 2, and Phosphor Light and Regular, were rendered on the test page next to the real text, buttons and links.

## Criteria, in order of importance

1. The stroke matches the stem of the adjacent text.
2. Legibility at small sizes, including WCAG 1.4.11 non-text contrast (3:1) for icons that carry meaning.
3. One coherent family, with a permissive licence.

## What the design systems do

- **Apple, SF Symbols:** each symbol weight corresponds to a weight of the system font. Emphasis is changed with the symbol's scale, not its weight.
- **Google, Material Symbols:** the icon's grade is matched to the text, and an optical-size axis adjusts the stroke to the rendered size.
- **IBM Carbon:** icons are 16 px with a 1 px stroke and 32 px with a 2 px stroke. Its 16 and 20 px icons are tuned to balance 14 and 16 pt text.
- **GitHub Octicons:** a constant 1.5 px stroke, at 16 and 24 px.

The common rule is to give the icon the same visible weight as the text, not more.

## Decision

Phosphor, with a constant visible stroke of about 1 px, equal to the text:

| Icon size | Weight | Rendered stroke |
|---|---|---|
| 16 px (inline, navigation, buttons) | Regular | about 1.0 px |
| 20 px and above | Light | 0.94 px at 20 px, 1.1 px at 24 px |

Phosphor draws Light with a 12-unit stroke and Regular with a 16-unit stroke, on a 256-unit grid.

## Consequences

- **One rule, two weights.** Developers choose the weight from the size, never by taste.
- **Assumption to check:** the rule rests on the Satoshi stem, measured at about 0.07 em (≈1.2 px at 17 px). That figure was probably taken at weight 400, while the site uses 350. Measure again before freezing the rule.
- **Corners:** Phosphor uses rounded joins. They suit rounded or squircle corners, and look slightly off next to strictly sharp corners. This follows the corner decision, which is still open.
- **Logos:** technology logos (Java, React, PostgreSQL) are out of scope. A brand set such as Simple Icons may be added later.

## Sources

- [Apple HIG, SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)
- [Material Design, Introducing Material Symbols](https://m3.material.io/blog/introducing-symbols)
- [IBM Design Language, UI icons](https://www.ibm.com/design/language/iconography/ui-icons/usage/)
- [Primer, Octicons design guidelines](https://primer.style/octicons/design-guidelines/)
- [W3C, Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast)
- [Phosphor Icons](https://phosphoricons.com/)
