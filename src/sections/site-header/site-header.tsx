// The header of every page (decision 0017): a skip link, then one line on the grid with the name, the menu and
// FR / EN. Fixed at the top, released on short screens and in print.
import { LanguageSwitch, PageLink } from '@/components/site-nav';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import type { PageKey } from '@/lib/routes';
import styles from './site-header.module.css';

/** The four entries of the menu, at most five (0011). Colophon and Contact are in the footer. */
const menu: PageKey[] = ['projects', 'writing', 'practices', 'about'];

export function SiteHeader({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  return (
    <>
      <a className={styles.skip} href="#content">
        {texts.nav.skip}
      </a>
      <header className={styles.header}>
        <div className={styles.row}>
          <PageLink locale={locale} className={`${styles.link} ${styles.name}`}>
            {texts.site.name}
          </PageLink>
          <nav className={styles.menu} aria-label={texts.nav.label}>
            <ul>
              {menu.map((page) => (
                <li key={page}>
                  <PageLink locale={locale} page={page} className={styles.link}>
                    {texts.pages[page].title}
                  </PageLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.language}>
            <LanguageSwitch
              locale={locale}
              linkClassName={styles.link}
              separatorClassName={styles.separator}
            />
          </div>
        </div>
      </header>
    </>
  );
}
