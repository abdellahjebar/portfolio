# 0036. The mark "aj" replaces the name in the header

- Status: Accepted
- Date: 2026-12-24
- Category: design
- Amends: [0022](0022-header-and-phone-menu.md) (the header starts with the mark, not the name) and [0035](0035-site-mark-and-icons.md) (the mark appears in the header)
- Revisit when: the mark changes, or tests with readers show the name is missed at the top of the page

## Context

[0035](0035-site-mark-and-icons.md) made "aj", in Geist Mono Medium, paper on a Klein square, the site's mark for the tab, the home screens and the social image, and kept the name in text in the header of [0022](0022-header-and-phone-menu.md): "ABDELLAH JEBAR" in Geist Mono capitals at 12 px, linking to the home page.

Once the mark existed on the tab and on X, the owner wanted it at the top of every page too, in place of the name. The name stays as the home page's title ([0025](0025-home-page.md)) and in the footer ([0017](0017-navigation.md)).

## Options considered

| Topic | Options |
|---|---|
| **What starts the header** | N. The name in text, as decided. A. The letters "aj" at 20 px in ink. B. At 24 px in ink. C. At 28 px in ink. D. At 24 px in the accent |

In every option the letters stand alone, without the Klein square: the square is for places where the mark sits on someone else's background (a tab, a home screen, a profile picture).

## Constraints (pass or fail)

- **Both themes,** without a separate drawing: the letters take a colour token of the theme.
- **Contrast** of at least 3:1 for the mark against the paper (WCAG 2.2, 1.4.11), and the header's 56 px of [0022](0022-header-and-phone-menu.md) unchanged.
- **The link keeps an accessible name:** "Abdellah Jebar", as the W3C's logo examples name a logo by its destination or owner.
- **No script added.**

## How the options were compared

- **Test page:** a copy of the built site with the four sizes and colours in the header, in light and dark themes, at 1440 and 390 px, in both languages.
- **N** is what [0035](0035-site-mark-and-icons.md) chose; the owner reopened it once the mark was in use.
- **A** weighs the same as the menu and gets lost; **C** starts to dominate the 56 px row; **B** and **D** stand apart from the menu without crowding it.
- **D** is the only colour in the header. The accent of [0002](0002-colour.md) is reserved for markers, links and active states; the mark is the link to the home page, so it stays within that role.

The owner chose D on the test page.

## Decision

**D.**

- **The header starts with "aj"**: the mark's letters alone, without the square, 24 px high from the top of the j's dot to the foot of its hook, in the accent: Klein `#002fa7` on the light paper (9.46:1), `#96b7f8` on the dark paper (9.15:1).
- **Drawn inline as outlines** from the same path as the mark of [0035](0035-site-mark-and-icons.md), filled with the current colour; hidden from assistive technology.
- **The link** goes to the home page, as the name did, with the accessible name "Abdellah Jebar", and keeps its 44 px target. On the home page it is marked as the current page, as before.
- **Everything else in the header stays:** its height, the menu, MENU on phones, FR / EN.

## Consequences

- **The name leaves the header,** and stays as the home page's title and in the footer.
- **The mark is the same everywhere:** in the header without its square, on the tab and the home screens with it.
- **Tests** check, in both languages and both themes: the header starts with the mark, 24 px high, in the accent, with the accessible name "Abdellah Jebar"; it links home with a 44 px target; the header stays 56 px at every width; nothing overflows at 320 px, text 200 % and zoom 400 %.

## Sources

- W3C, [Images of text: logotypes](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html) (Understanding SC 1.4.5).
- W3C, [Understanding Success Criterion 1.4.11: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- W3C WAI, [Images tutorial: functional images](https://www.w3.org/WAI/tutorials/images/functional/).
