import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { fontVariables } from '@/lib/fonts';
import { isLocale, locales } from '@/lib/i18n';
import { feedPath } from '@/lib/routes';
import { SiteFooter } from '@/sections/site-footer/site-footer';
import { SiteHeader } from '@/sections/site-header/site-header';
import '../globals.css';

// Only the languages listed in src/lib/i18n.ts exist: any other segment is not built.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// The page may extend under a notch; the grid keeps content inside the safe area (decision 0010).
export const viewport: Viewport = { viewportFit: 'cover' };

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { site, article } = getDictionary(lang);
  // A page's title is followed by the name: "Projets · Abdellah Jebar"; the home page has the name alone.
  // Every page announces its language's feed, so a feed reader finds it from any address (0024).
  return {
    title: { default: site.name, template: `%s · ${site.name}` },
    description: site.description,
    alternates: {
      types: { 'application/atom+xml': [{ url: feedPath(lang), title: article.feed }] },
    },
  };
}

export default async function LanguageLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={fontVariables}>
      <body>
        <SiteHeader locale={lang} />
        {children}
        <SiteFooter locale={lang} />
      </body>
    </html>
  );
}
