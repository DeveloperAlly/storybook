import type { AppTheme } from '../tokens';
import { appScale } from './app-scale';

export const appLight: AppTheme = {
  id: 'app-light',
  label: 'Light',
  values: {
    ...appScale,
    'color-bg': '#f7f6f3',
    'color-surface': '#ffffff',
    'color-surface-raised': '#ffffff',
    'color-text': '#1f1e1c',
    'color-text-muted': '#5c5a55',
    'color-border': '#d9d6cf',
    'color-accent': '#2f4f6f',
    'color-accent-hover': '#243e58',
    'color-accent-text': '#ffffff',
    'color-accent-soft': '#e4ebf2',
    'color-focus': '#3d7bbf',
    'color-placeholder': '#ebe8e1',
    'color-placeholder-text': '#57544e',
    'shadow-sm': '0 1px 2px rgb(31 30 28 / 8%)',
    'shadow-md': '0 6px 24px rgb(31 30 28 / 10%)',
  },
};
