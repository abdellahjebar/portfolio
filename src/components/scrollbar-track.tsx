'use client';

// The scrollbar beside the curtain footer (decision 0018). The page has one scrollbar for its whole height, so CSS
// alone cannot paint part of it: this writes how much footer shows (--reveal) and how much of the thumb lies beside
// it (--thumb-on), once per frame while scrolling, and base.css paints them in the footer's colours.
import { useEffect } from 'react';

/** Chrome's thumb: in proportion to the page, 48 px at least, and a 2 px transparent border on each end. */
const MIN_THUMB = 48;
const THUMB_BORDER = 2;

/** The thumb's length and the part of it beside the footer, in px, the way Chrome draws them. */
export function thumbBesideFooter({
  viewport,
  pageHeight,
  scrolled,
  shown,
}: {
  viewport: number;
  pageHeight: number;
  scrolled: number;
  shown: number;
}): number {
  const range = pageHeight - viewport;
  const length = Math.max(MIN_THUMB, (viewport * viewport) / pageHeight);
  const top = range > 0 ? (scrolled / range) * (viewport - length) : 0;
  const beside = top + length - THUMB_BORDER - (viewport - shown);
  return Math.round(Math.max(0, Math.min(length - 2 * THUMB_BORDER, beside)));
}

export function ScrollbarTrack() {
  useEffect(() => {
    const html = document.documentElement;
    const footer = document.querySelector('[data-curtain]');
    if (!footer) return;
    // Only where the drawn scrollbar shows: not in Firefox (standard colours), not on phones (floating scrollbar),
    // not in high-contrast modes (the system's own scrollbar), not when the footer is released.
    const drawn = CSS.supports('selector(::-webkit-scrollbar)');
    const forced = matchMedia('(forced-colors: active)');

    // Chrome does not repaint a drawn scrollbar when a variable changes: rebuilding it is the only way found.
    const repaint = () => {
      const scrolled = scrollY;
      html.style.overflowY = 'hidden';
      void html.offsetHeight;
      html.style.overflowY = '';
      if (scrollY !== scrolled) scrollTo(0, scrolled);
    };

    const clear = () => {
      if (!html.style.getPropertyValue('--reveal')) return;
      html.style.removeProperty('--reveal');
      html.style.removeProperty('--thumb-on');
      repaint();
    };

    let frame = 0;
    const measure = () => {
      frame = 0;
      // main is replaced on each page; the footer stays (it is in the layout).
      const main = document.querySelector('body > main');
      const shownScrollbar = innerWidth - html.clientWidth > 0;
      if (
        !main ||
        !drawn ||
        !shownScrollbar ||
        forced.matches ||
        getComputedStyle(footer).position !== 'sticky'
      ) {
        clear();
        return;
      }
      const viewport = innerHeight;
      const shown = Math.max(0, Math.min(viewport, viewport - main.getBoundingClientRect().bottom));
      const reveal = `${Math.round(shown)}px`;
      const on = `${thumbBesideFooter({ viewport, pageHeight: html.scrollHeight, scrolled: scrollY, shown })}px`;
      if (
        html.style.getPropertyValue('--reveal') === reveal &&
        html.style.getPropertyValue('--thumb-on') === on
      )
        return;
      html.style.setProperty('--reveal', reveal);
      html.style.setProperty('--thumb-on', on);
      repaint();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    forced.addEventListener('change', schedule);
    // A new page, or text that wraps differently, changes the page's height without a scroll.
    const resized = new ResizeObserver(schedule);
    resized.observe(document.body);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      forced.removeEventListener('change', schedule);
      clear();
    };
  }, []);
  return null;
}
