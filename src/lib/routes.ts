// Addresses of the pages (decision 0020): each page has its own segment in each language. The navigation, the
// language switch, hreflang and the list of pages to build all come from this table.
import { locales, type Locale } from '@/lib/i18n';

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

/** The address of the same page in every language, for hreflang and the language switch. */
export function alternatesFor(page?: PageKey): Record<Locale, string> {
  return Object.fromEntries(locales.map((locale) => [locale, pathFor(locale, page)])) as Record<
    Locale,
    string
  >;
}
