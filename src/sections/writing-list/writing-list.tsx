// The list of Writing (decision 0027): every article of a language, newest first, as text. The date in the left
// margin from 80 rem and above the title below, as on an article (0023); the title as a link, then the summary.
import { getArticles } from '@/content/articles';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { articlePath, feedPath } from '@/lib/routes';
import styles from './writing-list.module.css';

/** "Dec 21, 2026", "21 déc. 2026": a date written yyyy-mm-dd. */
function day(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

/** The link to the feed, under the opening line of Writing (0027). */
export function FeedLink({ locale }: { locale: Locale }) {
  return (
    <p className={styles.feed}>
      <a href={feedPath(locale)} type="application/atom+xml">
        {getDictionary(locale).lists.feed}
        <span aria-hidden="true">↗</span>
      </a>
    </p>
  );
}

export async function WritingList({ locale }: { locale: Locale }) {
  const articles = await getArticles(locale);
  return (
    <section className={styles.list} aria-label={getDictionary(locale).lists.articles}>
      <ol>
        {articles.map(({ id, frontmatter }) => (
          <li key={id}>
            <time dateTime={frontmatter.date}>{day(locale, frontmatter.date)}</time>
            <div className={styles.text}>
              <a href={articlePath(locale, frontmatter.slug)} className={styles.title}>
                {frontmatter.title}
              </a>
              <p className={styles.summary}>{frontmatter.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
