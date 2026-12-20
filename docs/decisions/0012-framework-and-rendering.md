# 0012. Framework and rendering: Next.js 16 as a static export

- Status: Accepted
- Date: 2026-12-20
- Category: technical
- Revisit when: Next.js drops or breaks `output: 'export'`, a feature needs a server (forms, protected pages), or `typescript-eslint` and `eslint-config-next` accept TypeScript 7

## Context

Decisions 0001 to 0011 fixed the visual identity and the page structure. Before any page is built, the repository needs a framework, a rendering mode and base tooling. The site is content that changes rarely (home, projects, case studies), in two languages, with motion and React components. Nothing in it needs a server today.

## Options considered

| Option | Principle |
|---|---|
| **F1.** Next.js 16, static export | App Router, React everywhere, built once into plain HTML, CSS and JS files |
| **F2.** Astro 7, static output | HTML by default, React only inside islands that are hydrated one by one |
| **F3.** Next.js 16 on a server | Cache Components and Proxy, the default of new Next.js apps since 16.4; needs a server or edge host |
| **F4.** SvelteKit, React Router 7, TanStack Start | Can prerender; SvelteKit cannot run React components, the other two have younger content tooling |

## Constraints (pass or fail)

| Constraint | F1 | F2 | F3 | F4 |
|---|---|---|---|---|
| Output is plain files any static host can serve | Pass | Pass | Fail | Pass |
| React components usable anywhere, with state shared across a page | Pass | Fail: React context does not cross islands | Pass | SvelteKit fails |

F3 and SvelteKit are out. React Router 7 and TanStack Start pass but bring nothing F1 lacks and have less mature content tooling.

## Criteria, in order of importance

1. **Fits the way the site will be built.** Components will be React nearly everywhere, and pages may later continue into each other (shared elements, a persistent layout). F1 keeps one React tree per visit; in F2 every island is a separate tree, so shared state and animations across components need workarounds.
2. **Cost of changing later.** Moving from Astro to React-everywhere later means rewriting every page; moving from F1 static to F1 on a server is a configuration change.
3. **Weight sent to the visitor.** F2 wins by default (no JS unless asked). With React components on most sections the gap narrows, since each island ships React too. F1 is held to a size budget checked in CI.
4. **Maturity of the tooling.** Both are mature; F1 shares its tooling (TypeScript, ESLint, Vitest) with the rest of the React ecosystem.
5. **Freedom of hosting.** Both produce plain files.

F2 is stronger on criteria 3 and on content (built-in collections, MDX, i18n routing). F1 wins the two most important criteria.

## Decision

**F1: Next.js 16 with `output: 'export'`.**

- App Router, `trailingSlash: true` (each page is a folder with `index.html`), `images.unoptimized: true`. Cache Components and partial prefetching stay off: they are not supported in a static export.
- Things a static export cannot do, accepted: Proxy, rewrites, redirects, headers, ISR, Server Actions, the default image loader. Headers and redirects will be set on the host.
- **React 19.3.**
- **TypeScript 6.0.3, strict.** Not 7: `typescript-eslint` 8.75 and `eslint-config-next` 16.5.1 declare `typescript <6.1`, so TypeScript 7 would break lint.
- **Tailwind CSS 4.3**, with the tokens of 0001 to 0011 as CSS variables (`@theme`).
- **npm** with a committed `package-lock.json`. **Node 24** in CI, `engines` at Node 22 or later.
- ESLint (`eslint-config-next`, `typescript-eslint`), Prettier, Vitest with Testing Library.
- **Version rule:** each dependency is pinned to the newest version published more than seven days earlier. Dependabot proposes updates weekly, after the same delay.
- Hosting gets its own record, with the first deployment.

## Consequences

- Languages are handled by hand with an `app/[lang]` segment: see [0013](0013-languages-and-urls.md).
- Images are optimised at build time or by a custom loader, not by Next.js at request time.
- New Next.js features that need a server will not apply until this decision is revisited.
- A CI job checks types, lint, format, tests, the build and the size of `out/`.

## Sources

- Next.js, [Static exports](https://nextjs.org/docs/app/guides/static-exports): supported and unsupported features.
- Next.js, [Next.js 16.4](https://nextjs.org/blog/next-16-4): Cache Components as the default for new apps.
- Astro, [Islands architecture](https://docs.astro.build/en/concepts/islands/) and [Framework components](https://docs.astro.build/en/guides/framework-components/).
- typescript-eslint, [Dependency versions](https://typescript-eslint.io/users/dependency-versions/).
- Tailwind CSS, [Theme variables](https://tailwindcss.com/docs/theme).
