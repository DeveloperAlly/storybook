import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AppThemeProvider, useAppTheme } from './AppThemeProvider';
import { ThemeScope } from './ThemeScope';
import { appThemes, bookThemes } from './themes';
import { appTokens, bookTokens, cssVarName } from './tokens';

const Probe = () => <p>words</p>;

const readVar = (element: HTMLElement, name: string) => getComputedStyle(element).getPropertyValue(name).trim();

describe('theme swap', () => {
  it('changing the book theme changes computed tokens while the component stays the same', () => {
    const [first, second] = bookThemes;
    if (!first || !second) throw new Error('need two book themes');
    const { rerender } = render(
      <ThemeScope set={bookTokens} theme={first}>
        <Probe />
      </ThemeScope>,
    );
    const scope = screen.getByTestId('theme-scope-book');
    const paper = cssVarName(bookTokens, 'color-paper');
    const font = cssVarName(bookTokens, 'font-title');
    expect(readVar(scope, paper)).toBe(first.values['color-paper']);
    rerender(
      <ThemeScope set={bookTokens} theme={second}>
        <Probe />
      </ThemeScope>,
    );
    expect(readVar(scope, paper)).toBe(second.values['color-paper']);
    expect(readVar(scope, paper)).not.toBe(first.values['color-paper']);
    expect(readVar(scope, font)).toBe(second.values['font-title']);
  });

  it('the app theme uses the same mechanism on its target element', async () => {
    const target = document.createElement('div');
    document.body.append(target);
    const Switch = () => {
      const { setThemeId } = useAppTheme();
      return (
        <button
          type="button"
          onClick={() => {
            setThemeId('app-dark');
          }}
        >
          dark
        </button>
      );
    };
    render(
      <AppThemeProvider target={target}>
        <Switch />
      </AppThemeProvider>,
    );
    const bg = cssVarName(appTokens, 'color-bg');
    expect(readVar(target, bg)).toBe(appThemes[0]?.values['color-bg']);
    await userEvent.click(screen.getByRole('button'));
    expect(readVar(target, bg)).toBe(appThemes[1]?.values['color-bg']);
    target.remove();
  });
});

const cssFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return cssFiles(path);
    return path.endsWith('.css') ? [path] : [];
  });

describe('tokens', () => {
  it('every token a stylesheet references is defined in a token set', () => {
    const known = new Set([...appTokens.names.map((n) => cssVarName(appTokens, n)), ...bookTokens.names.map((n) => cssVarName(bookTokens, n))]);
    const missing = cssFiles(join(process.cwd(), 'src')).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/var\((--(?:sb|book)-[a-z0-9-]+)/g)]
        .map((match) => match[1] ?? '')
        .filter((name) => !known.has(name))
        .map((name) => `${file}: ${name}`),
    );
    expect(missing).toEqual([]);
  });

  it('every theme gives a value for every token in its set', () => {
    for (const theme of appThemes) expect(Object.keys(theme.values).sort()).toEqual([...appTokens.names].sort());
    for (const theme of bookThemes) expect(Object.keys(theme.values).sort()).toEqual([...bookTokens.names].sort());
  });
});
