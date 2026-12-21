import type { BookPage as BookPageRecord } from '../../api';
import { ImageSlot } from '../../ui/primitives';
import styles from './BookPage.module.css';
import { TextLayer } from './TextLayer';

export interface BookPageProps {
  page: BookPageRecord;
}

const imageOf = (page: BookPageRecord) => (
  <ImageSlot className={styles.image} src={page.img} alt={page.alt ?? ''} slotName={page.slot} />
);

const words = (page: BookPageRecord, mode: 'overlay' | 'panel') =>
  page.text ? <TextLayer text={page.text} layer={page.textLayer} mode={mode} /> : null;

/** One page of a book.json, laid out by its layout name. Every image sits in a named slot. */
export const BookPage = ({ page }: BookPageProps) => {
  switch (page.layout) {
    case 'cover':
      return (
        <>
          {imageOf(page)}
          <div className={styles.coverTitle}>
            <p className={styles.title}>{page.title}</p>
            {page.subtitle ? <p className={styles.subtitle}>{page.subtitle}</p> : null}
          </div>
        </>
      );
    case 'dedication':
      return (
        <div className={styles.centred}>
          {page.title ? <p className={styles.caption}>{page.title}</p> : null}
          <p className={styles.dedication}>{page.text}</p>
        </div>
      );
    case 'text-panel':
      return (
        <div className={styles.panelLayout}>
          {imageOf(page)}
          {words(page, 'panel')}
        </div>
      );
    case 'end':
      return (
        <div className={styles.panelLayout}>
          {imageOf(page)}
          <div className={styles.centred}>
            <p className={styles.endTitle}>{page.title}</p>
            {page.text ? <p className={styles.caption}>{page.text}</p> : null}
          </div>
        </div>
      );
    case 'full-bleed':
    case 'spread':
      return (
        <>
          {imageOf(page)}
          {words(page, 'overlay')}
        </>
      );
  }
};
