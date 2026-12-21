import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { isLocale } from '@/lib/i18n';
import { Alternates } from './alternates';

// Placeholder home page: the real content comes with the page decisions.
export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { site } = getDictionary(lang);
  return (
    <main id="content">
      <Alternates locale={lang} />
      <h1>{site.name}</h1>
    </main>
  );
}
