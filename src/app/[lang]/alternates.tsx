import { locales, type Locale } from '@/lib/i18n';
import { alternatesFor, defaultLocale, type PageKey } from '@/lib/routes';

// The canonical address of a page and its pair in each language (0013, 0020); x-default is the English page.
// React places these links in the document head. They become absolute once the host is chosen.
export function Alternates({ locale, page }: { locale: Locale; page?: PageKey }) {
  const paths = alternatesFor(page);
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
