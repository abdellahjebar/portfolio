import { en } from '@/content/en';
import { fr, type Dictionary } from '@/content/fr';
import type { Locale } from '@/lib/i18n';

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
