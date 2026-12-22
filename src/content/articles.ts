// The articles (decision 0024). Each one is a folder of content/articles/, named by its identifier, holding fr.mdx,
// en.mdx and its pictures. This index is the one source the pages, the links between articles, the language switch
// and the feeds read. A missing language, a wrong frontmatter or a name used twice stops the build.
import fs from 'node:fs';
import path from 'node:path';
import type { MDXContent } from 'mdx/types';
import type { StaticImageData } from 'next/image';
import { z } from 'zod';
import { locales, type Locale } from '@/lib/i18n';
import { articlePath, slugPattern } from '@/lib/routes';

const root = path.join(process.cwd(), 'content', 'articles');

export const frontmatterSchema = z.strictObject({
  title: z.string().min(1),
  slug: z.string().regex(slugPattern, 'lower case, figures and hyphens, no accents'),
  summary: z.string().min(1),
  date: z.iso.date(),
  subjects: z.array(z.string().min(1)).min(1),
  cover: z.strictObject({ alt: z.string().min(1) }).optional(),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export type Article = {
  id: string;
  locale: Locale;
  frontmatter: Frontmatter;
  Content: MDXContent;
  cover?: { image: StaticImageData; alt: string } | undefined;
};

/** Every article's identifier. Each must exist in every language. */
export function articleIds(): string[] {
  const ids = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const id of ids) {
    for (const locale of locales) {
      if (!fs.existsSync(path.join(root, id, `${locale}.mdx`))) {
        throw new Error(
          `content/articles/${id}/${locale}.mdx is missing: every article exists in every language.`,
        );
      }
    }
  }
  return ids;
}

/** Checks a frontmatter; the message names the file and the field. */
export function parseFrontmatter(file: string, value: unknown): Frontmatter {
  const parsed = frontmatterSchema.safeParse(value);
  if (!parsed.success) throw new Error(`${file}: ${z.prettifyError(parsed.error)}`);
  return parsed.data;
}

/** Fails when two articles of a language share a name. */
export function checkSlugs(articles: Pick<Article, 'id' | 'locale' | 'frontmatter'>[]): void {
  const seen = new Map<string, string>();
  for (const { id, locale, frontmatter } of articles) {
    const key = `${locale}/${frontmatter.slug}`;
    const other = seen.get(key);
    if (other) {
      throw new Error(
        `content/articles/${id}/${locale}.mdx: the name "${frontmatter.slug}" is already used by ${other}.`,
      );
    }
    seen.set(key, id);
  }
}

async function loadArticle(id: string, locale: Locale): Promise<Article> {
  const compiled = (await import(`../../content/articles/${id}/${locale}.mdx`)) as {
    default: MDXContent;
    frontmatter: unknown;
  };
  const frontmatter = parseFrontmatter(
    `content/articles/${id}/${locale}.mdx`,
    compiled.frontmatter,
  );
  const cover = frontmatter.cover
    ? {
        image: (
          (await import(`../../content/articles/${id}/cover.png`)) as { default: StaticImageData }
        ).default,
        alt: frontmatter.cover.alt,
      }
    : undefined;
  return { id, locale, frontmatter, Content: compiled.default, cover };
}

/** The articles of a language, newest first. */
export async function getArticles(locale: Locale): Promise<Article[]> {
  const all = await Promise.all(
    articleIds().flatMap((id) => locales.map((each) => loadArticle(id, each))),
  );
  checkSlugs(all);
  return newestFirst(all.filter((article) => article.locale === locale));
}

/** Articles by date, the newest first; a copy, the list given is not changed. */
export function newestFirst<T extends Pick<Article, 'frontmatter'>>(articles: T[]): T[] {
  return [...articles].sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
}

/** The latest articles of a language, newest first: the peek of the home page (0025). */
export async function latestArticles(locale: Locale, count: number): Promise<Article[]> {
  return (await getArticles(locale)).slice(0, count);
}

/** An article by its name in a language, with the older and newer articles beside it. */
export async function getArticle(locale: Locale, slug: string) {
  const articles = await getArticles(locale);
  const index = articles.findIndex((article) => article.frontmatter.slug === slug);
  const article = articles[index];
  if (!article) return undefined;
  return { article, previous: articles[index + 1], next: articles[index - 1] };
}

/** The address of every article in every language, keyed by each of its addresses (hreflang, language switch). */
export async function articleAlternates(): Promise<Record<string, Record<Locale, string>>> {
  const byLocale = await Promise.all(locales.map((locale) => getArticles(locale)));
  const pairs: Record<string, Record<Locale, string>> = {};
  for (const id of articleIds()) {
    const paths = Object.fromEntries(
      locales.map((locale, i) => {
        const article = byLocale[i]?.find((each) => each.id === id);
        return [locale, articlePath(locale, article?.frontmatter.slug ?? '')];
      }),
    ) as Record<Locale, string>;
    for (const locale of locales) pairs[paths[locale]] = paths;
  }
  return pairs;
}
