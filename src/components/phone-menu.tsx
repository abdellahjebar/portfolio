'use client';

// The menu of the header on phones (decision 0022). A <details> element: MENU is its summary, so the menu opens and
// closes without a script, and the page behind stops scrolling through CSS alone. This script adds only what HTML
// cannot: the page behind out of reach (inert), Escape, the panel placed under the header, and closing the menu
// when the chosen page is there or the window becomes wide.
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

export function PhoneMenu({
  label,
  className,
  summaryClassName,
  panelClassName,
  children,
}: {
  label: string;
  className?: string | undefined;
  summaryClassName?: string | undefined;
  panelClassName?: string | undefined;
  children: ReactNode;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  // The new page closes the menu, before the browser paints it: the old page is never seen in between.
  useLayoutEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const details = menu.current;
    if (!details) return;
    const summary = details.querySelector('summary');
    const panel = details.querySelector<HTMLElement>(':scope > summary + *');
    const wide = matchMedia('(width >= 40rem)');

    // The panel starts at the foot of the header, whatever its height (the row wraps at large text sizes).
    const place = () => {
      const header = details.closest('header');
      if (panel && header) panel.style.top = `${header.getBoundingClientRect().bottom}px`;
    };
    // While open, the page behind is out of reach for the keyboard and screen readers.
    const sync = () => {
      for (const part of document.querySelectorAll('main, body > footer')) {
        (part as HTMLElement).inert = details.open;
      }
      if (details.open) place();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !details.open) return;
      details.open = false;
      summary?.focus();
    };
    // Choosing the page being read closes the menu at once. Any other page takes a moment to come: the menu stays
    // over the old one until then.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link?.origin === location.origin && link.pathname === location.pathname)
        details.open = false;
    };
    const onWide = () => {
      if (wide.matches) details.open = false;
    };
    const onResize = () => {
      if (details.open) place();
    };

    details.addEventListener('toggle', sync);
    details.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    window.addEventListener('resize', onResize);
    return () => {
      details.removeEventListener('toggle', sync);
      details.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <details ref={menu} className={className}>
      <summary className={summaryClassName}>{label}</summary>
      <div className={panelClassName}>{children}</div>
    </details>
  );
}
