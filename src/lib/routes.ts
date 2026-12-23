// Addresses of the pages (decision 0020): each page has its own segment in each language. The navigation, the
// language switch, hreflang and the list of pages to build all come from this table.
import { isLocale, locales, type Locale } from '@/lib/i18n';

export const pages = {
  projects: { en: 'projects', fr: 'projets' },
  writing: { en: 'writing', fr: 'ecrits' },
  practices: { en: 'practices', fr: 'pratiques' },
  about: { en: 'about', fr: 'a-propos' },
  colophon: { en: 'colophon', fr: 'colophon' },
  contact: { en: 'contact', fr: 'contact' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pages;

export const pageKeys = Object.keys(pages) as PageKey[];

/** The language every visitor arriving at `/` is sent to, and the `x-default` of every page (0020). */
export const defaultLocale: Locale = 'en';

/** The address of a page in a language; without a page, the home page of that language. */
export function pathFor(locale: Locale, page?: PageKey): string {
  return page ? `/${locale}/${pages[page][locale]}/` : `/${locale}/`;
}

/** The page a segment names in a language, if any. */
export function pageFor(locale: Locale, segment: string): PageKey | undefined {
  return pageKeys.find((key) => pages[key][locale] === segment);
}

/** Names of articles and projects (0024, 0026): lower case, figures and hyphens, no accents, as page segments. */
export const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** The pages that hold entries of their own: articles under Writing, projects under Projects, domains under Practices. */
export const entryPages = [
  'writing',
  'projects',
  'practices',
] as const satisfies readonly PageKey[];

export type EntryPage = (typeof entryPages)[number];

/** The address of an entry under its page: /en/writing/<slug>/, /fr/projets/<slug>/, /fr/pratiques/<slug>/. */
export function entryPath(locale: Locale, page: EntryPage, slug: string): string {
  return `${pathFor(locale, page)}${slug}/`;
}

/** The address of an article, under Writing (0024): /en/writing/<slug>/. */
export function articlePath(locale: Locale, slug: string): string {
  return entryPath(locale, 'writing', slug);
}

/** The address of a project, under Projects (0026): /en/projects/<slug>/. */
export function projectPath(locale: Locale, slug: string): string {
  return entryPath(locale, 'projects', slug);
}

export function isEntryPage(page: PageKey): page is EntryPage {
  return (entryPages as readonly PageKey[]).includes(page);
}

/**
 * The language and page an address points to, from the address alone, so a client component can find them on any
 * page. An article's address gives Writing and the article's name, a project's gives Projects and its name, a
 * domain's gives Practices and its name (0030). The
 * final slash is optional. Unknown addresses give undefined.
 */
export function locate(
  pathname: string,
): { locale: Locale; page?: PageKey; entry?: string } | undefined {
  const [first, second, third, ...rest] = pathname.split('/').filter(Boolean);
  if (!first || !isLocale(first) || rest.length > 0) return undefined;
  if (!second) return { locale: first };
  const page = pageFor(first, second);
  if (!page) return undefined;
  if (!third) return { locale: first, page };
  return isEntryPage(page) && slugPattern.test(third)
    ? { locale: first, page, entry: third }
    : undefined;
}

/** The address of a language's feed of writing (0024): /en/feed.xml. */
export function feedPath(locale: Locale): string {
  return `/${locale}/feed.xml`;
}

/** The address of the same page in every language, for hreflang and the language switch. */
export function alternatesFor(page?: PageKey): Record<Locale, string> {
  return Object.fromEntries(locales.map((locale) => [locale, pathFor(locale, page)])) as Record<
    Locale,
    string
  >;
}
