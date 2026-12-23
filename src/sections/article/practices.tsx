// The Practices page (decision 0028), in the article layout: the date of the last update and the page's history in
// the left margin, then the introduction, the principles, the diagram of the whole (0029), the practices in four
// numbered sections, the reading and the dated changes. Every practice shows its proof.
import { Diagram } from '@/components/diagram';
import { getDictionary } from '@/content/dictionaries';
import { getPractices, history, type Practice } from '@/content/practices';
import type { Locale } from '@/lib/i18n';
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

function Entry({
  number,
  practice,
  locale,
}: {
  number: string;
  practice: Practice;
  locale: Locale;
}) {
  const words = getDictionary(locale).practices;
  return (
    <article className={own.practice} id={`practice-${number.replace('.', '-')}`}>
      <h3>
        <span className={own.number}>{number}</span>
        {practice.title}
      </h3>
      <p>
        <strong>{words.why}</strong> {practice.why}
      </p>
      <p>
        <strong>{words.how}</strong> {practice.how}
      </p>
      <dl className={own.facts}>
        <dt>{words.proof}</dt>
        <dd>
          <a className={own.link} href={practice.proof.href}>
            {practice.proof.label}
            <span aria-hidden="true">↗</span>
          </a>
        </dd>
        {practice.source ? (
          <>
            <dt>{words.source}</dt>
            <dd>{practice.source}</dd>
          </>
        ) : null}
        <dt>{words.serves}</dt>
        <dd>
          {words.principle} {practice.serves}
        </dd>
      </dl>
    </article>
  );
}

export function Practices({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  const words = texts.practices;
  const page = getPractices(locale);
  const { diagram } = page;
  return (
    <Longform
      title={texts.pages.practices.title}
      margin={
        <p className={`${styles.meta} ${own.meta}`}>
          <time dateTime={page.updated}>
            {words.updated} {day(locale, page.updated)}
          </time>
          <a className={own.link} href={history}>
            {words.history}
            <span aria-hidden="true">↗</span>
          </a>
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
      <Diagram
        id="practices-flow"
        title={diagram.title}
        description={diagram.description}
        steps={diagram.steps}
        accent={diagram.accent}
        back={diagram.back}
        caption={diagram.caption}
        textLabel={words.textDescription}
      />
      {page.sections.map((section, s) => (
        <section key={section.title} className={own.section} aria-labelledby={`section-${s + 1}`}>
          <h2 id={`section-${s + 1}`}>
            <span className={own.number}>{s + 1}</span>
            {section.title}
          </h2>
          {section.practices.map((practice, p) => (
            <Entry
              key={practice.title}
              number={`${s + 1}.${p + 1}`}
              practice={practice}
              locale={locale}
            />
          ))}
        </section>
      ))}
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
