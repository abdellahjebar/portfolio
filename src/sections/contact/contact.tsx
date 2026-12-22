// The Contact page (decision 0021): one sentence, the address, GitHub and LinkedIn. One address in the page: alone
// on its line under 40 rem, first in the Geist Mono line from 40 rem. Its HTML is built here, at build time, so the
// address reaches the browser only as entities.
import { contact } from '@/content/contact';
import { getDictionary } from '@/content/dictionaries';
import { protectedEmailLink } from '@/lib/email-link';
import type { Locale } from '@/lib/i18n';
import styles from './contact.module.css';

const emailLink = protectedEmailLink(contact.email);

export function Contact({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  return (
    <>
      <p className={styles.sentence}>{texts.contact.sentence}</p>
      <p className={styles.links}>
        {/* The protected link: its HTML comes from the helper, never from a reader. */}
        <span className={styles.email} dangerouslySetInnerHTML={{ __html: emailLink }} />{' '}
        <a href={contact.github} className={styles.link} rel="me">
          GitHub
          <span aria-hidden="true">↗</span>
        </a>{' '}
        <a href={contact.linkedin} className={styles.link} rel="me">
          LinkedIn
          <span aria-hidden="true">↗</span>
        </a>
      </p>
    </>
  );
}
