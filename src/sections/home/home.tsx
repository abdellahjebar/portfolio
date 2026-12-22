// The home page (decision 0025): the name across the grid, a rule, an introduction in the narrow column, a peek of
// the latest work in pictures, links to all projects and all writing, then the contact links. A Klein square sits
// beside the introduction from 40 rem. The peek: the project shown first (0026), then the two latest articles.
/* eslint-disable @next/next/no-img-element */
import { ContactLinks } from '@/components/contact-links';
import { latestArticles } from '@/content/articles';
import { contact } from '@/content/contact';
import { getDictionary } from '@/content/dictionaries';
import { featuredProject } from '@/content/projects';
import { protectedEmailLink } from '@/lib/email-link';
import type { Locale } from '@/lib/i18n';
import { articlePath, pathFor, projectPath } from '@/lib/routes';
import styles from './home.module.css';

const emailLink = protectedEmailLink(contact.email);

/** "Dec 2026", "déc. 2026": the month and year of a date written yyyy-mm-dd. */
function monthYear(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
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
      </div>
      <div className={styles.square} data-part="square">
        <p className={styles.label}>{texts.home.square.label}</p>
        <p className={styles.data}>{texts.home.square.text}</p>
      </div>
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
      <div className={styles.contacts} data-part="contacts">
        <ContactLinks emailHtml={emailLink} github={contact.github} linkedin={contact.linkedin} />
      </div>
    </div>
  );
}
