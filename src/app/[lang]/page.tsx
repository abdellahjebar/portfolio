import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { Home } from '@/sections/home/home';
import { Alternates } from './alternates';

// The home page (decision 0025).
export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="content">
      <Alternates locale={lang} />
      <Home locale={lang} />
    </main>
  );
}
