import type { AppTheme, BookTheme } from '../tokens';
import { appDark } from './app-dark';
import { appLight } from './app-light';
import { bookGarden } from './book-garden';
import { bookNightSky } from './book-night-sky';
import { bookPaper } from './book-paper';
import { bookRose } from './book-rose';

export const appThemes: readonly AppTheme[] = [appLight, appDark];
export const bookThemes: readonly BookTheme[] = [bookPaper, bookNightSky, bookRose, bookGarden];

export const defaultAppTheme = appLight;
export const defaultBookTheme = bookPaper;

const byId = <T extends { id: string }>(list: readonly T[], id: string | undefined, fallback: T): T =>
  list.find((item) => item.id === id) ?? fallback;

export const findAppTheme = (id: string | undefined): AppTheme => byId(appThemes, id, defaultAppTheme);
export const findBookTheme = (id: string | undefined): BookTheme => byId(bookThemes, id, defaultBookTheme);
