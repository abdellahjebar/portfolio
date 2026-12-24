# 0019. Browser tests: Playwright Test on the built site, in three engines

- Status: Accepted, amended by [0039](0039-parallel-checks-and-auto-merge.md) (the browser tests run on several machines in CI)
- Date: 2026-12-21
- Category: technical
- Revisit when: the suite takes more than a few minutes in CI, components need tests in a real browser on their own (then Vitest's browser mode, which runs on Playwright), the site gains screenshots worth comparing, or Playwright stops supporting one of the three engines

## Context

The tests run with Vitest in jsdom ([0012](0012-framework-and-rendering.md)). jsdom has no layout: it cannot measure a width, a height or a position, apply a media query, or draw a scrollbar. Decisions [0017](0017-navigation.md) and [0018](0018-site-defaults.md) ask for checks that need all of these:

- the header holds on one row (two under 40 rem) at every width of [0011](0011-responsive-and-input.md);
- no target is under 44 px;
- nothing scrolls sideways;
- the keyboard order is skip link, name, menu, language;
- each page's language link points to its pair;
- the grid does not move between a long and a short page;
- the selection and the drawn scrollbar follow the tokens, in both themes.

Some of these behaviours depend on the browser: the drawn scrollbar exists in Chrome, Edge and Safari, Firefox has its own; Safari has not been tested at all (0018).

This decision sets the tool that runs these checks, what it tests and where it runs.

## Options considered

| Option | Principle |
|---|---|
| **A.** Playwright Test | A test runner that drives real browsers (Chromium, Firefox, WebKit) and visits the pages of the built site |
| **B.** Vitest browser mode | The current runner, which renders components in a real browser (through Playwright) instead of jsdom |
| **C.** Cypress | A test runner that drives a browser from inside the page |
| **D.** No browser tests | The test page and manual checks only |

## Constraints (pass or fail)

| Constraint | A | B | C | D |
|---|---|---|---|---|
| Measures real layout: sizes, positions, media queries | Pass | Pass | Pass | Fail |
| Tests the pages as the reader receives them: the static export, its URLs and its links | Pass | Fail: it renders components, without the address bar or the built pages | Pass | Fail |
| Emulates light and dark, reduced motion and high-contrast mode | Pass | Pass, through Playwright | Partly: through Chrome's debugging protocol, in Chromium only | Fail |
| Runs in the CI of every pull request | Pass | Pass | Pass | Fail |
| Open licence, nothing hosted | Pass (Apache 2.0) | Pass (MIT) | Pass for the runner (MIT), its dashboard is a paid service | Pass |

## Criteria, in order of importance

1. **Proves the decisions** (0011, 0017, 0018) on the real pages, in the engines readers use.
2. **Trustworthy:** a failure means a real problem, not timing or a machine's fonts.
3. **Light to keep:** few dependencies, the version rule of 0012, a short CI step.
4. **One clear place per kind of test:** units in one tool, pages in another.

## How the options were compared

- **Documentation.** Vitest's own guide says its browser mode "does not completely replace standalone end-to-end test runners" and recommends Playwright for tests of whole pages and across browsers. Playwright documents emulation of colour scheme, reduced motion, forced colours and contrast, its `webServer` option to start a server before the tests, and installing the browsers in CI.
- **Versions.** `@playwright/test` 1.66.0 (10 December 2026), the newest version older than seven days; 1.66.1 is four days old. Node 20 or later; the CI uses Node 24.
- **Practice.** Playwright has already driven every check of the test page in this project (layout, contrast, scrollbar, high-contrast mode), through `playwright-core` in a private folder.

What the comparison showed:

- **B** fits component tests, not pages: the checks of 0017 are about the built pages, their URLs and the link from one language to the other.
- **C** drives Chromium-based browsers best; its WebKit support is experimental, and media emulation goes through Chrome's debugging protocol, so it works in Chromium only.
- **A** passes every constraint, and its WebKit engine gives a first check of Safari's behaviour on the CI's Linux machine, where 0018 has none.

## Decision

**A. Playwright Test, on the built site, in Chromium, Firefox and WebKit.**

- **Version:** `@playwright/test` 1.66.0, pinned, updated by Dependabot under the rule of 0012.
- **What it tests:** the static export in `out/`, as a reader receives it. A small Node script (`scripts/serve-out.mjs`, no dependency) serves `out/` on a local port; Playwright starts it with its `webServer` option.
- **Where the tests live:** `e2e/`, at the root, beside `scripts/`, in files named `*.spec.ts`. Vitest keeps the unit tests (`*.test.ts`, jsdom); neither tool picks up the other's files.
- **Engines and screens:** Chromium, Firefox and WebKit on a computer screen; Chromium and WebKit on a phone screen. The widths of 0011 are set inside the tests that need them.
- **Media:** each test that depends on it runs in light and dark; reduced motion and forced colours where a decision mentions them.
- **No screenshot comparison for now.** Images depend on the machine's fonts and rendering; the tests measure sizes, positions, colours and the accessibility tree instead.
- **In CI:** a step after the build in the existing `site` job, `npm run test:browser`. Since 22 December 2026 the job runs in Playwright's own image, pinned by its digest, which already holds the three browsers and their system libraries: installing those libraries from the Ubuntu mirror sometimes slowed down past the job's time limit, and they cannot be cached. A step checks that the image's version is the one of `@playwright/test`. On failure, Playwright's report and traces are kept as an artifact.

## Consequences

- **A second test tool**, with its own configuration file and its own command. The split is fixed: `*.test.ts` for Vitest, `e2e/*.spec.ts` for Playwright.
- **The CI job grows:** the three browsers and their system libraries are downloaded on every run.
- **WebKit on Linux is not Safari.** It shares Safari's engine, not its macOS scrollbars or fonts. A Mac check stays open for 0018.
- **The first tests** check the home page: theme colours, the site defaults of 0018 (selection, scrollbar space, no bounce) and a grid that does not move. The tests of 0017 come with the header and footer.

## Sources

- Vitest, [Why browser mode](https://vitest.dev/guide/browser/why) and [Comparisons with other test runners](https://main.vitest.dev/guide/comparisons).
- Playwright, [Emulation](https://playwright.dev/docs/emulation) and [Continuous integration](https://playwright.dev/docs/ci) (its section on caching browsers).
- Epic Web, [Vitest browser mode vs Playwright](https://www.epicweb.dev/vitest-browser-mode-vs-playwright).
