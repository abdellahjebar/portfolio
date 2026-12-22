// A picture of an article (decision 0023): one of three widths, its proportions kept, a caption under it. Two
// pictures share the width with one gutter between them. Plain <img> with the file's width and height, so the page
// reserves its place and loads no script; the export has no image server (0012).
/* eslint-disable @next/next/no-img-element */
import type { StaticImageData } from 'next/image';
import styles from './figure.module.css';

export type FigureSize = 'column' | 'wide' | 'full';

type Props = {
  size: FigureSize;
  src: StaticImageData | StaticImageData[];
  alt: string | string[];
  caption?: string;
};

export function Figure({ size, src, alt, caption }: Props) {
  const sources = Array.isArray(src) ? src : [src];
  const texts = Array.isArray(alt) ? alt : [alt];
  return (
    <figure className={styles.figure} data-size={size}>
      <div className={styles.pictures} data-count={sources.length}>
        {sources.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            width={image.width}
            height={image.height}
            alt={texts[i] ?? ''}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
