import type { components } from './generated/schema';

/** Any schema from openapi/storybook.yaml, by name. */
export type Schema<Name extends keyof components['schemas']> = components['schemas'][Name];

export type BookJson = Schema<'BookJson'>;
export type BookPage = Schema<'BookPage'>;
export type BookPageLayout = Schema<'BookPageLayout'>;
export type TextLayer = Schema<'TextLayer'>;
export type TextStyle = Schema<'TextStyle'>;
export type ThemeRecord = Schema<'Theme'>;
export type PageShape = Schema<'PageShape'>;
