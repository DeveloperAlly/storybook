import { fontStacks } from '../fonts';
import type { BookTheme } from '../tokens';
import { bookBase } from './book-base';

export const bookGarden: BookTheme = {
  id: 'theme_garden_v1',
  label: 'Garden',
  values: {
    ...bookBase,
    'font-title': fontStacks.classic,
    'font-body': fontStacks.sans,
    'font-size-body': 'clamp(1rem, 3.8cqi, 1.45rem)',
    'color-paper': '#eef3e6',
    'color-ink': '#22331f',
    'color-accent': '#4f7a3a',
    'color-panel': '#f7faf1',
    'color-panel-ink': '#22331f',
    'color-overlay': '#eef3e6e6',
    'color-overlay-ink': '#2f4d24',
    'color-placeholder': '#dbe5cc',
    'color-placeholder-ink': '#3f5535',
  },
};
