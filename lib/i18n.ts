// Languages of the site (decision 0013). Every page exists once per language, under /fr/ and /en/.
export const locales = ['fr', 'en'] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
