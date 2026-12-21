import { en } from '@/content/en';
import { fr } from '@/content/fr';
import { getDictionary } from './dictionaries';
import { isLocale, locales } from '@/lib/i18n';

function keys(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keys(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('texts', () => {
  it('have the same keys in French and in English', () => {
    expect(keys(en).sort()).toEqual(keys(fr).sort());
  });

  it('have no empty text', () => {
    for (const locale of locales) {
      const dictionary = getDictionary(locale);
      for (const path of keys(dictionary)) {
        const text = path
          .split('.')
          .reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], dictionary);
        expect(text, `${locale}: ${path}`).toEqual(expect.stringMatching(/\S/));
      }
    }
  });
});

describe('isLocale', () => {
  it('accepts the two languages of the site only', () => {
    expect(isLocale('fr')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale('FR')).toBe(false);
  });
});
