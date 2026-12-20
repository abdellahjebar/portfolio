# 0014. Motion: quiet when frequent, calm when rare

- Status: Proposed
- Date: 2026-12-20
- Category: design
- Revisit when: the site is used on real devices and a gesture feels slow or abrupt, a component needs a motion the rules below do not cover, or a library becomes necessary

## Context

Decisions [0001](0001-typography.md) to [0011](0011-responsive-and-input.md) set a strict, editorial identity: sharp corners, one Klein blue accent, a 4 px unit and a 28 px rhythm. This decision sets how that identity moves, before any component exists, so that the design tokens carry motion too.

Research covered perception studies, the motion systems of Apple, Material 3, IBM Carbon, Fluent, Atlassian, Primer, Polaris, Spectrum and Salesforce, the practice of recognised design engineers, accessibility, the web platform in 2026, animation libraries and performance.

Two facts were checked on a real build of this repository, in a throwaway copy, with Edge 159:

- React's `<ViewTransition>` works in the static export with no configuration: a `<Link>` navigation stays in the same document and the shared element morphs between pages. The browser's back button never animates.
- The browser does **not** reduce view transitions on its own when the visitor asks for reduced motion: a CSS rule is required, and it works.

Four characters were then compared on the private test page. Its layout, texts and cards are not decisions: only the motion was compared.

## Options considered

| Option | Character |
|---|---|
| **A.** Metronome | Sober and fast; colour-only hover in 80 ms; Carbon productive curves |
| **B.** Editorial | Spring without bounce; drawn underline; pages rise by 28 px; header cascade; quotes animated by scroll |
| **C.** Grid | Klein blocks on hover; menu unrolled with `clip-path`; horizontal page slides; cascade by column; reading bar |
| **D.** Mix | A's sobriety for frequent gestures, B's calm for rare moments, nothing tied to scroll |

Technique:

| Option | Weight added (gzip) |
|---|---|
| **T1.** CSS and View Transitions | 0 KB |
| **T2.** Motion, smallest useful imports | 3 to 37 KB; 55.5 KB for the full component |
| **T3.** GSAP with ScrollTrigger | 44 KB; free but not open source |

## Constraints (pass or fail)

| Constraint | A | B | C | D |
|---|---|---|---|---|
| Content never delayed or hidden | Pass | Fail: quotes appear on scroll | Pass | Pass |
| Reduced motion has a full alternative | Pass | Pass | Pass | Pass |
| Only properties the browser animates cheaply | Pass | Pass | Fail: `clip-path` | Pass |

B and C are out as they stand; their parts that pass are kept in D.

## Criteria, in order of importance

1. **Fits the identity.** A felt abrupt: an 80 ms colour change with no easing reads as a switch. B's calm fits, but not on every gesture. D keeps the calm where it is seen rarely and stays quiet where it is seen often.
2. **Never between the visitor and the content.** No preloader, no scroll reveal, the main title never fades in, every animation can be interrupted.
3. **Cost.** T1 adds nothing to the 134 KB already used and animates only `transform`, `opacity` and colours.
4. **Few values.** One duration scale and three curves.
5. **Simple to test.** Values are tokens; rules can be checked in CI.

## Decision

**D with T1**, provisional until the site is used on real devices.

### Durations

One scale, each step about 1.5 times the previous one:

| Token | Value | Use |
|---|---|---|
| `duration-0` | 0 ms | focus, theme change, keyboard |
| `duration-1` | 80 ms | press, exit of small elements |
| `duration-2` | 120 ms | menu entrance, exit of a page |
| `duration-3` | 180 ms | hover return |
| `duration-4` | 270 ms | hover, page entrance |
| `duration-5` | 400 ms | shared element between pages, header cascade items |
| `duration-6` | 600 ms | the one signature moment of a visit |

An exit is one step shorter than its entrance.

### Curves

| Token | Value | Use |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.23, 1, 0.32, 1)` | frequent gestures: starts at once, lands slowly |
| `ease-settle` | `linear(0, 0.018 2%, 0.062 4%, 0.122 6%, 0.191 8%, 0.264 10%, 0.373 13%, 0.475 16%, 0.594 20%, 0.713 25%, 0.801 30%, 0.874 36%, 0.928 43%, 0.966 52%, 0.987 63%, 0.996 77%, 1)` | rare moments: a spring without bounce |
| `ease-linear` | `linear` | opacity and colour |

No curve goes beyond its end value: nothing bounces.

### Gestures

| Gesture | Motion |
|---|---|
| Hover | Colour to Klein in 270 ms, back in 180 ms, `ease-enter`; colour only |
| Press | Colour in 80 ms |
| Keyboard focus | Instant |
| Menu, popover | Opacity and 4 px rise in 120 ms; exit by opacity in 80 ms |
| Page change | Old page fades in 120 ms; new page fades and rises 28 px in 270 ms, `ease-settle`, after 80 ms |
| Element shared between pages | 400 ms, `ease-settle` |
| Header signature, once per visit | Klein rule drawn in 600 ms; up to four items rise 28 px in 400 ms, 60 ms apart, `ease-settle` |
| Scroll | Nothing |

The 270 ms hover is longer than the 150 ms most systems advise for frequent gestures. It is kept on purpose: it changes a colour only, starts at once, blocks nothing, and the calm is part of the identity.

### Reduced motion

- The page is written static first: motion exists only under `prefers-reduced-motion: no-preference`.
- Under `reduce`, movements become fades of 120 ms at most; the header rule is shown without being drawn.
- View transitions: `::view-transition-group(*)` gets `animation: none` under `reduce`, so only the crossfade stays.
- No infinite animation, no global reset of every duration.

### Technique

- CSS transitions and keyframes, `@starting-style` for menus and popovers.
- React `<ViewTransition>` in pages, with `<Link transitionTypes>` when a direction matters.
- Only `transform`, `opacity` and colours are animated; never `transition: all`.
- No animation library. Adding one needs a new decision, with its weight measured against the budget.
- Durations and curves become design tokens with the others in the next pull request.

## Consequences

- No JavaScript is added for motion.
- Tests check that curves stay within their end values and that durations come from the scale; end-to-end tests later check both motion settings.
- The size check must also count scripts loaded after the page, so that a library could not slip past the budget.
- Real devices, Firefox and Safari still have to confirm the feel and the view transitions.

## Sources

- Nielsen Norman Group, [Executing UX animations: duration and motion characteristics](https://www.nngroup.com/articles/animation-duration/), [Response times: the 3 important limits](https://www.nngroup.com/articles/response-times-3-important-limits/), [Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/), [Scroll fading 101](https://www.nngroup.com/articles/scroll-fading-101/).
- IBM, [Carbon motion](https://carbondesignsystem.com/elements/motion/overview/). Atlassian, [Motion](https://atlassian.design/foundations/motion).
- Emil Kowalski, [You don't need animations](https://emilkowal.ski/ui/you-dont-need-animations) and his [animation standards](https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md).
- W3C, [Understanding SC 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), [Technique C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39).
- web.dev, [prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion), [Animations guide](https://web.dev/articles/animations-guide).
- Chrome for Developers, [The CSS linear() easing function](https://developer.chrome.com/docs/css-ui/css-linear-easing-function).
- React, [React 19.3](https://react.dev/blog/2026/09/09/react-19-3). Next.js, [View transitions](https://nextjs.org/docs/app/guides/view-transitions), [Link](https://nextjs.org/docs/app/api-reference/components/link).
