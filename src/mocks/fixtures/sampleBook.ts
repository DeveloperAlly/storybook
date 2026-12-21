import { siteConfig, type BookJson, type TextStyle } from '@/api';
import sampleCoverUrl from '../assets/sample-cover.jpg';

export const SAMPLE_BOOK_SLUG = siteConfig.sampleBookSlug;

/** Words follow the book theme unless a page overrides them. */
const themeText: TextStyle = {
  font: 'theme',
  size: 'theme',
  colour: 'theme-text',
  customColour: null,
  backing: 'theme-box',
  align: 'left',
};

/**
 * A made-up couple's year, used as the Home sample. Shape is exactly the compiled book.json
 * the reader gets: cover, dedication, four story pages, end page. Words are a separate text layer.
 * The cover slot is reserved for Ally's chosen image `klein_S1_flat_M1_v2photos`:
 * replace src/mocks/assets/sample-cover.jpg with it.
 */
export const sampleBook: BookJson = {
  edition: 'ed_sample',
  version: 1,
  theme: 'theme_paper_v1',
  title: 'Our Year',
  subtitle: 'Twelve months, one small flat and a dog called Biscuit',
  pageShape: 'square',
  music: null,
  pages: [
    {
      slot: 'cover',
      layout: 'cover',
      img: sampleCoverUrl,
      alt: 'Cover illustration (reserved for klein_S1_flat_M1_v2photos)',
      title: 'Our Year',
      subtitle: 'Twelve months, one small flat and a dog called Biscuit',
    },
    {
      slot: 'dedication',
      layout: 'dedication',
      title: 'For',
      text: 'For every ordinary Tuesday that turned out to matter.',
    },
    {
      slot: 'page-1',
      layout: 'full-bleed',
      img: null,
      alt: 'Mia and Theo carrying boxes up narrow stairs while Biscuit sleeps on the top step',
      text: 'January. We moved in with forty boxes and one very unimpressed dog.',
      textLayer: { box: { x: 0.06, y: 0.06, width: 0.62, height: 0.22 }, style: themeText },
    },
    {
      slot: 'page-2',
      layout: 'text-panel',
      img: null,
      alt: 'A small tent leaning sideways in the rain, two people laughing in the doorway',
      text: 'April. Our first trip away. The tent leaned, the rain came in sideways, and we laughed until it stopped.',
      textLayer: { box: { x: 0, y: 0.75, width: 1, height: 0.25 }, style: { ...themeText, font: 'classic' } },
    },
    {
      slot: 'page-3',
      layout: 'full-bleed',
      img: null,
      alt: 'Biscuit the dog backing away from a wave on a wide windy beach',
      text: 'July. Biscuit met the sea and decided it was chasing him.',
      textLayer: {
        box: { x: 0.08, y: 0.7, width: 0.84, height: 0.2 },
        style: { ...themeText, font: 'handwritten', size: 'larger', colour: 'theme-accent', backing: 'none', align: 'centre' },
      },
    },
    {
      slot: 'page-4',
      layout: 'full-bleed',
      img: null,
      alt: 'A steamy kitchen with a slightly burnt pot of soup and two spoons',
      text: 'October. Soup season. Theo burned the first batch; Mia said it was smoky on purpose.',
      textLayer: {
        box: { x: 0.4, y: 0.06, width: 0.54, height: 0.26 },
        style: { ...themeText, colour: 'theme-accent', backing: 'solid', align: 'right' },
      },
    },
    {
      slot: 'end',
      layout: 'end',
      img: null,
      alt: 'Mia, Theo and Biscuit asleep on the couch under one blanket',
      title: 'The end (for now)',
      text: 'Made with Storybook',
    },
  ],
};
