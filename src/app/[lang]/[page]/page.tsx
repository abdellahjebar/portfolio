import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticles } from '@/content/articles';
import { getDictionary } from '@/content/dictionaries';
import { getPractices } from '@/content/practices';
import { getProjects } from '@/content/projects';
import { isLocale, type Locale } from '@/lib/i18n';
import { pageFor, pageKeys, pages, type PageKey } from '@/lib/routes';
import { Practices } from '@/sections/article/practices';
import { Contact } from '@/sections/contact/contact';
import { EmptyState } from '@/sections/empty-state/empty-state';
import { PageOpening } from '@/sections/page-opening/page-opening';
import { ProjectList } from '@/sections/project-list/project-list';
import { WritingList } from '@/sections/writing-list/writing-list';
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

/** Whether a page has nothing published yet (0032). The Colophon has no content of its own until it is written. */
async function isEmpty(locale: Locale, key: PageKey): Promise<boolean> {
  switch (key) {
    case 'writing':
      return (await getArticles(locale)).length === 0;
    case 'projects':
      return (await getProjects(locale)).length === 0;
    case 'practices':
      return getPractices(locale).domains.length === 0;
    case 'colophon':
      return true;
    default:
      return false;
  }
}

// Every page opens the same way (0021). A page with nothing published shows its title, then an icon, one line and a
// link to where the work lives (0032). Contact has its content; Writing and Projects list their entries under the
// opening (0027); Practices is laid out as an article, its title and margin included, and lists its domains (0028,
// 0030); About keeps lorem ipsum until it is decided.
export default async function Page({ params }: PageProps<'/[lang]/[page]'>) {
  const { locale, key, texts } = await resolve(params);
  if (
    (key === 'writing' || key === 'projects' || key === 'practices' || key === 'colophon') &&
    (await isEmpty(locale, key))
  )
    return (
      <main id="content">
        <Alternates locale={locale} page={key} />
        <PageOpening title={texts.pages[key].title} />
        <EmptyState
          icon={key}
          line={texts.empty[key].line}
          link={texts.empty[key].link}
          label={texts.empty.label}
        />
      </main>
    );
  if (key === 'practices')
    return (
      <main id="content">
        <Alternates locale={locale} page={key} />
        <Practices locale={locale} />
      </main>
    );
  return (
    <main id="content">
      <Alternates locale={locale} page={key} />
      <PageOpening title={texts.pages[key].title}>
        {key === 'contact' ? <Contact locale={locale} /> : <p>{texts.placeholder}</p>}
      </PageOpening>
      {key === 'writing' ? <WritingList locale={locale} /> : null}
      {key === 'projects' ? <ProjectList locale={locale} /> : null}
    </main>
  );
}
