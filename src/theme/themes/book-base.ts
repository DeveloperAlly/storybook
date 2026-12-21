import { fontStacks } from '../fonts';

/** Values every book theme shares unless it overrides them. Palette and font pair are set per theme. */
export const bookBase = {
  'font-storybook-serif': fontStacks.storybookSerif,
  'font-classic': fontStacks.classic,
  'font-handwritten': fontStacks.handwritten,
  'font-sans': fontStacks.sans,
  'color-white': '#ffffff',
  'color-black': '#111111',
  'font-size-title': 'clamp(1.75rem, 6cqi, 3rem)',
  'font-size-subtitle': 'clamp(0.95rem, 3cqi, 1.35rem)',
  'font-size-body': 'clamp(0.95rem, 3.6cqi, 1.35rem)',
  'font-size-smaller': 'clamp(0.8rem, 3cqi, 1.1rem)',
  'font-size-larger': 'clamp(1.1rem, 4.4cqi, 1.7rem)',
  'font-size-extra-large': 'clamp(1.35rem, 5.6cqi, 2.2rem)',
  'font-size-caption': 'clamp(0.7rem, 2.4cqi, 0.9rem)',
  'line-height-body': '1.4',
  'space-page': '6cqi',
  'space-text': '3cqi',
  'radius-page': '0.5rem',
  'radius-panel': '0.4rem',
  'shadow-page': '0 10px 30px rgb(0 0 0 / 18%)',
  'shadow-text': '0 1px 3px rgb(0 0 0 / 55%)',
  'shadow-panel': '0 4px 14px rgb(0 0 0 / 22%)',
} as const;
