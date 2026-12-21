import type { Story } from '@ladle/react';
import { sampleBook } from '../../mocks/fixtures/sampleBook';
import { bookThemes } from '../../theme';
import { Book } from './Book';

export const SampleInEveryTheme: Story = () => (
  <>
    {bookThemes.map((theme) => (
      <Book key={theme.id} book={sampleBook} themeId={theme.id} />
    ))}
  </>
);
