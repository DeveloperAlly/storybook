import { fontStacks } from '../fonts';
import type { BookTheme } from '../tokens';
import { bookBase } from './book-base';

export const bookPaper: BookTheme = {
  id: 'theme_paper_v1',
  label: 'Paper',
  values: {
    ...bookBase,
    'font-title': fontStacks.storybookSerif,
    'font-body': fontStacks.storybookSerif,
    'color-paper': '#fbf7ee',
    'color-ink': '#2b2620',
    'color-accent': '#b4532a',
    'color-panel': '#fffaf0',
    'color-panel-ink': '#2b2620',
    'color-overlay': '#fbf7eee6',
    'color-overlay-ink': '#2b2620',
    'color-placeholder': '#ece4d3',
    'color-placeholder-ink': '#5e5446',
  },
};
