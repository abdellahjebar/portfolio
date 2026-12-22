import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articleAlternates, getArticle, getArticles } from '@/content/articles';
import { getProject, getProjects, projectAlternates } from '@/content/projects';
import { isLocale, locales } from '@/lib/i18n';
import { entryPath, pageFor, pages } from '@/lib/routes';
import { Article } from '@/sections/article/article';
import { Project } from '@/sections/article/project';
import { Alternates } from '../../alternates';

// Articles live under Writing (0024): /en/writing/<slug>/ and /fr/ecrits/<slug>/. Projects live under Projects
// (0026): /en/projects/<slug>/ and /fr/projets/<slug>/. Each language has its own name.
export const dynamicParams = false;

// The full address is given here, so the other pages of [page] get no entry and no empty list.
export async function generateStaticParams() {
  const all = await Promise.all(
    locales.map(async (lang) => [
      ...(await getArticles(lang)).map((article) => ({
        lang,
        page: pages.writing[lang],
        slug: article.frontmatter.slug,
      })),
      ...(await getProjects(lang)).map((project) => ({
        lang,
        page: pages.projects[lang],
        slug: project.frontmatter.slug,
      })),
    ]),
  );
  return all.flat();
}

async function resolve(params: PageProps<'/[lang]/[page]/[slug]'>['params']) {
  const { lang, page, slug } = await params;
  if (!isLocale(lang)) notFound();
  const key = pageFor(lang, page);
  if (key === 'writing') {
    const found = await getArticle(lang, slug);
    if (found) return { kind: 'article' as const, locale: lang, ...found };
  }
  if (key === 'projects') {
    const found = await getProject(lang, slug);
    if (found) return { kind: 'project' as const, locale: lang, ...found };
  }
  notFound();
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/[page]/[slug]'>): Promise<Metadata> {
  const found = await resolve(params);
  const { frontmatter } = found.kind === 'article' ? found.article : found.project;
  return { title: frontmatter.title, description: frontmatter.summary };
}

export default async function EntryPage({ params }: PageProps<'/[lang]/[page]/[slug]'>) {
  const found = await resolve(params);
  const { locale } = found;
  if (found.kind === 'article') {
    const { article, previous, next } = found;
    const { Content } = article;
    const paths = (await articleAlternates())[
      entryPath(locale, 'writing', article.frontmatter.slug)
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
  const { project, previous, next } = found;
  const { Content } = project;
  const paths = (await projectAlternates())[
    entryPath(locale, 'projects', project.frontmatter.slug)
  ];
  return (
    <main id="content">
      {paths ? <Alternates locale={locale} paths={paths} /> : null}
      <Project locale={locale} project={project} previous={previous} next={next}>
        <Content />
      </Project>
    </main>
  );
}
