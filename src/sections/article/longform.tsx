// The layout of articles and projects (decisions 0023 and 0026, D1): the title as on every page, the opening picture
// across the grid, what is known about the text in the left margin, the text in the narrow column, the notes in the
// right margin, then the previous and next entries. Articles and projects differ only by what the margin holds.
/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import type { StaticImageData } from 'next/image';
import styles from './article.module.css';

export type Around = {
  label: string;
  previous?: { href: string; label: string } | undefined;
  next?: { href: string; label: string } | undefined;
};

type Props = {
  title: string;
  cover?: { image: StaticImageData; alt: string } | undefined;
  /** What is known about the text: an article's date and subjects, a project's facts. */
  margin: ReactNode;
  around: Around;
  children: ReactNode;
};

export function Longform({ title, cover, margin, around, children }: Props) {
  const { previous, next } = around;
  return (
    <article className={styles.article}>
      <h1 className={styles.title}>{title}</h1>
      {cover ? (
        <figure className={styles.opening}>
          <img
            src={cover.image.src}
            width={cover.image.width}
            height={cover.image.height}
            alt={cover.alt}
            fetchPriority="high"
          />
        </figure>
      ) : null}
      <div className={styles.body}>
        {margin}
        {children}
      </div>
      {previous || next ? (
        <nav className={styles.around} aria-label={around.label}>
          {previous ? (
            <a href={previous.href} rel="prev">
              ← {previous.label}
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={next.href} rel="next">
              {next.label} →
            </a>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
