// What a page shows while nothing is published on it (decision 0032): under its title, centred, an icon, one line in
// the owner's words, then a link to where the work lives, marked ↗. The last word keeps the arrow with it.
import { Icon, type EmptyIcon } from './icons';
import styles from './empty-state.module.css';

export function EmptyState({
  icon,
  line,
  link,
  label,
}: {
  icon: EmptyIcon;
  line: string;
  link: { label: string; href: string };
  label: string;
}) {
  const words = link.label.split(' ');
  const last = words.pop() ?? '';
  return (
    <section className={styles.empty} aria-label={label} data-part="empty">
      <Icon name={icon} className={styles.icon} />
      <p>{line}</p>
      <p>
        <a href={link.href} className={styles.link}>
          {words.length > 0 ? `${words.join(' ')} ` : null}
          <span className={styles.end}>
            {last}
            <span aria-hidden="true">{'\u2009'}↗</span>
          </span>
        </a>
      </p>
    </section>
  );
}
