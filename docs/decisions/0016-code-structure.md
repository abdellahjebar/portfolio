# 0016. Code structure: five layers under `src/`, imports checked by lint

- Status: Proposed
- Date: 2026-12-21
- Category: technical
- Revisit when: the site gains business logic (accounts, forms that keep state, payments), a second application shares its code, or the layer check makes lint noticeably slow

## Context

Decisions [0012](0012-framework-and-rendering.md) to [0015](0015-design-tokens-and-fonts.md) set the framework, the languages and the tokens. The repository now holds `app/` (routes, layouts, styles), `lib/` (language and font helpers), `content/` (one typed text file per language) and `scripts/` (build tools), next to about fifteen configuration files at the root. Tests sit next to the file they test. No rule says which folder may import which.

Pages and components come next. This decision sets where their code goes and how the direction of imports is kept, before there is code to move.

Next.js is unopinionated about this: it offers code outside `app`, folders inside `app`, or a split by feature, with private folders (`_folder`), route groups (`(group)`) and an optional `src` folder. It sets one hard rule: the client module graph does not import the server graph.

## Options considered

Structure:

| Option | Principle |
|---|---|
| **S1.** Five layers | `app` (routes) → `sections` (parts of a page) → `components` (building blocks) → `content` (typed content) → `lib` (pure functions); each imports only the layers below it |
| **S2.** Feature-Sliced Design | Seven standard layers (`app`, `pages`, `widgets`, `features`, `entities`, `shared`); with Next.js, `app` and `pages` are renamed `_app` and `_pages` |
| **S3.** Bulletproof React | A `features/` folder of feature modules, plus shared folders (`components`, `lib`, `utils`) |
| **S4.** Inside `app/` | Code beside the routes, in private folders such as `app/_components` |

Root folder:

| Option | Principle |
|---|---|
| **R1.** At the root | `app/`, `lib/`, `content/` and the new folders sit next to the configuration files |
| **R2.** Under `src/` | All site code under `src/`; the root keeps configuration, `scripts/` and `docs/` |

How the rule is checked:

| Option | Principle |
|---|---|
| **K1.** `import/no-restricted-paths` | Forbidden zones, with the `eslint-plugin-import` already brought by `eslint-config-next` |
| **K2.** `@boundaries/eslint-plugin` | Each folder is declared as an element type; only the listed dependencies are allowed |
| **K3.** dependency-cruiser | A separate command, run in CI, with forbidden rules; can also draw a dependency graph |

## Constraints (pass or fail)

| Constraint | S1 | S2 | S3 | S4 |
|---|---|---|---|---|
| Works with the App Router and a static export ([0012](0012-framework-and-rendering.md)) | Pass | Pass | Pass | Pass |
| No layer whose name means something the site does not have | Pass | Fail | Fail | Pass |

S2 and S3 are organised around features and business entities (sign in, pay, a user, an order). The portfolio has pages and content, not features: their main folders would be empty or misnamed.

| Constraint | K1 | K2 | K3 |
|---|---|---|---|
| Runs on ESLint 10.17 or without ESLint | Pass, with the existing override | Pass (peer `eslint >=6`) | Pass (no ESLint) |
| Adds nothing to the pages sent to the browser | Pass | Pass | Pass |

## Criteria, in order of importance

1. **The structure is checked, not only written.** A wrong import fails the build. Every large codebase read for this record does so: GitLab with dependency-cruiser in CI and before each push, Sentry with `@boundaries/eslint-plugin`, Nx with `enforce-module-boundaries`, Grafana and Supabase with `no-restricted-imports`.
2. **A new folder cannot escape the rule.** With a list of forbidden zones (K1), a folder nobody listed is not checked. With a list of allowed dependencies (K2), an undeclared folder is an error.
3. **The mistake is shown while writing**, in the editor, not only in CI.
4. **Code is easy to find.** Site code is separate from configuration; each folder has one meaning.
5. **Few moving parts.** One maintainer, one site.

Tested on a copy of the repository with ESLint 10.17.0: a file in `components/` imports a file in `sections/`, which imports it back.

| | Upward import, relative path | Upward import, `@/` alias | Cycle | New dependency | In the editor |
|---|---|---|---|---|---|
| K1 | Caught | Caught | Caught with `import/no-cycle` | None | Yes |
| K2 | Caught | Caught | Not its job: `import/no-cycle` | One (dev only) | Yes |
| K3 | Caught | Caught | Caught | One (dev only) | No |

## Decision

**S1 under `src/` (R2), checked with K2 and `import/no-cycle`.**

```
src/
  app/          routes, layouts, metadata, global styles (Next.js conventions)
  sections/     parts of a page: header, project register, footer…
  components/   building blocks shared by several sections: link, heading, list…
  content/      typed content, one file per language
  lib/          pure functions: languages, formats, fonts
scripts/        build tools, outside the layers
docs/           decision records
```

Dependency rules, as an allow-list in `@boundaries/eslint-plugin`:

| Layer | May import |
|---|---|
| `app` | `sections`, `components`, `content`, `lib` |
| `sections` | `components`, `content`, `lib`; never another section |
| `components` | other `components`, `lib` |
| `content` | `lib` (types and helpers) |
| `lib` | `lib` |

- Nothing imports `app`. Pages are composed in `app` from sections.
- **Code lives where it is used.** A block used by one section stays in that section's folder (`sections/projects/…`). It moves down to `components/` only when a second section needs it. The same holds between `components/` and `lib/`.
- **No import cycles:** `import/no-cycle` is an error.
- **Every file under `src/` belongs to a layer:** an undeclared folder fails lint (`boundaries/no-unknown-files`).
- **Server first.** Sections and pages are Server Components. `'use client'` is allowed only in `components/`, on the smallest component that needs the browser, so client code stays at the leaves.
- **Direct imports, no barrel files.** No `index.ts` that re-exports a folder: imports name the file. This keeps bundles small (budget of [0012](0012-framework-and-rendering.md)) and makes each dependency visible.
- **Tests stay next to the file they test**, as today. Test files may import across layers to build fixtures.
- `@/` points to `src/`.

## Consequences

- `app/`, `lib/` and `content/` move under `src/` in the implementation pull request, with the paths that name them: the `@/` alias in `tsconfig.json`, the test configuration, the size check and the font loader. The tokens file of [0015](0015-design-tokens-and-fonts.md) becomes `src/app/styles/tokens.css`; nothing else in that record changes.
- `@boundaries/eslint-plugin` is added as a development dependency, under the version rule of [0012](0012-framework-and-rendering.md). It runs in the existing lint step: no new CI job.
- A new top-level folder under `src/` needs a change to this record and to the lint configuration. That is the point: the architecture cannot grow by accident.
- The layers follow the pattern shared by the codebases read: shared code at the bottom, features in the middle, entry points at the top. Here `components` and `lib` play the shared role, `sections` the feature role, `app` the entry point.
- No dependency graph is generated (K3). With five layers it would show what this table already says; it can be added if the structure grows.
- If the site later needs business logic, S1 can split `sections` by domain without changing the other layers.

## Sources

- Next.js 16.5.1, [Project structure](https://nextjs.org/docs/app/getting-started/project-structure) and [Server and Client boundary](https://nextjs.org/docs/app/guides/server-and-client-boundary), read in the documentation shipped with the installed package.
- Feature-Sliced Design, [Layers](https://feature-sliced.design/docs/reference/layers) and [Usage with Next.js](https://feature-sliced.design/docs/guides/tech/with-nextjs).
- Bulletproof React, [Project structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md): one-way imports, no cross-feature imports, no barrel files.
- Nx, [Project dependency rules](https://github.com/nrwl/nx/blob/master/astro-docs/src/content/docs/kb/project-dependency-rules.mdoc): feature, ui, data-access and utility libraries.
- GitLab, [Frontend package boundaries](https://docs.gitlab.com/development/fe_guide/package_boundaries/): shared layer, domains, features and entry points, enforced by dependency-cruiser; where to put shared code.
- Sentry, [`oxlint.config.ts`](https://github.com/getsentry/sentry/blob/master/oxlint.config.ts): `@boundaries/eslint-plugin` with `boundaries/dependencies`.
- [JS Boundaries](https://www.jsboundaries.dev/) (`@boundaries/eslint-plugin`, formerly `eslint-plugin-boundaries`), version 7.4.5.
- [dependency-cruiser](https://github.com/sverweij/dependency-cruiser), version 18.9.1.
- Folder layouts read in the repositories of Grafana, Sentry, Twenty, Cal.com, Supabase Studio, Dub, Documenso and Vercel Commerce (21 December 2026).
