// The footer of every page (decision 0017): a curtain. The page slides up and uncovers it, on the Klein flat. A line
// naming the person, the fonts and the year, two lists of links (the site's with the feed, 0027), then the name set
// across the grid. Released on
// short screens and in print. The scrollbar beside it takes its colours (0018).
import { PageLink } from '@/components/site-nav';
import { ScrollbarTrack } from '@/components/scrollbar-track';
import { contact } from '@/content/contact';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { feedPath, type PageKey } from '@/lib/routes';
import styles from './site-footer.module.css';

/** The menu of the header, repeated. */
const pagesList: PageKey[] = ['projects', 'writing', 'practices', 'about'];
/** The pages about the site itself, only linked from here. */
const siteList: PageKey[] = ['colophon', 'contact'];

/** The year of the build: the site is rebuilt at least once a year by its dependency updates. */
const year = new Date().getFullYear();

export function SiteFooter({ locale }: { locale: Locale }) {
  const texts = getDictionary(locale);
  return (
    <footer className={styles.footer} data-curtain="">
      <div className={styles.row}>
        <p className={`${styles.small} ${styles.who}`}>
          {texts.site.name}
          <br />
          {texts.footer.fonts} · {year}
        </p>
        <nav className={styles.pages} aria-labelledby="footer-pages">
          <h2 id="footer-pages" className={styles.small}>
            {texts.footer.pages}
          </h2>
          <ul>
            {pagesList.map((page) => (
              <li key={page}>
                <PageLink locale={locale} page={page} className={styles.link}>
                  {texts.pages[page].title}
                </PageLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav className={styles.site} aria-labelledby="footer-site">
          <h2 id="footer-site" className={styles.small}>
            {texts.footer.site}
          </h2>
          <ul>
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
            {/* The feed of writing (0024), offered here on every page (0027). */}
            <li>
              <a href={feedPath(locale)} className={styles.link} type="application/atom+xml">
                {texts.footer.feed}
                <span aria-hidden="true"> ↗</span>
              </a>
            </li>
          </ul>
        </nav>
        {/* Already in the header: screen readers skip it here. */}
        <p className={styles.name} aria-hidden="true">
          {texts.site.name}
        </p>
      </div>
      <ScrollbarTrack />
    </footer>
  );
}
