// How every page opens (decision 0021): its title at the "title" size, then its content in a narrow column on the
// page grid of 0010. Each page gives its own content; an empty page (0032) gives none, and only its title is drawn.
import type { ReactNode } from 'react';
import styles from './page-opening.module.css';

export function PageOpening({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={styles.opening}>
      <h1 className={styles.title}>{title}</h1>
      {children === undefined ? null : <div className={styles.column}>{children}</div>}
    </div>
  );
}
