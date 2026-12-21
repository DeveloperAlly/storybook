/**
 * Design token names. Components reference these as CSS custom properties
 * (`var(--sb-color-bg)`, `var(--book-color-paper)`); theme files supply the values.
 * The app theme and book themes use the same mechanism: a TokenSet plus a Theme.
 */

export interface TokenSet<Name extends string> {
  /** CSS custom property prefix, e.g. `sb` gives `--sb-color-bg`. */
  readonly prefix: string;
  readonly names: readonly Name[];
}

const defineTokenSet = <const Name extends string>(prefix: string, names: readonly Name[]): TokenSet<Name> => ({
  prefix,
  names,
});

export type TokenName<S> = S extends TokenSet<infer N> ? N : never;

export interface Theme<S extends TokenSet<string>> {
  readonly id: string;
  readonly label: string;
  readonly values: Readonly<Record<TokenName<S>, string>>;
}

export const cssVarName = (set: TokenSet<string>, name: string): string => `--${set.prefix}-${name}`;

/** Tokens for the app shell: screens, panels, controls. */
export const appTokens = defineTokenSet('sb', [
  'color-bg',
  'color-surface',
  'color-surface-raised',
  'color-text',
  'color-text-muted',
  'color-border',
  'color-accent',
  'color-accent-hover',
  'color-accent-text',
  'color-accent-soft',
  'color-focus',
  'color-placeholder',
  'color-placeholder-text',
  'font-body',
  'font-heading',
  'font-size-xs',
  'font-size-sm',
  'font-size-md',
  'font-size-lg',
  'font-size-xl',
  'font-size-xxl',
  'font-size-display',
  'font-weight-regular',
  'font-weight-medium',
  'font-weight-bold',
  'line-height-tight',
  'line-height-normal',
  'line-height-relaxed',
  'space-1',
  'space-2',
  'space-3',
  'space-4',
  'space-5',
  'space-6',
  'space-7',
  'space-8',
  'radius-sm',
  'radius-md',
  'radius-lg',
  'radius-pill',
  'border-thin',
  'border-thick',
  'shadow-sm',
  'shadow-md',
  'size-control',
  'size-toggle-track',
  'size-toggle-thumb',
  'size-content-max',
  'size-readable-max',
  'size-book-max',
  'size-card-min',
  'size-focus-ring',
  'motion-fast',
  'motion-normal',
  'layer-raised',
  'opacity-disabled',
  'letter-spacing-caps',
] as const);

/** Tokens for the book itself: paper, ink, fonts and text sizes of one edition. */
export const bookTokens = defineTokenSet('book', [
  'color-paper',
  'color-ink',
  'color-accent',
  'color-panel',
  'color-panel-ink',
  'color-overlay',
  'color-overlay-ink',
  'color-placeholder',
  'color-placeholder-ink',
  'color-white',
  'color-black',
  'font-title',
  'font-body',
  'font-storybook-serif',
  'font-classic',
  'font-handwritten',
  'font-sans',
  'font-size-title',
  'font-size-subtitle',
  'font-size-body',
  'font-size-smaller',
  'font-size-larger',
  'font-size-extra-large',
  'font-size-caption',
  'line-height-body',
  'space-page',
  'space-text',
  'radius-page',
  'radius-panel',
  'shadow-page',
  'shadow-text',
  'shadow-panel',
] as const);

export type AppTheme = Theme<typeof appTokens>;
export type BookTheme = Theme<typeof bookTokens>;
