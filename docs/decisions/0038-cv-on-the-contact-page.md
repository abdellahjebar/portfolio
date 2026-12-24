# 0038. The CV on the Contact page, one PDF per language

- Status: Accepted
- Date: 2026-12-24
- Category: design
- Amends: [0021](0021-page-opening-and-contact.md) (a link to the CV joins the contact links)
- Revisit when: the About page is written (it may link to the CV too), the CV changes, or the address in the PDF brings spam

## Context

Someone who wants to work with the owner may need a CV: a file to keep, print or send to a colleague. The site has none. The CV must not take over: the site shows the work, the CV sums it up.

## Options considered

| Topic | Options |
|---|---|
| **The page** | P1. The home page or the header. P2. The Contact page. P3. The About page |
| **The place on Contact** | A. At the end of the line of links, after X. B. Alone on the line below |
| **The file** | F1. One PDF in English. F2. One PDF per language |

## Constraints (pass or fail)

- **No phone number:** the repository is public and keeps its history.
- **Every device of [0011](0011-responsive-and-input.md):** 44 px targets, from 320 px wide, text at 200 %.
- **The link says that it leads to a PDF.**
- **No script added.**

## How the options were compared

- **Test page:** a copy of the built site with A and B, at 390 and 1280 px, in both languages.
- **P1** gives the CV more room than the work. **P3** has no content yet. **P2** is where someone goes to get in touch.
- **A** keeps one line on a computer, and one line under the address on a 390 px phone. **B** leaves the link alone on its line, as if forgotten.
- **F2** follows the site: every page exists in both languages.

The owner chose A on the test page.

## Decision

**P2, A and F2.**

- **"CV (PDF)"** at the end of the contact links, in their style, without an arrow: the file is on this site.
- **Each language leads to its own file:** `/cv/abdellah-jebar-cv-en.pdf` and `/cv/abdellah-jebar-cv-fr.pdf`. The addresses stay the same when the CV changes.
- **The English CV** has one column, standard headings and no photo, so that applicant tracking systems read it in order. **The French CV** keeps its two columns and its photo, as is common in France.

## Consequences

- **The email address is in clear in the PDFs,** while [0021](0021-page-opening-and-contact.md) protects it in the pages. A CV without an address is of little use; the risk of spam is accepted.
- **Two files to keep in step,** made outside this repository.
- **Tests** check, in both languages: the link, its name and its file, served as a PDF; the contact links keep their line, their 44 px targets and their width at 320 px and text 200 %.
