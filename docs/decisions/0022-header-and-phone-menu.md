# 0022. Header at 56 px and a Menu on phones

- Status: Accepted, amended by [0036](0036-mark-in-the-header.md) (the header starts with the mark "aj")
- Date: 2026-12-22
- Category: design
- Amends: [0011](0011-responsive-and-input.md) (a menu button under 40 rem) and [0017](0017-navigation.md) (the header's height and its phone layout)
- Revisit when: the menu gains a fifth entry, tests on real phones show readers miss the pages behind the button, or the site's motion is revisited (the menu opens without animation for now)

## Context

Decision [0017](0017-navigation.md) set one header on every page: the name, the menu **Projets, Écrits, Pratiques, À propos**, and **FR / EN**. On a computer it is one row of 44 px above a 1 px rule, 45 px in all. Under 40 rem it takes two rows: the name and the language, then the menu, 89 px in all.

Seen on a phone, the two rows do not sit right. The first row runs from edge to edge, the second stops halfway; three lines (two underlines and the rule) sit within 100 px; the underlined menu entry repeats the page's title just below it ([0021](0021-page-opening-and-contact.md)). Neither 45 nor 89 is a multiple of the 28 px line of [0009](0009-spacing.md), so everything under the header starts off the rhythm.

[0011](0011-responsive-and-input.md) ruled out a menu button, because hidden navigation is found less often, and kept it as "the last resort, labelled Menu in words".

## Options considered

Phone header:

| Option | Principle |
|---|---|
| **Current.** Two rows | The name and the language, then the four words |
| **A.** Two rows, the words spread | The four words between the edges of the first row, at equal gaps; a softer rule; no repeated marker |
| **B.** One row and the word Menu | The name, MENU and FR / EN on one row; MENU opens a panel with the four pages |
| **C.** Icons | The four entries as icons |

Header height on a computer: **H1.** 44 + 1 = 45 px. **H2.** 56 px, two lines of 28.

Motion of the menu: **M0.** None. **M1.** The menu rule of [0014](0014-motion.md): a fade and a 4 px rise in 120 ms. **M2.** A curtain: the panel slides down from the header in 270 ms. **M3.** The grid draws itself: in each row the rule is drawn and the word rises one line, 40 ms apart, done in 300 ms.

## Constraints (pass or fail)

- **Words, not icons:** an icon without a label loses its meaning, and no icon is understood for "Écrits" or "Pratiques" (Nielsen Norman Group).
- **Targets of 44 px**, nothing overflowing from 320 px, at text 200 % and at zoom 400 % ([0011](0011-responsive-and-input.md)).
- **No JavaScript to reach a page:** the menu opens without a script.
- **Motion within [0014](0014-motion.md):** only `transform` and `opacity`, under 300 ms, nothing when opened from the keyboard.

| Constraint | Current | A | B | C |
|---|---|---|---|---|
| Words, not icons | Pass | Pass | Pass | Fail |
| 44 px targets, no overflow | Pass | Pass | Pass | Pass |
| Reached without a script | Pass | Pass | Pass, with `<details>` | Pass |

## Criteria, in order of importance

1. **On the grid and the rhythm:** every part on a column line, every height a multiple of 28 px.
2. **Calm:** few elements, one or two sizes, nothing repeated.
3. **Pages found easily:** the cost of hiding them is known and kept small.
4. **The same header on every screen.**

## How the options were compared

- **Survey of the private gallery on phones.** 58 sites at 390 px with a phone agent; folded menus were opened and captured at 60, 180, 400 and 900 ms.
- **Design references.** Karl Gerstner, *Designing Programmes* (1964); Josef Müller-Brockmann, *Grid Systems* (1981); Emil Ruder (1959); Massimo Vignelli, *The Vignelli Canon* (2010). For motion: Emil Kowalski, Saul Bass, John Whitney.
- **Test page.** A copy of the built site with the current header, A and B, at 320, 360 and 390 px, in both themes, B closed and open; the computer header at 45 and 56 px at the window's width; M0 to M3 side by side, opened together and at a quarter of their speed.

What the survey, the references and the test showed:

- **People keep their words visible; studios fold them.** None of the personal sites of the gallery has a menu button (Frank Chimero, Guillermo Rauch, Andy Matuschak, Inter, Experimental Jetset and others); when the words do not fit one row they take two. Architects, studios, magazines and museums fold theirs, often behind the word **Menu** (Herzog & de Meuron, Michal Kielar, Standards Manual, Cereal, Aeon, Letterform Archive), with 6 to 15 entries. No site replaces its words with icons. Open menus are typographic, large words set flush left; all the measured menus are open within 180 ms, several without any animation.
- **The unit is the line.** Gerstner takes "the size of the basic typeface including the lead" as the unit of everything; Müller-Brockmann sets fields and gaps in lines of text. Here the line is 28 px. One row of 56 px holds a 44 px target; two rows cannot land on the rhythm without going under 44 px (84) or taking 112 px.
- **The four words cannot each own a phone column.** The phone grid has four columns of about 66 px at 390 px and 49 px at 320 px; "PRATIQUES" is about 67 px wide. The equal gaps of A fall on no line of the grid.
- **One or two sizes, nothing repeated** (Vignelli): the page's title already says where the reader is.
- **Flush left** (Ruder: "how is one to read several centred lines?"): a centred menu was set aside.
- **Hiding the navigation costs discoverability** (Nielsen Norman Group). Here the cost is kept small: four pages, the word Menu rather than an icon, the footer of [0017](0017-navigation.md) repeating the site map, and the home page composed from the other pages.
- **Frequency decides motion** (Kowalski): a portfolio's menu is opened a few times a visit, so a short motion would be allowed; keyboard opening is never animated. On the test page, the motions were compared and none was chosen yet.
- **Large text.** At 320 px and text 200 %, the current header's FR / EN already runs 17 to 23 px past the edge in Chromium and Firefox.

## Decision

**B, H2, M0.**

### Header

- **56 px on every screen** (two lines of 28): the 44 px targets centred in it, the rule at its foot.
- **From 40 rem**, unchanged otherwise: the name, the menu in the middle of the space, FR / EN ([0017](0017-navigation.md)).
- **Under 40 rem, one row on the four columns:** the name from column 1, **MENU** from column 3, FR / EN ending on column 4. MENU is the word, in Geist Mono capitals like the rest of the row, never an icon.
- **At large text sizes** the row wraps rather than run off the screen: FR / EN goes to a second line.

### Menu on phones

- **A `<details>` element:** MENU is its summary, so the menu opens and closes without a script. The word stays MENU, underlined while open; screen readers hear it as expanded.
- **The panel** covers the page under the header, on the paper: the four pages at the title size of [0021](0021-page-opening-and-contact.md), flush left on column 1, one per row of 56 px, separated by a soft rule; the page being read in Klein, marked `aria-current="page"`. Colophon, Contact and GitHub in Geist Mono at its foot.
- **While open, only the menu is there:** the page behind does not scroll and does not bounce, and it is out of reach (`inert`) for the keyboard and screen readers. Escape closes the menu and gives the focus back to MENU; choosing a page closes it.
- **No animation** for now: the panel is there at once and gone at once.
- **On short screens** (under 30 rem of height) the header is released as in 0017. While the menu is open it comes back to the top of the screen, so MENU stays in reach, and the panel starts under it.

## Consequences

- **0011 and 0017 change in part:** a note at their top points here. The rule "no menu button" now holds from 40 rem; under it the button is the word MENU.
- **On phones the pages are one tap further.** The footer and the home page keep them in reach.
- **A small client component** in `src/components` ([0016](0016-code-structure.md)) adds what HTML does not: the scroll lock, `inert`, Escape and closing on navigation. Without it the menu still opens and closes.
- **The header is 11 px taller on computers.**
- **Tests** check: 56 px at every width; under 40 rem one row with the name, MENU and FR / EN on their columns; the menu opening without JavaScript; four rows of 56 px, the current page marked; the page behind neither scrolling nor reachable; Escape and navigation closing it; nothing overflowing at 320 px, at text 200 % and zoom 400 %; every target 44 px.

## Sources

- Nielsen Norman Group, [Hamburger menus and hidden navigation hurt UX metrics](https://www.nngroup.com/articles/hamburger-menus/) (2016), [Icon usability](https://www.nngroup.com/articles/icon-usability/).
- Karl Gerstner, *Designing Programmes* (1964), excerpt in *Graphic Design Theory* (Armstrong, 2009).
- Josef Müller-Brockmann, *Grid Systems in Graphic Design* (1981), [excerpt](https://neugraphic.com/muller-brockmann/muller-brockmann-text2.html).
- Emil Ruder, [texts on typography](https://neugraphic.com/ruder/ruder-text1.html) (1959).
- Massimo Vignelli, [*The Vignelli Canon*](https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf) (2010).
- Emil Kowalski, [You don't need animations](https://emilkowal.ski/ui/you-dont-need-animations).
- W3C, [Understanding WCAG 2.2, 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).
