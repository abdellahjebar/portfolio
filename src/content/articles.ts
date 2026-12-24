// The articles (decision 0024). Each one is a folder of content/articles/, named by its identifier, holding fr.mdx,
// en.mdx and its pictures. This index is the one source the pages, the links between articles, the language switch
// and the feeds read. The checks are shared with projects (collection.ts).
import type { MDXContent } from 'mdx/types';
import type { StaticImageData } from 'next/image';
import { z } from 'zod';
import { locales, type Locale } from '@/lib/i18n';
import { published } from '@/lib/drafts';
import { articlePath } from '@/lib/routes';
import {
  checkDrafts,
  checkNames,
  entryIds,
  findWithNeighbours,
  newestFirst,
  pairsOf,
  parseWith,
  slugField,
} from './collection';

export { newestFirst } from './collection';

export const frontmatterSchema = z.strictObject({
  title: z.string().min(1),
  slug: slugField,
  summary: z.string().min(1),
  date: z.iso.date(),
  subjects: z.array(z.string().min(1)).min(1),
  cover: z.strictObject({ alt: z.string().min(1) }).optional(),
  /** Left out of the published build (0032). */
  draft: z.boolean().optional(),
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
  return entryIds('articles');
}

/** Checks a frontmatter; the message names the file and the field. */
export function parseFrontmatter(file: string, value: unknown): Frontmatter {
  return parseWith(frontmatterSchema, file, value);
}

/** Fails when two articles of a language share a name. */
export function checkSlugs(articles: Pick<Article, 'id' | 'locale' | 'frontmatter'>[]): void {
  checkNames('articles', articles);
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

/** Every article in every language, checked; drafts only in the build with drafts (0032). */
async function allArticles(): Promise<Article[]> {
  const all = await Promise.all(
    articleIds().flatMap((id) => locales.map((each) => loadArticle(id, each))),
  );
  checkSlugs(all);
  checkDrafts('articles', all);
  return published(all, (article) => article.frontmatter.draft === true);
}

/** The articles of a language, newest first. */
export async function getArticles(locale: Locale): Promise<Article[]> {
  return newestFirst((await allArticles()).filter((article) => article.locale === locale));
}

/** The latest articles of a language, newest first: the peek of the home page (0025). */
export async function latestArticles(locale: Locale, count: number): Promise<Article[]> {
  return (await getArticles(locale)).slice(0, count);
}

/** An article by its name in a language, with the older and newer articles beside it. */
export async function getArticle(locale: Locale, slug: string) {
  const found = findWithNeighbours(await getArticles(locale), slug);
  return found && { article: found.entry, previous: found.previous, next: found.next };
}

/** The address of every article in every language, keyed by each of its addresses (hreflang, language switch). */
export async function articleAlternates(): Promise<Record<string, Record<Locale, string>>> {
  return pairsOf(await allArticles(), articlePath);
}
