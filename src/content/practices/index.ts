// The Practices pages (decisions 0028 and 0030): a list page with the principles and the domains, then one page per
// domain with its practices. One file per domain, in both languages, listed below in order of importance. Checked
// when the site is built: a principle served that does not exist, a proof outside the owner's public work, a name
// used twice, or a language that says something the other does not, stops the build. The words are placeholders
// until the owner writes them; the diagram and the proofs are real.
import { z } from 'zod';
import { published } from '@/lib/drafts';
import { locales, type Locale } from '@/lib/i18n';
import { entryPath, pathFor, slugPattern } from '@/lib/routes';
import { parseWith } from '../collection';
import { contact } from '../contact';
import { ai } from './ai';
import { architecture } from './architecture';
import { backend } from './backend';
import { decisions } from './decisions';
import { git } from './git';
import { lorem, loremHow, repository } from './placeholders';
import { security } from './security';
import { tests } from './tests';
import { ui } from './ui';

export { repository };

/** The domains in order of importance, set by hand (0030); the key names the file each is written in. */
const sources = { ai, ui, backend, architecture, decisions, git, tests, security } as const;

const folder = 'src/content/practices';

/** The history of the list page: every change to the Practices content, in git. */
export const history = `${repository}/commits/main/${folder}`;

/** The history of one domain: every change to its file. */
export function domainHistory(file: string): string {
  return `${repository}/commits/main/${folder}/${file}.ts`;
}

/**
 * A proof (0030): a page of the owner's public work on GitHub, or one of this site's articles in the same language.
 * It is optional; a practice without one says so.
 */
function proofLink(locale: Locale) {
  const writing = pathFor(locale, 'writing');
  return z.string().refine((href) => {
    if (href.startsWith(writing)) return slugPattern.test(href.slice(writing.length, -1));
    try {
      const url = new URL(href);
      return url.protocol === 'https:' && href.startsWith(`${contact.github}/`);
    } catch {
      return false;
    }
  }, `a proof is a page of ${contact.github} on https, or an article under ${writing}`);
}

const stepSchema = z.strictObject({ label: z.string().min(1), ref: z.string().min(1).optional() });

const diagramSchema = z.strictObject({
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
});

function practiceSchema(locale: Locale) {
  return z.strictObject({
    title: z.string().min(1),
    why: z.string().min(1),
    how: z.string().min(1),
    proof: z.strictObject({ label: z.string().min(1), href: proofLink(locale) }).optional(),
    source: z.string().min(1).optional(),
    /** The number of the principle it serves, from 1. */
    serves: z.number().int().min(1),
  });
}

export function domainSchema(locale: Locale) {
  return z.strictObject({
    slug: z.string().regex(slugPattern, 'lower case, figures and hyphens, no accents'),
    name: z.string().min(1),
    description: z.string().min(1),
    intro: z.string().min(1),
    updated: z.iso.date(),
    diagram: diagramSchema.optional(),
    practices: z.array(practiceSchema(locale)).min(1),
    /** Left out of the published build (0032). */
    draft: z.boolean().optional(),
  });
}

export const pageSchema = z.strictObject({
  updated: z.iso.date(),
  intro: z.string().min(1),
  principles: z
    .array(z.strictObject({ statement: z.string().min(1), why: z.string().min(1) }))
    .min(4)
    .max(5),
  reading: z.strictObject({
    shelf: z.array(z.string().min(1)),
    cited: z.array(z.string().min(1)),
  }),
  changes: z.array(z.strictObject({ date: z.iso.date(), text: z.string().min(1) })).min(1),
});

export type Page = z.infer<typeof pageSchema>;
export type Domain = z.infer<ReturnType<typeof domainSchema>> & {
  /** The file it is written in, without its extension. */
  file: string;
  /** Its place in the list, from 1. */
  number: number;
};
export type Practice = Domain['practices'][number];
export type Practices = { page: Page; domains: Domain[] };

/** Checks a language's pages; the message names the language, the domain and the field. */
export function parsePractices(
  locale: Locale,
  page: unknown,
  domains: Record<string, unknown>,
): Practices {
  const parsedPage = parseWith(pageSchema, `practices (${locale})`, page);
  const parsed = Object.entries(domains).map(([file, value], i) => ({
    ...parseWith(domainSchema(locale), `practices/${file} (${locale})`, value),
    file,
    number: i + 1,
  }));
  const problems: string[] = [];
  const slugs = new Set<string>();
  for (const domain of parsed) {
    if (slugs.has(domain.slug))
      problems.push(`${domain.file}: the name ${domain.slug} is used twice`);
    slugs.add(domain.slug);
    if (domain.updated > parsedPage.updated)
      problems.push(`${domain.file}: updated after the list page's last update`);
    domain.practices.forEach((practice, p) => {
      if (practice.serves > parsedPage.principles.length)
        problems.push(
          `${domain.file}: practice ${p + 1} serves principle ${practice.serves}, which does not exist`,
        );
    });
  }
  const dates = parsedPage.changes.map((change) => change.date);
  if (dates.some((date, i) => i > 0 && date > (dates[i - 1] as string)))
    problems.push('changes are newest first');
  if (parsedPage.updated !== dates[0])
    problems.push('the date of the last update is the date of the newest change');
  if (problems.length > 0) throw new Error(`practices (${locale}): ${problems.join('; ')}`);
  return { page: parsedPage, domains: parsed };
}

/** Both languages say the same thing: the same principles, domains, practices, proofs, steps and changes. */
export function checkSameShape(all: Record<string, Practices>): void {
  const shape = ({ page, domains }: Practices) =>
    JSON.stringify({
      updated: page.updated,
      principles: page.principles.length,
      domains: domains.map((domain) => ({
        file: domain.file,
        updated: domain.updated,
        draft: domain.draft === true,
        practices: domain.practices.map((p) => [
          p.proof ? p.proof.href.replace(/^\/[a-z]+\/[a-z]+\//, '/writing/') : null,
          p.serves,
          p.source !== undefined,
        ]),
        steps: domain.diagram?.steps.map((step) => step.ref ?? null) ?? null,
        accent: domain.diagram?.accent ?? null,
        back: domain.diagram?.back ? [domain.diagram.back.from, domain.diagram.back.to] : null,
      })),
      reading: [page.reading.shelf.length, page.reading.cited.length],
      changes: page.changes.map((change) => change.date),
    });
  const [first, ...others] = Object.entries(all);
  if (!first) return;
  for (const [locale, value] of others)
    if (shape(value) !== shape(first[1]))
      throw new Error(`practices (${locale}): says something ${first[0]} does not say`);
}

const principle = { statement: 'Lorem ipsum dolor sit amet.', why: loremHow };

const rawPages: Record<Locale, unknown> = {
  en: {
    updated: '2026-12-23',
    intro: `${lorem} ${loremHow}`,
    principles: [principle, principle, principle, principle],
    reading: {
      shelf: ['Lorem ipsum dolor, Sit Amet', 'Consectetur adipiscing, Elit Sed'],
      cited: ['Lorem ipsum, Dolor Sit'],
    },
    changes: [
      { date: '2026-12-23', text: 'Split by domain, one page each.' },
      { date: '2026-12-22', text: 'First version.' },
    ],
  },
  fr: {
    updated: '2026-12-23',
    intro: `${lorem} ${loremHow}`,
    principles: [principle, principle, principle, principle],
    reading: {
      shelf: ['Lorem ipsum dolor, Sit Amet', 'Consectetur adipiscing, Elit Sed'],
      cited: ['Lorem ipsum, Dolor Sit'],
    },
    changes: [
      { date: '2026-12-23', text: 'Découpage par domaine, une page chacun.' },
      { date: '2026-12-22', text: 'Première version.' },
    ],
  },
};

function domainsIn(locale: Locale): Record<string, unknown> {
  return Object.fromEntries(Object.entries(sources).map(([file, value]) => [file, value[locale]]));
}

const checked = Object.fromEntries(
  locales.map((locale) => [locale, parsePractices(locale, rawPages[locale], domainsIn(locale))]),
) as Record<Locale, Practices>;
checkSameShape(checked);

/** What a build shows (0032): drafts only in the build with drafts, the others numbered again in order. */
export function publishedPractices(practices: Practices, drafts?: boolean): Practices {
  const domains = published(practices.domains, (domain) => domain.draft === true, drafts);
  return {
    page: practices.page,
    domains: domains.map((domain, i) => ({ ...domain, number: i + 1 })),
  };
}

const all = Object.fromEntries(
  locales.map((locale) => [locale, publishedPractices(checked[locale])]),
) as Record<Locale, Practices>;

export function getPractices(locale: Locale): Practices {
  return all[locale];
}

/** The address of a domain: /en/practices/<slug>/, /fr/pratiques/<slug>/. */
export function domainPath(locale: Locale, domain: Domain): string {
  return entryPath(locale, 'practices', domain.slug);
}

/** A domain by its name in a language. */
export function getDomain(locale: Locale, slug: string): Domain | undefined {
  return all[locale].domains.find((domain) => domain.slug === slug);
}

/** Each domain's address in every language, keyed by each of its addresses: names are translated. */
export function domainAlternates(): Record<string, Record<Locale, string>> {
  const pairs: Record<string, Record<Locale, string>> = {};
  for (const { file } of all.en.domains) {
    const paths = Object.fromEntries(
      locales.map((locale) => {
        const domain = all[locale].domains.find((d) => d.file === file) as Domain;
        return [locale, domainPath(locale, domain)];
      }),
    ) as Record<Locale, string>;
    for (const path of Object.values(paths)) pairs[path] = paths;
  }
  return pairs;
}
