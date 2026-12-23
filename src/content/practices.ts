// The Practices page (decision 0028): a few principles, then the practices in four sections that follow the work,
// each with its proof in the public repository. Checked when the site is built: a practice without a proof, a
// principle served that does not exist, or a language that says something the other does not, stops the build.
// The words are placeholders until the owner writes them; the diagram and the proofs are real.
import { z } from 'zod';
import type { Locale } from '@/lib/i18n';
import { parseWith } from './collection';
import { contact } from './contact';

/** The public repository every proof lives in. */
export const repository = `${contact.github}/portfolio`;

/** The page's history: every change to this file, in git. */
export const history = `${repository}/commits/main/src/content/practices.ts`;

const proofLink = z
  .url({ protocol: /^https$/, hostname: /^github\.com$/ })
  .refine((href) => href.startsWith(`${repository}/`), 'a proof lives in the public repository');

const practiceSchema = z.strictObject({
  title: z.string().min(1),
  why: z.string().min(1),
  how: z.string().min(1),
  proof: z.strictObject({ label: z.string().min(1), href: proofLink }),
  source: z.string().min(1).optional(),
  /** The number of the principle it serves, from 1. */
  serves: z.number().int().min(1),
});

const stepSchema = z.strictObject({ label: z.string().min(1), ref: z.string().min(1).optional() });

export const practicesSchema = z
  .strictObject({
    updated: z.iso.date(),
    intro: z.string().min(1),
    principles: z
      .array(z.strictObject({ statement: z.string().min(1), why: z.string().min(1) }))
      .min(4)
      .max(5),
    diagram: z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1),
      caption: z.string().min(1),
      steps: z.array(stepSchema).min(2).max(12),
      accent: z.number().int().min(0).optional(),
      back: z
        .strictObject({
          from: z.number().int().min(0),
          to: z.number().int().min(0),
          label: z.string().min(1),
          text: z.string().min(1),
        })
        .optional(),
    }),
    sections: z
      .array(
        z.strictObject({ title: z.string().min(1), practices: z.array(practiceSchema).min(1) }),
      )
      .length(4),
    reading: z.strictObject({
      shelf: z.array(z.string().min(1)),
      cited: z.array(z.string().min(1)),
    }),
    changes: z.array(z.strictObject({ date: z.iso.date(), text: z.string().min(1) })).min(1),
  })
  .superRefine((page, context) => {
    page.sections.forEach((section, s) =>
      section.practices.forEach((practice, p) => {
        if (practice.serves > page.principles.length)
          context.addIssue({
            code: 'custom',
            path: ['sections', s, 'practices', p, 'serves'],
            message: `serves principle ${practice.serves}, which does not exist`,
          });
      }),
    );
    const dates = page.changes.map((change) => change.date);
    if (dates.some((date, i) => i > 0 && date > (dates[i - 1] as string)))
      context.addIssue({ code: 'custom', path: ['changes'], message: 'changes are newest first' });
    if (page.updated !== dates[0])
      context.addIssue({
        code: 'custom',
        path: ['updated'],
        message: 'the date of the last update is the date of the newest change',
      });
  });

export type Practices = z.infer<typeof practicesSchema>;
export type Practice = z.infer<typeof practiceSchema>;

/** Checks a language's page; the message names the language and the field. */
export function parsePractices(locale: string, value: unknown): Practices {
  return parseWith(practicesSchema, `practices (${locale})`, value);
}

/** Both languages say the same thing: the same principles, practices, proofs, steps and changes. */
export function checkSameShape(pages: Record<string, Practices>): void {
  const shape = (page: Practices) =>
    JSON.stringify({
      updated: page.updated,
      principles: page.principles.length,
      practices: page.sections.map((section) =>
        section.practices.map((p) => [p.proof.href, p.serves, p.source !== undefined]),
      ),
      steps: page.diagram.steps.map((step) => step.ref ?? null),
      accent: page.diagram.accent ?? null,
      back: page.diagram.back ? [page.diagram.back.from, page.diagram.back.to] : null,
      reading: [page.reading.shelf.length, page.reading.cited.length],
      changes: page.changes.map((change) => change.date),
    });
  const [first, ...others] = Object.entries(pages);
  if (!first) return;
  for (const [locale, page] of others)
    if (shape(page) !== shape(first[1]))
      throw new Error(`practices (${locale}): says something ${first[0]} does not say`);
}

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.';
const loremHow =
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.';
const loremSource = 'Lorem ipsum, Dolor sit amet';

/** The real proofs, the same in both languages. */
const proofs = {
  records: { label: 'docs/decisions', href: `${repository}/tree/main/docs/decisions` },
  issue: { label: 'Issue #107', href: `${repository}/issues/107` },
  boundaries: { label: 'eslint.config.mjs', href: `${repository}/blob/main/eslint.config.mjs` },
  checks: {
    label: '.github/workflows/site.yml',
    href: `${repository}/blob/main/.github/workflows/site.yml`,
  },
  merges: {
    label: '.github/scripts/merge-pr.sh',
    href: `${repository}/blob/main/.github/scripts/merge-pr.sh`,
  },
};

const practice = (title: string, proof: Practice['proof'], serves: number): Practice => ({
  title,
  why: lorem,
  how: loremHow,
  proof,
  source: loremSource,
  serves,
});

const principle = { statement: 'Lorem ipsum dolor sit amet.', why: loremHow };

const raw: Record<Locale, unknown> = {
  en: {
    updated: '2026-12-23',
    intro: `${lorem} ${loremHow}`,
    principles: [principle, principle, principle, principle],
    diagram: {
      title: 'How a decision becomes code',
      description:
        'Eight steps in order: research, options, criteria and weights, test page, decision record, build, tests, merge. A failed test sends the work back to build.',
      caption:
        'How a decision becomes code, from research to merge. The real example: issue #107, pull request #108, issue #109, pull request #110.',
      steps: [
        { label: 'Research' },
        { label: 'Options' },
        { label: 'Criteria and weights' },
        { label: 'Test page' },
        { label: 'Decision record', ref: '#107 · #108' },
        { label: 'Build', ref: '#109 · #110' },
        { label: 'Tests' },
        { label: 'Merge' },
      ],
      accent: 4,
      back: {
        from: 6,
        to: 5,
        label: 'fails',
        text: 'If the tests fail, the work goes back to build.',
      },
    },
    sections: [
      {
        title: 'Decide',
        practices: [
          practice('Lorem ipsum dolor sit amet', proofs.records, 1),
          practice('Consectetur adipiscing elit', proofs.issue, 2),
        ],
      },
      { title: 'Build', practices: [practice('Sed do eiusmod tempor', proofs.boundaries, 3)] },
      { title: 'Verify', practices: [practice('Ut labore et dolore', proofs.checks, 3)] },
      { title: 'Keep', practices: [practice('Magna aliqua ut enim', proofs.merges, 4)] },
    ],
    reading: {
      shelf: ['Lorem ipsum dolor, Sit Amet', 'Consectetur adipiscing, Elit Sed'],
      cited: ['Lorem ipsum, Dolor Sit'],
    },
    changes: [{ date: '2026-12-23', text: 'First version.' }],
  },
  fr: {
    updated: '2026-12-23',
    intro: `${lorem} ${loremHow}`,
    principles: [principle, principle, principle, principle],
    diagram: {
      title: 'Comment une décision devient du code',
      description:
        "Huit étapes dans l'ordre : recherche, options, critères et poids, page de test, fiche de décision, construction, tests, fusion. Un test qui échoue renvoie le travail à la construction.",
      caption:
        "Comment une décision devient du code, de la recherche à la fusion. L'exemple réel : issue #107, pull request #108, issue #109, pull request #110.",
      steps: [
        { label: 'Recherche' },
        { label: 'Options' },
        { label: 'Critères et poids' },
        { label: 'Page de test' },
        { label: 'Fiche de décision', ref: '#107 · #108' },
        { label: 'Construction', ref: '#109 · #110' },
        { label: 'Tests' },
        { label: 'Fusion' },
      ],
      accent: 4,
      back: {
        from: 6,
        to: 5,
        label: 'échec',
        text: 'Si les tests échouent, le travail revient à la construction.',
      },
    },
    sections: [
      {
        title: 'Décider',
        practices: [
          practice('Lorem ipsum dolor sit amet', proofs.records, 1),
          practice('Consectetur adipiscing elit', proofs.issue, 2),
        ],
      },
      { title: 'Construire', practices: [practice('Sed do eiusmod tempor', proofs.boundaries, 3)] },
      { title: 'Vérifier', practices: [practice('Ut labore et dolore', proofs.checks, 3)] },
      { title: 'Garder', practices: [practice('Magna aliqua ut enim', proofs.merges, 4)] },
    ],
    reading: {
      shelf: ['Lorem ipsum dolor, Sit Amet', 'Consectetur adipiscing, Elit Sed'],
      cited: ['Lorem ipsum, Dolor Sit'],
    },
    changes: [{ date: '2026-12-23', text: 'Première version.' }],
  },
};

const pages: Record<Locale, Practices> = {
  en: parsePractices('en', raw.en),
  fr: parsePractices('fr', raw.fr),
};
checkSameShape(pages);

export function getPractices(locale: Locale): Practices {
  return pages[locale];
}
