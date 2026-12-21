import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { applyTokens } from './applyTokens';
import type { Theme, TokenSet } from './tokens';

interface ThemeScopeProps<S extends TokenSet<string>> {
  set: S;
  theme: Theme<S>;
  className?: string;
  children: ReactNode;
}

/** Applies a theme to its own subtree. Used for book themes; the app theme uses the same applyTokens on <html>. */
export const ThemeScope = <S extends TokenSet<string>>({ set, theme, className, children }: ThemeScopeProps<S>) => {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current) applyTokens(ref.current, set, theme);
  }, [set, theme]);
  return (
    <div ref={ref} className={className} data-testid={`theme-scope-${set.prefix}`}>
      {children}
    </div>
  );
};
