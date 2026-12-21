import { useState } from 'react';
import { useBook, useThemes } from '../../api';
import { Select, Stack, Text } from '../../ui/primitives';
import { Book } from '../book';
import styles from './SampleBook.module.css';

export interface SampleBookProps {
  slug: string;
  themeLabel: string;
  themeHint: string;
}

/** A published sample book with a book-theme switcher, proving themes change the book without code changes. */
export const SampleBook = ({ slug, themeLabel, themeHint }: SampleBookProps) => {
  const book = useBook(slug);
  const themes = useThemes();
  const [themeId, setThemeId] = useState<string>();

  if (book.isPending) return <Text tone="muted">Loading the sample book...</Text>;
  if (book.isError) return <Text tone="muted">The sample book could not be loaded: {book.error.message}</Text>;

  const options = (themes.data ?? []).map((theme) => ({ value: theme.id, label: theme.name }));
  return (
    <Stack gap={5} className={styles.sample}>
      {options.length > 0 ? (
        <Select
          id="sample-book-theme"
          label={themeLabel}
          hint={themeHint}
          value={themeId ?? book.data.theme}
          options={options}
          onChange={setThemeId}
        />
      ) : null}
      <Book book={book.data} themeId={themeId} />
    </Stack>
  );
};
