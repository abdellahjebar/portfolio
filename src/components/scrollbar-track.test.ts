import { thumbBesideFooter } from './scrollbar-track';

describe('thumbBesideFooter', () => {
  it('is 0 while no footer shows', () => {
    expect(thumbBesideFooter({ viewport: 800, pageHeight: 3200, scrolled: 0, shown: 0 })).toBe(0);
  });

  it('is 0 while the thumb is still above the footer', () => {
    // Thumb 200 px long at the top; the footer shows over the last 100 px.
    expect(thumbBesideFooter({ viewport: 800, pageHeight: 3200, scrolled: 1000, shown: 100 })).toBe(
      0,
    );
  });

  it('covers the part of the thumb beside the footer, inside its 2 px border', () => {
    // At the bottom the thumb ends at the bottom edge: 200 px long, the footer shows over 120 px.
    expect(thumbBesideFooter({ viewport: 800, pageHeight: 3200, scrolled: 2400, shown: 120 })).toBe(
      118,
    );
  });

  it('never exceeds the thumb, even when the footer is taller', () => {
    expect(thumbBesideFooter({ viewport: 800, pageHeight: 3200, scrolled: 2400, shown: 500 })).toBe(
      196,
    );
  });

  it('keeps the thumb at least 48 px long on a very long page', () => {
    expect(
      thumbBesideFooter({ viewport: 800, pageHeight: 100_000, scrolled: 99_200, shown: 500 }),
    ).toBe(44);
  });

  it('is 0 on a page that does not scroll', () => {
    expect(thumbBesideFooter({ viewport: 800, pageHeight: 800, scrolled: 0, shown: 0 })).toBe(0);
  });
});
