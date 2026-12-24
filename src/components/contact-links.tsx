// The contact line of decision 0021: the protected address, GitHub, LinkedIn, X (0035) and the CV (0038). Used by the
// Contact page. The address arrives as HTML already built from entities (src/lib/email-link.ts).
import styles from './contact-links.module.css';

type Props = { emailHtml: string; github: string; linkedin: string; x: string; cv: string };

export function ContactLinks({ emailHtml, github, linkedin, x, cv }: Props) {
  return (
    <p className={styles.links}>
      {/* The protected link: its HTML comes from the helper, never from a reader. */}
      <span className={styles.email} dangerouslySetInnerHTML={{ __html: emailHtml }} />{' '}
      <a href={github} className={styles.link} rel="me">
        GitHub
        <span aria-hidden="true">↗</span>
      </a>{' '}
      <a href={linkedin} className={styles.link} rel="me">
        LinkedIn
        <span aria-hidden="true">↗</span>
      </a>{' '}
      <a href={x} className={styles.link} rel="me">
        X<span aria-hidden="true">↗</span>
      </a>{' '}
      <a href={cv} className={styles.link} type="application/pdf">
        CV (PDF)
      </a>
    </p>
  );
}
