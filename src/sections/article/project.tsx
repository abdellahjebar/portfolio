// A project (decision 0026), in the article layout: its facts in the left margin, in place of the date and subjects.
// Year, Role, Stack, Links, each a label with its value below; Role and Links only when written.
import type { ReactNode } from 'react';
import { getDictionary } from '@/content/dictionaries';
import type { Project as ProjectData } from '@/content/projects';
import type { Locale } from '@/lib/i18n';
import { projectPath } from '@/lib/routes';
import styles from './article.module.css';
import { Longform } from './longform';

type Props = {
  locale: Locale;
  project: ProjectData;
  previous?: ProjectData | undefined;
  next?: ProjectData | undefined;
  children: ReactNode;
};

export function Project({ locale, project, previous, next, children }: Props) {
  const { title, date, role, stack, links } = project.frontmatter;
  const texts = getDictionary(locale);
  const words = texts.project;
  const linkList: { href: string; label: string }[] = [];
  if (links?.repository) linkList.push({ href: links.repository, label: words.repository });
  if (links?.site) linkList.push({ href: links.site, label: words.site });
  return (
    <Longform
      title={title}
      cover={project.cover}
      margin={
        <dl className={`${styles.meta} ${styles.facts}`}>
          <div>
            <dt>{words.year}</dt>
            <dd>
              <time dateTime={date}>{date.slice(0, 4)}</time>
            </dd>
          </div>
          {role ? (
            <div>
              <dt>{words.role}</dt>
              <dd>{role}</dd>
            </div>
          ) : null}
          <div>
            <dt>{words.stack}</dt>
            <dd>{stack.join(' · ')}</dd>
          </div>
          {linkList.length > 0 ? (
            <div>
              <dt>{words.links}</dt>
              <dd className={styles.links}>
                {linkList.map(({ href, label }) => (
                  <a key={href} href={href}>
                    {label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      }
      around={{
        label: words.around,
        previous: previous && {
          href: projectPath(locale, previous.frontmatter.slug),
          label: texts.article.previous,
        },
        next: next && {
          href: projectPath(locale, next.frontmatter.slug),
          label: texts.article.next,
        },
      }}
    >
      {children}
    </Longform>
  );
}
