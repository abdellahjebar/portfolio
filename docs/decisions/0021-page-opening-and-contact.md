# 0021. Page opening and contact page: a title and a narrow column, an address and two links

- Status: Accepted, amended by [0025](0025-home-page.md) (the home page's title spans the grid), [0035](0035-site-mark-and-icons.md) (X joins GitHub and LinkedIn) and [0038](0038-cv-on-the-contact-page.md) (a link to the CV)
- Date: 2026-12-22
- Category: design
- Revisit when: the site needs a contact form (a server or a form service, see [0012](0012-framework-and-rendering.md)), the address moves to the site's own domain, spam reaches the published address, or a page needs a wider opening than the narrow column

## Context

The pages of [0020](0020-default-language-and-addresses.md) exist, but they have no layout yet: a title at the size of the text against the left edge, then a line of placeholder text. The Contact page is linked from the footer of [0017](0017-navigation.md) and has no content.

Two things are set here. First, how every page opens: its title and the column its text sits in, on the grid of [0010](0010-grid-layout.md). Second, what the Contact page shows and how its address is protected.

The site is the portrait of a person, not a product page. A first proposal for Contact (the address set large with a copy button, then a table of place, languages, response time and status) was turned down as too charged: the page must stay as calm as the rest of the site.

## Options considered

| Topic | Options |
|---|---|
| **Page opening** | O1. Leave each page to set its own. O2. One opening for every page: a title at the "title" size and a narrow column on the grid, as the validated test page (version D of the private test page) |
| **Contact channel** | M1. A form. M2. A visible, clickable email address. M3. Social links only, no address |
| **Contact layout** | A. One line in Geist Mono: the address, GitHub, LinkedIn. B. The address alone at the size of the text, then GitHub and LinkedIn below. C. B under 40 rem, A from 40 rem |
| **Alignment on phones** | L1. Left, on the grid's edge. L2. Centred |
| **Spam protection** | P1. None. P2. "at" and "dot" written out, an image, reversed text. P3. HTML entities with a hidden fragment (the `hidden` attribute). P4. A script that builds the address |

## Constraints (pass or fail)

- **A direct way to write**, visible as text: never a form alone, never an address behind a click (Nielsen Norman Group).
- **The address can be read, copied and followed** by every reader, screen readers included.
- **No third party receives the messages**, and no consent banner is needed.
- **No JavaScript** for a behaviour CSS or the build can do.
- **Targets of 44 px** for every link ([0011](0011-responsive-and-input.md)).
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %, with styles turned off and in reading view.

| Constraint | M1 | M2 | M3 | P2 | P3 | P4 |
|---|---|---|---|---|---|---|
| A direct way to write, visible | Fail alone | Pass | Fail | Pass | Pass | Pass |
| Readable, copyable, followable | Pass | Pass | Pass | Fail: the reader must rewrite or retype the address | Pass | Pass |
| No third party | Fail: a form service or a server | Pass | Pass | Pass | Pass | Pass |
| No JavaScript | Fail: the service's script or a server | Pass | Pass | Pass | Pass | Fail |

## Criteria, in order of importance

1. **Calm and consistent with the identity:** few elements, well placed, on the grid ([0010](0010-grid-layout.md)), no decoration.
2. **Easy to reach the person:** the address in one look, one tap on a phone.
3. **Accessible:** readable, operable by keyboard and screen reader.
4. **Costs nothing** on the pages sent to the browser.

## How the options were compared

- **Research.** Nielsen Norman Group on contact pages; the usability problems of `mailto:` links (no mail client set, `mailto:` copied with the address); Spencer Mortensen's honeypot study of address obfuscation (updated November 2026, about 1,000 spammers); the GOV.UK email address pattern, for a form if one ever comes; and the contact of seven personal sites, among them those chosen in the private gallery.
- **Test page.** A copy of the built site, with each layout set in the real Contact page (header, grid, fonts, curtain footer), in French and English, at 390, 1024 and 1440 px and at the window's size. Its texts are not decisions.
- **Checks of the chosen layout** with the real address and its protection, in Chromium and Firefox: eight widths from 320 to 1920 px, both languages, text at 100 and 200 %, the page without styles, a copy of the address, the screen reader tree, and Firefox's reading view (Mozilla Readability).

What the research and the test showed:

- **Users want a direct address, not only a form.** Forms leave them unsure of an answer; a form is advised only in addition (Nielsen Norman Group, 12 guidelines, 2019).
- **The personal sites chosen in the gallery keep contact to one or two lines** (Frank Chimero, Paco Coursey, Emil Kowalski), but most hide the address behind a link or a button. Here the address stays visible: the aim is to be easy to reach.
- **Obfuscation works without harming readers.** In Mortensen's study, an address with no protection is harvested by every spammer; HTML entities block 96 to 99 %, a hidden fragment (`display: none`) 100 %, and it stays readable, copyable and accessible. "At" and "dot" written out, images and reversed text block as much but break the address for readers. The author advises combining two techniques; his samples are small, as he says, and older studies agree that simple protection is enough.
- **On a phone, one line does not always fit.** With a real address, the line of A wraps at a random place at 390 px. B stacks cleanly at every length and gives the address, the most likely tap, a line of its own.
- **One address in the page, not two.** A first build wrote the address twice, one copy per layout, and hid one; screen readers then read the visible one with a space inside it, where the hidden fragment sits. With a single link placed by CSS and a label holding the address, every check passed: the address shows once, copies whole, and is read whole, without the fragment.
- **At text 200 %, the line no longer fits between 640 and 700 px.** It then wraps item by item and the address takes a line of its own, as on a phone.
- **Centred on a phone, the page has two axes:** the header on the left, the content in the middle. Left-aligned, one vertical edge holds the whole page, as in the Swiss references of the gallery.

## Decision

**O2, M2, C, L1, P3.**

### Page opening

- **Every page opens with its title at the "title" size** of the validated test page: from 2.5 rem on a phone to 4.5 rem on a computer (`clamp(2.5rem, 1.5rem + 3.5vw, 4.5rem)`), line height 1, letter spacing −0.03em, Satoshi at the title weight.
- **The text sits in a narrow column on the grid:** columns 3 to 8 on 12, 1 to 6 on 8, the full width on 4.
- **One section in `src/sections`** draws this opening for every page ([0016](0016-code-structure.md)). Each page adds its own content below it later.

### Contact page

- **The title, one sentence, the address, then GitHub and LinkedIn.** Nothing else: no form, no languages, no response time, no status. The sentence is placeholder text until it is written.
- **Under 40 rem:** the address alone at the size of the text, then GitHub and LinkedIn in Geist Mono below. **From 40 rem:** one line in Geist Mono, the address first.
- **One address in the page:** a single link, placed by CSS in both layouts. The line wraps item by item, never inside a name, and the address breaks only as a last resort (`overflow-wrap: anywhere`).
- **Left-aligned at every width**, on the edge of the header and the title.
- **The address is a `mailto:` link whose text is the address itself,** with a label (`aria-label`) holding the address, so screen readers read it whole. GitHub and LinkedIn open their pages, marked with an arrow hidden from screen readers.
- **Every link is 44 px high.**

### Address protection

- **Built at build time, never written in clear in the HTML:** every character of the address as an HTML entity, in the text, the link and its label, with a fragment inside the text hidden by the `hidden` attribute, so it shows nowhere, with or without styles, and screen readers skip it.
- **No script.** The address in the source of the content files is read only by the build.

## Consequences

- **The pages change shape, not content:** every placeholder page takes the new title and column.
- **The address is public.** The protection blocks harvesting robots, not a person who reads the page. The address can later move to the site's own domain without changing the page.
- **A form stays possible** in addition, never instead: it would need a form service or a server, which [0012](0012-framework-and-rendering.md) names as a reason to revisit, and a processing agreement under the GDPR.
- **Tests** check, in both languages and every engine: the address shows once at each width (alone under 40 rem, in the line from 40 rem); its link leads to the address; the address is not in clear in the HTML; screen readers get the address without the hidden fragment; every link is 44 px high; nothing overflows from 320 px and at text 200 %; the title and the column sit on the grid on every page.
- **Safari's reading view is not checked yet:** WebKit does not run on the development machine, so the WebKit tests of [0019](0019-browser-tests.md) cover Safari in CI.

## Sources

- Nielsen Norman Group, [Contact Us page guidelines](https://www.nngroup.com/articles/contact-us-pages/) (Anna Kaley, 2019).
- Spencer Mortensen, [Email address obfuscation: what works in 2026?](https://spencermortensen.com/articles/email-obfuscation) (updated November 2026).
- C. Shue and others, [Spamology: a study of spam origins](https://web.cs.wpi.edu/~cshue/research/ceas09.pdf) (CEAS 2009).
- GOV.UK Design System, [Email addresses](https://design-system.service.gov.uk/patterns/email-addresses).
- W3C, [Understanding WCAG 2.2, 3.3.2 Labels or instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions).
