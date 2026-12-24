// The home page (decisions 0025 and 0031): the name across the grid, a rule, the introduction in the narrow column
// with a link to Contact and what the owner is doing now, then a peek of the latest work in pictures and links to all
// projects and all writing. A Klein square sits beside the introduction from 40 rem. The peek: the project shown
// first (0026), then the two latest articles; with nothing published, no peek at all (0032). The square holds a quote
// (0033).
/* eslint-disable @next/next/no-img-element */
import { latestArticles } from '@/content/articles';
import { getDictionary } from '@/content/dictionaries';
import { featuredProject } from '@/content/projects';
import type { Locale } from '@/lib/i18n';
import { articlePath, pathFor, projectPath } from '@/lib/routes';
import styles from './home.module.css';

/** "Dec 2026", "déc. 2026": the month and year of a date written yyyy-mm-dd. */
function monthYear(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

/** "December 2026", "décembre 2026": a month written yyyy-mm. */
function month(locale: Locale, value: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}-01T00:00:00Z`));
}

export async function Home({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  const articles = await latestArticles(locale, 2);
  const project = await featuredProject(locale);
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>{texts.site.name}</h1>
      <div className={styles.rule} data-part="rule" />
      <div className={styles.intro} data-part="intro">
        <p className={styles.lead}>{texts.home.lead}</p>
        <p className={styles.text}>{texts.home.text}</p>
        <p className={styles.more}>
          <a href={pathFor(locale, 'contact')}>
            {texts.home.contact}
            <span aria-hidden="true">→</span>
          </a>
        </p>
        <section className={styles.now} aria-labelledby="now">
          <h2 id="now" className={styles.label}>
            {texts.home.now.label}
          </h2>
          <p className={styles.nowText}>
            {texts.home.now.before}
            <a href={texts.home.now.link.href} className={styles.inline}>
              {texts.home.now.link.label}
              <span aria-hidden="true">↗</span>
            </a>
            {texts.home.now.after}
          </p>
          <p className={styles.updated}>
            <time dateTime={texts.home.now.updated}>
              {texts.home.now.updatedLabel.replace(
                '{month}',
                month(locale, texts.home.now.updated),
              )}
            </time>
          </p>
        </section>
      </div>
      {/* The quote (0033) is in English on both versions; it is left out, and the square flat, when the square is too
          small to hold it. The opening mark is drawn, not read. */}
      <div className={styles.square} data-part="square">
        <figure className={styles.quote} lang="en">
          <blockquote>
            <p>
              <span className={styles.mark} aria-hidden="true">
                “
              </span>
              {texts.home.square.quote}
            </p>
          </blockquote>
          <figcaption className={styles.data}>{texts.home.square.author}</figcaption>
        </figure>
      </div>
      {project || articles.length > 0 ? (
        <section className={styles.peek} aria-labelledby="peek">
          <h2 id="peek" className={styles.label}>
            {texts.home.peek}
          </h2>
          <ul className={styles.items}>
            {project ? (
              <li className={`${styles.item} ${styles.project}`} data-kind="project">
                {/* The picture repeats the title beside it: hidden from screen readers. */}
                <img
                  src={project.cover.image.src}
                  width={project.cover.image.width}
                  height={project.cover.image.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={styles.picture}
                />
                <div className={styles.itemText}>
                  <p className={styles.label}>
                    {texts.pages.projects.title} ·{' '}
                    <time dateTime={project.frontmatter.date}>
                      {project.frontmatter.date.slice(0, 4)}
                    </time>
                  </p>
                  <a
                    href={projectPath(locale, project.frontmatter.slug)}
                    className={styles.itemTitle}
                  >
                    {project.frontmatter.title}
                  </a>
                  <p className={styles.summary}>{project.frontmatter.summary}</p>
                </div>
              </li>
            ) : null}
            {articles.map((article) => (
              <li key={article.id} className={styles.item} data-kind="article">
                {/* The picture repeats the title beside it: hidden from screen readers. */}
                {article.cover ? (
                  <img
                    src={article.cover.image.src}
                    width={article.cover.image.width}
                    height={article.cover.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={styles.picture}
                  />
                ) : (
                  <span className={styles.picture} />
                )}
                <div className={styles.itemText}>
                  <p className={styles.label}>
                    {texts.pages.writing.title} ·{' '}
                    <time dateTime={article.frontmatter.date}>
                      {monthYear(locale, article.frontmatter.date)}
                    </time>
                  </p>
                  <a
                    href={articlePath(locale, article.frontmatter.slug)}
                    className={styles.itemTitle}
                  >
                    {article.frontmatter.title}
                  </a>
                  <p className={styles.summary}>{article.frontmatter.summary}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.more}>
            <a href={pathFor(locale, 'projects')}>
              {texts.home.allProjects}
              <span aria-hidden="true">→</span>
            </a>
            <a href={pathFor(locale, 'writing')}>
              {texts.home.allWriting}
              <span aria-hidden="true">→</span>
            </a>
          </p>
        </section>
      ) : null}
    </div>
  );
}
