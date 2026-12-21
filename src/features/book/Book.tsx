import type { BookJson } from '../../api';
import { bookTokens, findBookTheme, ThemeScope } from '../../theme';
import { Pager } from '../../ui/composites';
import styles from './Book.module.css';
import { BookPage } from './BookPage';
import { positionLabel } from './pageLabel';
import { usePageTurn } from './usePageTurn';

export interface BookProps {
  book: BookJson;
  /** Overrides the edition's theme, e.g. from a theme switcher. */
  themeId?: string;
}

/**
 * Renders one edition's book.json in manual page-turn mode.
 * Home's sample book and the Preview screen both use this component.
 */
export const Book = ({ book, themeId }: BookProps) => {
  const total = book.pages.length;
  const turn = usePageTurn(total);
  const page = book.pages[turn.index] ?? book.pages[0];
  if (!page) return null;
  const label = positionLabel(page.slot, turn.index, total);
  return (
    <ThemeScope set={bookTokens} theme={findBookTheme(themeId ?? book.theme)} className={styles.book}>
      <div
        className={styles.stage}
        role="region"
        aria-roledescription="book"
        aria-label={`${book.title}. Use the arrow keys to turn pages.`}
        tabIndex={0}
        {...turn.handlers}
      >
        <article key={page.slot} className={styles.page} data-shape={book.pageShape} data-layout={page.layout} aria-label={label}>
          <BookPage page={page} />
        </article>
      </div>
      <Pager label={label} canPrev={turn.canPrev} canNext={turn.canNext} onPrev={turn.prev} onNext={turn.next} />
    </ThemeScope>
  );
};
