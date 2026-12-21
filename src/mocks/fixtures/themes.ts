import type { Schema } from '@/api';

/** Theme registry records. Ids match the book theme files in src/theme/themes. */
export const themes: Schema<'Theme'>[] = [
  { id: 'theme_paper_v1', name: 'Paper', version: 1, fontPair: 'storybook-serif', palette: 'paper', textSize: 'medium', defaultLayout: 'full-bleed' },
  { id: 'theme_night_sky_v1', name: 'Night sky', version: 1, fontPair: 'sans', palette: 'night-sky', textSize: 'medium', defaultLayout: 'full-bleed' },
  { id: 'theme_rose_v1', name: 'Rose', version: 1, fontPair: 'handwritten', palette: 'rose', textSize: 'medium', defaultLayout: 'text-panel' },
  { id: 'theme_garden_v1', name: 'Garden', version: 1, fontPair: 'classic', palette: 'garden', textSize: 'large', defaultLayout: 'full-bleed' },
];
