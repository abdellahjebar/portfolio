import { locales, type Locale } from '@/lib/i18n';
import { alternatesFor, defaultLocale, type PageKey } from '@/lib/routes';

// The canonical address of a page and its pair in each language (0013, 0020); x-default is the English page.
// An article gives its own pairs, its names being translated (0024). React places these links in the document head.
// They become absolute once the host is chosen.
export function Alternates({
  locale,
  page,
  paths = alternatesFor(page),
}: {
  locale: Locale;
  page?: PageKey;
  paths?: Record<Locale, string>;
}) {
  return (
    <>
      <link rel="canonical" href={paths[locale]} />
      {locales.map((other) => (
        <link key={other} rel="alternate" hrefLang={other} href={paths[other]} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={paths[defaultLocale]} />
    </>
  );
}
