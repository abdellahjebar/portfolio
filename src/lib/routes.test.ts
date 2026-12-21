import { locales } from '@/lib/i18n';
import { alternatesFor, defaultLocale, locate, pageFor, pageKeys, pages, pathFor } from './routes';

describe('page addresses (0020)', () => {
  it('give every page a segment in every language, in lower case, without accents', () => {
    for (const key of pageKeys) {
      for (const locale of locales) {
        expect(pages[key][locale], `${key} in ${locale}`).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      }
    }
  });

  it('never give two pages the same segment in one language', () => {
    for (const locale of locales) {
      const segments = pageKeys.map((key) => pages[key][locale]);
      expect(new Set(segments).size, locale).toBe(segments.length);
    }
  });

  it('build the address of a page and of a home page', () => {
    expect(pathFor('en', 'projects')).toBe('/en/projects/');
    expect(pathFor('fr', 'projects')).toBe('/fr/projets/');
    expect(pathFor('fr', 'about')).toBe('/fr/a-propos/');
    expect(pathFor('en')).toBe('/en/');
  });

  it('find a page from its segment, in its own language only', () => {
    expect(pageFor('fr', 'ecrits')).toBe('writing');
    expect(pageFor('en', 'writing')).toBe('writing');
    expect(pageFor('en', 'ecrits')).toBeUndefined();
    expect(pageFor('fr', 'nope')).toBeUndefined();
  });

  it('give each page its pair in the other language', () => {
    expect(alternatesFor('practices')).toEqual({ fr: '/fr/pratiques/', en: '/en/practices/' });
    expect(alternatesFor()).toEqual({ fr: '/fr/', en: '/en/' });
  });

  it('read the language and page of an address, with or without its final slash', () => {
    expect(locate('/fr/projets/')).toEqual({ locale: 'fr', page: 'projects' });
    expect(locate('/en/about')).toEqual({ locale: 'en', page: 'about' });
    expect(locate('/en/')).toEqual({ locale: 'en' });
    expect(locate('/fr')).toEqual({ locale: 'fr' });
  });

  it('give nothing for an address outside the table', () => {
    for (const path of ['/', '/de/', '/en/projets/', '/fr/nope/', '/en/projects/extra/']) {
      expect(locate(path), path).toBeUndefined();
    }
  });

  it('round-trip every page through its address', () => {
    for (const locale of locales) {
      expect(locate(pathFor(locale))).toEqual({ locale });
      for (const page of pageKeys) expect(locate(pathFor(locale, page))).toEqual({ locale, page });
    }
  });

  it('send every visitor to English by default', () => {
    expect(defaultLocale).toBe('en');
  });
});
