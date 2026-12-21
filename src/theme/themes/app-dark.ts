import type { AppTheme } from '../tokens';
import { appScale } from './app-scale';

export const appDark: AppTheme = {
  id: 'app-dark',
  label: 'Dark',
  values: {
    ...appScale,
    'color-bg': '#151515',
    'color-surface': '#1e1e1e',
    'color-surface-raised': '#262626',
    'color-text': '#efede8',
    'color-text-muted': '#b3b0a9',
    'color-border': '#3a3a3a',
    'color-accent': '#9cc1e6',
    'color-accent-hover': '#b7d3ef',
    'color-accent-text': '#10202f',
    'color-accent-soft': '#22303d',
    'color-focus': '#9cc1e6',
    'color-placeholder': '#2b2b2b',
    'color-placeholder-text': '#c4c1ba',
    'shadow-sm': '0 1px 2px rgb(0 0 0 / 40%)',
    'shadow-md': '0 6px 24px rgb(0 0 0 / 45%)',
  },
};
