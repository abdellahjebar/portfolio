// The list of Projects (decision 0027): every project of a language, newest first, with its opening picture, a label
// with the year and the tools, the title as a link and the summary. Two per row in columns 3 to 10 from 80 rem.
/* eslint-disable @next/next/no-img-element */
import { getDictionary } from '@/content/dictionaries';
import { getProjects } from '@/content/projects';
import type { Locale } from '@/lib/i18n';
import { projectPath } from '@/lib/routes';
import styles from './project-list.module.css';

export async function ProjectList({ locale }: { locale: Locale }) {
  const projects = await getProjects(locale);
  return (
    <section className={styles.list} aria-label={getDictionary(locale).lists.projects}>
      <ul>
        {projects.map(({ id, frontmatter, cover }) => (
          <li key={id}>
            {/* The picture repeats the title under it: hidden from screen readers. */}
            <img
              src={cover.image.src}
              width={cover.image.width}
              height={cover.image.height}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.picture}
            />
            <p className={styles.label}>
              <time dateTime={frontmatter.date}>{frontmatter.date.slice(0, 4)}</time> ·{' '}
              {frontmatter.stack.join(' · ')}
            </p>
            <a href={projectPath(locale, frontmatter.slug)} className={styles.title}>
              {frontmatter.title}
            </a>
            <p className={styles.summary}>{frontmatter.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
