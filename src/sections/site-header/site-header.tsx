// The header of every page (decisions 0017, 0022 and 0036): a skip link, then one row of 56 px on the grid with the
// mark "aj", the menu and FR / EN. Under 40 rem the four pages go behind the word MENU. Fixed at the top, released on short
// screens and in print.
import { PhoneMenu } from '@/components/phone-menu';
import { LanguageSwitch, PageLink } from '@/components/site-nav';
import { articleAlternates } from '@/content/articles';
import { domainAlternates } from '@/content/practices';
import { projectAlternates } from '@/content/projects';
import { contact } from '@/content/contact';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { markLetters, markLettersBox as box } from '@/lib/mark';
import type { PageKey } from '@/lib/routes';
import styles from './site-header.module.css';

/** The four entries of the menu, at most five (0011). Colophon and Contact are in the footer. */
const menu: PageKey[] = ['projects', 'writing', 'practices', 'about'];
/** The pages about the site, at the foot of the phone menu. */
const siteList: PageKey[] = ['colophon', 'contact'];

export async function SiteHeader({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  const entries = {
    ...(await articleAlternates()),
    ...(await projectAlternates()),
    ...domainAlternates(),
  };
  return (
    <>
      <a className={styles.skip} href="#content">
        {texts.nav.skip}
      </a>
      <header className={styles.header}>
        <div className={styles.row}>
          {/* The mark's letters in the accent, drawn, not read; the link is named by the hidden name. */}
          <PageLink locale={locale} className={`${styles.link} ${styles.name}`}>
            <svg
              className={styles.mark}
              viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
              aria-hidden="true"
              focusable="false"
            >
              <path fill="currentColor" d={markLetters} />
            </svg>
            <span className={styles.hidden}>{texts.site.name}</span>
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
          <PhoneMenu
            label={texts.nav.menu}
            className={styles.phone}
            summaryClassName={`${styles.link} ${styles.summary}`}
            panelClassName={styles.panel}
          >
            <nav aria-label={texts.nav.label}>
              <ul className={styles.pages}>
                {menu.map((page) => (
                  <li key={page}>
                    <PageLink locale={locale} page={page} className={styles.page}>
                      {texts.pages[page].title}
                    </PageLink>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className={styles.foot}>
              {siteList.map((page) => (
                <li key={page}>
                  <PageLink locale={locale} page={page} className={styles.link}>
                    {texts.pages[page].title}
                  </PageLink>
                </li>
              ))}
              <li>
                <a href={contact.github} className={styles.link} rel="me">
                  GitHub
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            </ul>
          </PhoneMenu>
          <div className={styles.language}>
            <LanguageSwitch
              entries={entries}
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
