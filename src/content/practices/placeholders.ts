// What the domains share until the owner writes them (decision 0030): placeholder words, and the real proofs that
// already exist in his public repositories.
import { contact } from '../contact';

export const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.';
export const loremHow =
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.';
export const loremSource = 'Lorem ipsum, Dolor sit amet';
export const loremLine = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

/** The repository of this site. */
export const repository = `${contact.github}/portfolio`;

/** Real proofs, the same in both languages. */
export const proofs = {
  records: { label: 'docs/decisions', href: `${repository}/tree/main/docs/decisions` },
  issue: { label: 'Issue #107', href: `${repository}/issues/107` },
  boundaries: { label: 'eslint.config.mjs', href: `${repository}/blob/main/eslint.config.mjs` },
  tokens: {
    label: 'src/app/styles/tokens.css',
    href: `${repository}/blob/main/src/app/styles/tokens.css`,
  },
  checks: {
    label: '.github/workflows/site.yml',
    href: `${repository}/blob/main/.github/workflows/site.yml`,
  },
  merges: {
    label: '.github/scripts/merge-pr.sh',
    href: `${repository}/blob/main/.github/scripts/merge-pr.sh`,
  },
  browsers: {
    label: 'playwright.config.ts',
    href: `${repository}/blob/main/playwright.config.ts`,
  },
  dependencies: {
    label: '.github/dependabot.yml',
    href: `${repository}/blob/main/.github/dependabot.yml`,
  },
  paraphe: { label: 'Paraphe', href: `${contact.github}/paraphe` },
};

type Proof = { label: string; href: string };

/** A placeholder practice: its title, its proof if there is one, the principle it serves. */
export function practice(title: string, proof: Proof | undefined, serves: number) {
  return {
    title,
    why: lorem,
    how: loremHow,
    ...(proof ? { proof } : {}),
    source: loremSource,
    serves,
  };
}

/** A placeholder domain in one language. */
export function domain(
  slug: string,
  name: string,
  practices: ReturnType<typeof practice>[],
  more: Record<string, unknown> = {},
) {
  return {
    slug,
    name,
    description: loremLine,
    intro: `${lorem} ${loremHow}`,
    updated: '2026-12-23',
    practices,
    // A placeholder stays out of the published build until its words are written (0032).
    draft: true,
    ...more,
  };
}
