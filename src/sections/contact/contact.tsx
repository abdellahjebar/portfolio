// The Contact page (decision 0021): one sentence, then the contact links. The address's HTML is built here, at build
// time, so it reaches the browser only as entities.
import { ContactLinks } from '@/components/contact-links';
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
      <ContactLinks
        emailHtml={emailLink}
        github={contact.github}
        linkedin={contact.linkedin}
        x={contact.x}
        cv={contact.cv[locale]}
      />
    </>
  );
}
