import { cx } from '../utils';
import styles from './ImageSlot.module.css';

export interface ImageSlotProps {
  /** Image URL. When missing, a labelled placeholder holds the slot. */
  src?: string | null;
  alt: string;
  /** The named slot the API can swap, e.g. cover or page-3. */
  slotName: string;
  fit?: 'cover' | 'contain';
  className?: string;
}

/** A named image slot. Every picture in the product sits in one, so any image can be swapped by slot. */
export const ImageSlot = ({ src, alt, slotName, fit = 'cover', className }: ImageSlotProps) => (
  <div className={cx(styles.slot, className)} data-slot={slotName} data-fit={fit}>
    {src ? (
      <img className={styles.image} src={src} alt={alt} loading="lazy" decoding="async" />
    ) : (
      <div className={styles.placeholder} role="img" aria-label={`${alt} (image to come)`}>
        <span className={styles.slotName}>slot: {slotName}</span>
        <span className={styles.caption}>{alt}</span>
      </div>
    )}
  </div>
);
