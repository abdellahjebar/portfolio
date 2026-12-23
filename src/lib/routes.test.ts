import { locales } from '@/lib/i18n';
import {
  alternatesFor,
  articlePath,
  defaultLocale,
  feedPath,
  entryPath,
  locate,
  pageFor,
  pageKeys,
  pages,
  pathFor,
  projectPath,
} from './routes';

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

  it('build the address of an article under Writing, and read it back (0024)', () => {
    expect(articlePath('fr', 'premier-article')).toBe('/fr/ecrits/premier-article/');
    expect(articlePath('en', 'first-article')).toBe('/en/writing/first-article/');
    expect(locate('/fr/ecrits/premier-article/')).toEqual({
      locale: 'fr',
      page: 'writing',
      entry: 'premier-article',
    });
    expect(locate('/en/writing/Bad_Name/')).toBeUndefined();
  });

  it('build the address of a project under Projects, and read it back (0026)', () => {
    expect(projectPath('fr', 'premier-projet')).toBe('/fr/projets/premier-projet/');
    expect(projectPath('en', 'first-project')).toBe('/en/projects/first-project/');
    expect(locate('/en/projects/first-project')).toEqual({
      locale: 'en',
      page: 'projects',
      entry: 'first-project',
    });
    expect(locate('/fr/projets/Mauvais_Nom/')).toBeUndefined();
  });

  it('read the address of a domain under Practices back (0030)', () => {
    expect(entryPath('fr', 'practices', 'securite')).toBe('/fr/pratiques/securite/');
    expect(locate('/en/practices/security/')).toEqual({
      locale: 'en',
      page: 'practices',
      entry: 'security',
    });
    expect(locate('/fr/pratiques/Mauvais_Nom/')).toBeUndefined();
  });

  it('give nothing for an address outside the table', () => {
    for (const path of [
      '/',
      '/de/',
      '/en/projets/',
      '/fr/nope/',
      '/en/about/extra/',
      '/en/projects/a/b/',
    ]) {
      expect(locate(path), path).toBeUndefined();
    }
  });

  it('round-trip every page through its address', () => {
    for (const locale of locales) {
      expect(locate(pathFor(locale))).toEqual({ locale });
      for (const page of pageKeys) expect(locate(pathFor(locale, page))).toEqual({ locale, page });
    }
  });

  it('give each language its feed (0024)', () => {
    expect(feedPath('fr')).toBe('/fr/feed.xml');
    expect(feedPath('en')).toBe('/en/feed.xml');
  });

  it('send every visitor to English by default', () => {
    expect(defaultLocale).toBe('en');
  });
});
