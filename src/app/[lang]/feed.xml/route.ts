// The feed of a language's articles (decision 0024): /en/feed.xml and /fr/feed.xml, in Atom, written at build time.
// The full article, with its summary. Feed readers drop styles and scripts: code is plain text, pictures and links
// have full addresses, notes follow their paragraph. Each entry keeps an identifier built on the article's folder,
// so a renamed address never shows an old article as new.
import type { StaticImageData } from 'next/image';
import { createElement, type ComponentProps } from 'react';
import { getArticles } from '@/content/articles';
import { getDictionary } from '@/content/dictionaries';
import { isLocale, locales } from '@/lib/i18n';
import { articlePath } from '@/lib/routes';
import { siteOrigin } from '@/lib/site';
import { uuidV5 } from '@/lib/uuid';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

type FigureProps = {
  src: StaticImageData | StaticImageData[];
  alt: string | string[];
  caption?: string;
};

const feedComponents = {
  pre: (props: ComponentProps<'pre'>) => createElement('pre', props),
  Figure: ({ src, alt, caption }: FigureProps) => {
    const sources = Array.isArray(src) ? src : [src];
    const texts = Array.isArray(alt) ? alt : [alt];
    return createElement(
      'figure',
      null,
      ...sources.map((image, i) =>
        createElement('img', {
          key: image.src,
          src: `${siteOrigin}${image.src}`,
          width: image.width,
          height: image.height,
          alt: texts[i] ?? '',
        }),
      ),
      caption ? createElement('figcaption', null, caption) : null,
    );
  },
};

/** Links inside an article point to its own notes: give them the article's full address. */
const absolute = (html: string, url: string) => html.replace(/href="#/g, `href="${url}#`);

export async function GET(_request: Request, { params }: RouteContext<'/[lang]/feed.xml'>) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response('Not found', { status: 404 });
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { site, article: words } = getDictionary(lang);
  const articles = await getArticles(lang);
  const entries = articles.map((article) => {
    const url = `${siteOrigin}${articlePath(lang, article.frontmatter.slug)}`;
    const html = absolute(
      renderToStaticMarkup(createElement(article.Content, { components: feedComponents })),
      url,
    );
    return `  <entry>
    <id>urn:uuid:${uuidV5(`article:${article.id}`)}</id>
    <title>${escape(article.frontmatter.title)}</title>
    <link rel="alternate" type="text/html" href="${url}"/>
    <published>${article.frontmatter.date}T00:00:00Z</published>
    <updated>${article.frontmatter.date}T00:00:00Z</updated>
${article.frontmatter.subjects.map((subject) => `    <category term="${escape(subject)}"/>`).join('\n')}
    <summary>${escape(article.frontmatter.summary)}</summary>
    <content type="html">${escape(html)}</content>
  </entry>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}">
  <id>urn:uuid:${uuidV5(`feed:${lang}`)}</id>
  <title>${escape(words.feed)}</title>
  <author><name>${escape(site.name)}</name></author>
  <icon>${siteOrigin}/apple-touch-icon.png</icon>
  <link rel="self" type="application/atom+xml" href="${siteOrigin}/${lang}/feed.xml"/>
  <link rel="alternate" type="text/html" href="${siteOrigin}/${lang}/"/>
  <updated>${articles[0]?.frontmatter.date ?? '2026-01-01'}T00:00:00Z</updated>
${entries.join('\n')}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
