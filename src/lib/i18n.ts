// Languages of the site (decision 0013). Every page exists once per language, under /fr/ and /en/.
export const locales = ['fr', 'en'] as const;

export type Locale = (typeof locales)[number];

/** Each language named in itself, the accessible name of its code in the language switch (0017). */
export const languageNames: Record<Locale, string> = { fr: 'Français', en: 'English' };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
