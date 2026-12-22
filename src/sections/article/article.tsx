// An article (decision 0023, D1), in the layout it shares with projects: the date and subjects in the left margin.
import type { ReactNode } from 'react';
import type { Article as ArticleData } from '@/content/articles';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { articlePath } from '@/lib/routes';
import styles from './article.module.css';
import { Longform } from './longform';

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
    <Longform
      title={title}
      cover={article.cover}
      margin={
        <p className={styles.meta}>
          <time dateTime={date}>{day.format(new Date(`${date}T00:00:00Z`))}</time>
          <span className={styles.subjects} aria-label={words.subjects}>
            {subjects.join(' · ')}
          </span>
        </p>
      }
      around={{
        label: words.around,
        previous: previous && {
          href: articlePath(locale, previous.frontmatter.slug),
          label: words.previous,
        },
        next: next && { href: articlePath(locale, next.frontmatter.slug), label: words.next },
      }}
    >
      {children}
    </Longform>
  );
}
