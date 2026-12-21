import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { isLocale, type Locale } from '@/lib/i18n';
import { pageFor, pageKeys, pages } from '@/lib/routes';
import { Alternates } from '../alternates';

// Every page of the table of decision 0020, in its language's segment; no other address is built.
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return [];
  const locale: Locale = params.lang;
  return pageKeys.map((key) => ({ page: pages[key][locale] }));
}

async function resolve(params: PageProps<'/[lang]/[page]'>['params']) {
  const { lang, page } = await params;
  if (!isLocale(lang)) notFound();
  const key = pageFor(lang, page);
  if (!key) notFound();
  return { locale: lang, key, texts: getDictionary(lang) };
}

export async function generateMetadata({ params }: PageProps<'/[lang]/[page]'>): Promise<Metadata> {
  const { key, texts } = await resolve(params);
  return { title: texts.pages[key].title, description: texts.pages[key].description };
}

// Placeholder page: its title, and lorem ipsum until the content is decided.
export default async function Page({ params }: PageProps<'/[lang]/[page]'>) {
  const { locale, key, texts } = await resolve(params);
  return (
    <main id="content">
      <Alternates locale={locale} page={key} />
      <h1>{texts.pages[key].title}</h1>
      <p>{texts.placeholder}</p>
    </main>
  );
}
