'use client';

// The parts of the header that depend on the page being read (decision 0017): the current menu entry and the
// link to the same page in the other language. A server layout cannot read the address (Next.js keeps layouts
// across pages), so these read it here. The address is known at build time, so the HTML is right before any script.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, type ReactNode } from 'react';
import { languageNames, locales, type Locale } from '@/lib/i18n';
import { alternatesFor, entryPath, isEntryPage, locate, pathFor, type PageKey } from '@/lib/routes';

function useHere() {
  return locate(usePathname());
}

/** A link to a page, marked as the current page when it is the one being read. */
export function PageLink({
  locale,
  page,
  className,
  children,
}: {
  locale: Locale;
  page?: PageKey;
  className?: string | undefined;
  children: ReactNode;
}) {
  const here = useHere();
  // The page being read is the current page; Writing stays marked while one of its articles is read, Projects while
  // one of its projects is, Practices while one of its domains is.
  const current = here !== undefined && here.page === page;
  const state = current ? (here.entry ? 'true' : 'page') : undefined;
  return (
    <Link href={pathFor(locale, page)} className={className} aria-current={state}>
      {children}
    </Link>
  );
}

/**
 * FR / EN: each code leads to the same page in its language, named in that language (0017). A plain link, not
 * <Link>: the other language has its own root layout and <html lang>, which a full page load always gets right.
 */
export function LanguageSwitch({
  locale,
  entries,
  linkClassName,
  separatorClassName,
}: {
  locale: Locale;
  /** Each article's, project's and domain's address in every language, keyed by each of its addresses: names are translated. */
  entries: Record<string, Record<Locale, string>>;
  linkClassName?: string | undefined;
  separatorClassName?: string | undefined;
}) {
  const here = useHere();
  const paths =
    (here?.entry && here.page && isEntryPage(here.page)
      ? entries[entryPath(here.locale, here.page, here.entry)]
      : undefined) ?? alternatesFor(here?.page);
  return locales.map((other, index) => (
    <Fragment key={other}>
      {index > 0 && (
        <span className={separatorClassName} aria-hidden="true">
          /
        </span>
      )}
      <a
        href={paths[other]}
        className={linkClassName}
        lang={other}
        hrefLang={other}
        aria-label={languageNames[other]}
        aria-current={other === locale ? 'true' : undefined}
      >
        {other.toUpperCase()}
      </a>
    </Fragment>
  ));
}
