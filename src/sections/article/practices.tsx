// The Practices pages (decisions 0028 and 0030), in the article layout. The list page: the date of the last update
// and the history in the left margin, the introduction, the principles, the domains in order of importance, the
// reading and the dated changes. A domain page: a link back to the list, its own date and history in the margin, its
// introduction, its diagram if it has one (0029), then its practices, each with a proof or the words that say there
// is none yet.
import { Diagram } from '@/components/diagram';
import { getDictionary } from '@/content/dictionaries';
import {
  domainHistory,
  domainPath,
  getPractices,
  history,
  type Domain,
  type Practice,
} from '@/content/practices';
import type { Locale } from '@/lib/i18n';
import { pathFor } from '@/lib/routes';
import styles from './article.module.css';
import { Longform } from './longform';
import own from './practices.module.css';

function day(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

/** "3 practices", "1 pratique". */
function count(locale: Locale, n: number): string {
  const words = getDictionary(locale).practices.count;
  return `${n} ${new Intl.PluralRules(locale).select(n) === 'one' ? words.one : words.other}`;
}

function Updated({ locale, date }: { locale: Locale; date: string }) {
  return (
    <time dateTime={date}>
      {getDictionary(locale).practices.updated} {day(locale, date)}
    </time>
  );
}

function History({ locale, href }: { locale: Locale; href: string }) {
  return (
    <a className={own.link} href={href}>
      {getDictionary(locale).practices.history}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function Entry({
  number,
  practice,
  locale,
}: {
  number: number;
  practice: Practice;
  locale: Locale;
}) {
  const words = getDictionary(locale).practices;
  return (
    <article className={own.practice} id={`practice-${number}`}>
      <h2>
        <span className={own.number}>{number}</span>
        {practice.title}
      </h2>
      <p>
        <strong>{words.why}</strong> {practice.why}
      </p>
      <p>
        <strong>{words.how}</strong> {practice.how}
      </p>
      <dl className={own.facts}>
        <dt>{words.proof}</dt>
        <dd>
          {practice.proof ? (
            <a className={own.link} href={practice.proof.href}>
              {practice.proof.label}
              {practice.proof.href.startsWith('https:') ? <span aria-hidden="true">↗</span> : null}
            </a>
          ) : (
            <span className={own.none}>{words.noProof}</span>
          )}
        </dd>
        {practice.source ? (
          <>
            <dt>{words.source}</dt>
            <dd>{practice.source}</dd>
          </>
        ) : null}
        <dt>{words.serves}</dt>
        <dd>
          <a
            className={own.link}
            href={`${pathFor(locale, 'practices')}#principle-${practice.serves}`}
          >
            {words.principle} {practice.serves}
          </a>
        </dd>
      </dl>
    </article>
  );
}

export function Practices({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  const words = texts.practices;
  const { page, domains } = getPractices(locale);
  return (
    <Longform
      title={texts.pages.practices.title}
      margin={
        <p className={`${styles.meta} ${own.meta}`}>
          <Updated locale={locale} date={page.updated} />
          <History locale={locale} href={history} />
        </p>
      }
      around={{ label: texts.pages.practices.title }}
    >
      <p>{page.intro}</p>
      <h2 id="principles">{words.principles}</h2>
      <ol className={own.principles}>
        {page.principles.map((principle, i) => (
          <li key={i} id={`principle-${i + 1}`}>
            <strong>{principle.statement}</strong> {principle.why}
          </li>
        ))}
      </ol>
      <section className={own.section} aria-labelledby="domains">
        <h2 id="domains">{words.domains}</h2>
        <ol className={own.domains}>
          {domains.map((domain) => (
            <li key={domain.file}>
              <span className={own.number}>{String(domain.number).padStart(2, '0')}</span>
              <a href={domainPath(locale, domain)} className={own.domain}>
                {domain.name}
              </a>
              <span className={own.count}>{count(locale, domain.practices.length)}</span>
              <p>{domain.description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={own.section} aria-labelledby="reading">
        <h2 id="reading">{words.reading}</h2>
        <h3 className={own.sub}>{words.shelf}</h3>
        <ul className={own.plain}>
          {page.reading.shelf.map((book) => (
            <li key={book}>{book}</li>
          ))}
        </ul>
        <h3 className={own.sub}>{words.cited}</h3>
        <ul className={own.plain}>
          {page.reading.cited.map((book) => (
            <li key={book}>{book}</li>
          ))}
        </ul>
      </section>
      <section className={own.section} aria-labelledby="changes">
        <h2 id="changes">{words.changes}</h2>
        <ul className={own.changes}>
          {page.changes.map((change) => (
            <li key={change.date}>
              <time dateTime={change.date}>{day(locale, change.date)}</time> {change.text}
            </li>
          ))}
        </ul>
      </section>
    </Longform>
  );
}

export function PracticeDomain({ locale, domain }: { locale: Locale; domain: Domain }) {
  const texts = getDictionary(locale);
  const words = texts.practices;
  const { diagram } = domain;
  return (
    <Longform
      title={domain.name}
      margin={
        <p className={`${styles.meta} ${own.meta}`}>
          <a className={own.link} href={pathFor(locale, 'practices')}>
            <span aria-hidden="true" className={own.back}>
              ←
            </span>
            {words.all}
          </a>
          <Updated locale={locale} date={domain.updated} />
          <History locale={locale} href={domainHistory(domain.file)} />
        </p>
      }
      around={{ label: texts.pages.practices.title }}
    >
      <p>{domain.intro}</p>
      {diagram ? (
        <Diagram
          id={`${domain.file}-flow`}
          title={diagram.title}
          description={diagram.description}
          steps={diagram.steps}
          accent={diagram.accent}
          back={diagram.back}
          caption={diagram.caption}
          textLabel={words.textDescription}
        />
      ) : null}
      {domain.practices.map((practice, p) => (
        <Entry key={p} number={p + 1} practice={practice} locale={locale} />
      ))}
    </Longform>
  );
}
