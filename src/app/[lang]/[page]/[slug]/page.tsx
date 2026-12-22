import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articleAlternates, articleIds, getArticle, getArticles } from '@/content/articles';
import { isLocale, locales } from '@/lib/i18n';
import { pageFor, pages } from '@/lib/routes';
import { Article } from '@/sections/article/article';
import { Alternates } from '../../alternates';

// Articles live under Writing (0024): /en/writing/<slug>/ and /fr/ecrits/<slug>/, each language with its own name.
export const dynamicParams = false;

// The full address is given here, so the other pages of [page] get no article and no empty list.
export async function generateStaticParams() {
  articleIds();
  const all = await Promise.all(
    locales.map(async (lang) =>
      (await getArticles(lang)).map((article) => ({
        lang,
        page: pages.writing[lang],
        slug: article.frontmatter.slug,
      })),
    ),
  );
  return all.flat();
}

async function resolve(params: PageProps<'/[lang]/[page]/[slug]'>['params']) {
  const { lang, page, slug } = await params;
  if (!isLocale(lang) || pageFor(lang, page) !== 'writing') notFound();
  const found = await getArticle(lang, slug);
  if (!found) notFound();
  return { locale: lang, ...found };
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/[page]/[slug]'>): Promise<Metadata> {
  const { article } = await resolve(params);
  return { title: article.frontmatter.title, description: article.frontmatter.summary };
}

export default async function ArticlePage({ params }: PageProps<'/[lang]/[page]/[slug]'>) {
  const { locale, article, previous, next } = await resolve(params);
  const { Content } = article;
  const paths = (await articleAlternates())[
    `/${locale}/${pages.writing[locale]}/${article.frontmatter.slug}/`
  ];
  return (
    <main id="content">
      {paths ? <Alternates locale={locale} paths={paths} /> : null}
      <Article locale={locale} article={article} previous={previous} next={next}>
        <Content />
      </Article>
    </main>
  );
}
