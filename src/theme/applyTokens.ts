import { cssVarName, type Theme, type TokenSet } from './tokens';

/** Writes a theme's values onto an element as CSS custom properties. The one place tokens reach the DOM. */
export const applyTokens = <S extends TokenSet<string>>(element: HTMLElement, set: S, theme: Theme<S>): void => {
  const values = theme.values as Readonly<Record<string, string>>;
  for (const name of set.names) {
    const value = values[name];
    if (value !== undefined) element.style.setProperty(cssVarName(set, name), value);
  }
  element.dataset[`${set.prefix}Theme`] = theme.id;
};

/** Writes arbitrary data-driven CSS variables (e.g. a text layer position) onto an element. */
export const applyCssVars = (element: HTMLElement, vars: Readonly<Record<string, string | undefined>>): void => {
  for (const [name, value] of Object.entries(vars)) {
    if (value === undefined) element.style.removeProperty(name);
    else element.style.setProperty(name, value);
  }
};
