// An article (decision 0023, D1): the title as on every page, the opening picture across the grid, the date and
// subjects in the left margin, the text in the narrow column, the notes in the right margin, then the previous and
// next articles.
/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import type { Article as ArticleData } from '@/content/articles';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { articlePath } from '@/lib/routes';
import styles from './article.module.css';

type Props = {
  locale: Locale;
  article: ArticleData;
  previous?: ArticleData | undefined;
  next?: ArticleData | undefined;
  children: ReactNode;
};

export function Article({ locale, article, previous, next, children }: Props) {
  const { title, date, subjects } = article.frontmatter;
  const words = getDictionary(locale).article;
  const day = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <article className={styles.article}>
      <h1 className={styles.title}>{title}</h1>
      {article.cover ? (
        <figure className={styles.opening}>
          <img
            src={article.cover.image.src}
            width={article.cover.image.width}
            height={article.cover.image.height}
            alt={article.cover.alt}
            fetchPriority="high"
          />
        </figure>
      ) : null}
      <div className={styles.body}>
        <p className={styles.meta}>
          <time dateTime={date}>{day.format(new Date(`${date}T00:00:00Z`))}</time>
          <span className={styles.subjects} aria-label={words.subjects}>
            {subjects.join(' · ')}
          </span>
        </p>
        {children}
      </div>
      {previous || next ? (
        <nav className={styles.around} aria-label={words.around}>
          {previous ? (
            <a href={articlePath(locale, previous.frontmatter.slug)} rel="prev">
              ← {words.previous}
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={articlePath(locale, next.frontmatter.slug)} rel="next">
              {words.next} →
            </a>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
