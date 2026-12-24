// What articles and projects share (decisions 0024 and 0026). Each is a folder of content/, named by its identifier,
// holding fr.mdx, en.mdx and its pictures. These checks stop the build with the file and the field: a missing
// language, a wrong frontmatter, a name used twice in a language.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { locales, type Locale } from '@/lib/i18n';
import { slugPattern } from '@/lib/routes';

export type Kind = 'articles' | 'projects';

/** What every entry carries, whatever its kind. */
export type Entry<F extends { slug: string; date: string } = { slug: string; date: string }> = {
  id: string;
  locale: Locale;
  frontmatter: F;
};

/** A name as a page segment: lower case, figures and hyphens, no accents. */
export const slugField = z
  .string()
  .regex(slugPattern, 'lower case, figures and hyphens, no accents');

/** Every identifier of a kind. Each must exist in every language. */
export function entryIds(kind: Kind): string[] {
  const root = path.join(process.cwd(), 'content', kind);
  const ids = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const id of ids) {
    for (const locale of locales) {
      if (!fs.existsSync(path.join(root, id, `${locale}.mdx`))) {
        throw new Error(
          `content/${kind}/${id}/${locale}.mdx is missing: every entry exists in every language.`,
        );
      }
    }
  }
  return ids;
}

/** Checks a frontmatter against its schema; the message names the file and the field. */
export function parseWith<S extends z.ZodType>(
  schema: S,
  file: string,
  value: unknown,
): z.output<S> {
  const parsed = schema.safeParse(value);
  if (!parsed.success) throw new Error(`${file}: ${z.prettifyError(parsed.error)}`);
  return parsed.data;
}

/** Fails when two entries of a kind share a name in one language. */
export function checkNames(kind: Kind, entries: Entry[]): void {
  const seen = new Map<string, string>();
  for (const { id, locale, frontmatter } of entries) {
    const key = `${locale}/${frontmatter.slug}`;
    const other = seen.get(key);
    if (other) {
      throw new Error(
        `content/${kind}/${id}/${locale}.mdx: the name "${frontmatter.slug}" is already used by ${other}.`,
      );
    }
    seen.set(key, id);
  }
}

/**
 * Fails when an entry is a draft in one language and not in the other (0032): a draft leaves the published build in
 * both languages at once.
 */
export function checkDrafts(
  kind: Kind,
  entries: Entry<{ slug: string; date: string; draft?: boolean | undefined }>[],
): void {
  const drafts = new Set(entries.filter((e) => e.frontmatter.draft).map((e) => e.id));
  for (const entry of entries) {
    if (drafts.has(entry.id) && !entry.frontmatter.draft) {
      throw new Error(
        `content/${kind}/${entry.id}/${entry.locale}.mdx: a draft in another language, not in this one.`,
      );
    }
  }
}

/** Entries by date, the newest first; a copy, the list given is not changed. */
export function newestFirst<T extends Pick<Entry, 'frontmatter'>>(entries: T[]): T[] {
  return [...entries].sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
}

/** An entry by its name in a list newest first, with the older and the newer entries beside it. */
export function findWithNeighbours<T extends Entry>(entries: T[], slug: string) {
  const index = entries.findIndex((entry) => entry.frontmatter.slug === slug);
  const entry = entries[index];
  if (!entry) return undefined;
  return { entry, previous: entries[index + 1], next: entries[index - 1] };
}

/**
 * The address of every entry in every language, keyed by each of its addresses (hreflang, language switch): names
 * are translated, so each language has its own.
 */
export function pairsOf(
  entries: Entry[],
  pathOf: (locale: Locale, slug: string) => string,
): Record<string, Record<Locale, string>> {
  const byId = new Map<string, Partial<Record<Locale, string>>>();
  for (const { id, locale, frontmatter } of entries) {
    byId.set(id, { ...byId.get(id), [locale]: pathOf(locale, frontmatter.slug) });
  }
  const pairs: Record<string, Record<Locale, string>> = {};
  for (const [id, found] of byId) {
    if (locales.some((locale) => found[locale] === undefined)) {
      throw new Error(`${id} is missing a language: every entry exists in every language.`);
    }
    const paths = found as Record<Locale, string>;
    for (const locale of locales) pairs[paths[locale]] = paths;
  }
  return pairs;
}
