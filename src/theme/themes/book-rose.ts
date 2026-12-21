import { fontStacks } from '../fonts';
import type { BookTheme } from '../tokens';
import { bookBase } from './book-base';

export const bookRose: BookTheme = {
  id: 'theme_rose_v1',
  label: 'Rose',
  values: {
    ...bookBase,
    'font-title': fontStacks.handwritten,
    'font-body': fontStacks.classic,
    'font-size-title': 'clamp(2rem, 7cqi, 3.4rem)',
    'color-paper': '#fdf0f1',
    'color-ink': '#4a2330',
    'color-accent': '#c2456b',
    'color-panel': '#fff7f8',
    'color-panel-ink': '#4a2330',
    'color-overlay': '#fdf0f1e6',
    'color-overlay-ink': '#8f2c4c',
    'color-placeholder': '#f3dde1',
    'color-placeholder-ink': '#6d3a49',
  },
};
