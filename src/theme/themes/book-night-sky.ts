import { fontStacks } from '../fonts';
import type { BookTheme } from '../tokens';
import { bookBase } from './book-base';

export const bookNightSky: BookTheme = {
  id: 'theme_night_sky_v1',
  label: 'Night sky',
  values: {
    ...bookBase,
    'font-title': fontStacks.sans,
    'font-body': fontStacks.sans,
    'font-size-body': 'clamp(0.9rem, 3.3cqi, 1.25rem)',
    'color-paper': '#14213d',
    'color-ink': '#f1f4fb',
    'color-accent': '#f5c451',
    'color-panel': '#1d2d52',
    'color-panel-ink': '#f1f4fb',
    'color-overlay': '#14213de0',
    'color-overlay-ink': '#f5c451',
    'color-placeholder': '#22335c',
    'color-placeholder-ink': '#c9d3ea',
  },
};
