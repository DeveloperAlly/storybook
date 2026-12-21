import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { applyTokens } from './applyTokens';
import { findAppTheme } from './themes';
import { appTokens, type AppTheme } from './tokens';

interface AppThemeContextValue {
  theme: AppTheme;
  setThemeId: (id: string) => void;
}

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

interface AppThemeProviderProps {
  initialThemeId?: string;
  /** Element that receives the app tokens. Defaults to <html>. */
  target?: HTMLElement;
  children: ReactNode;
}

export const AppThemeProvider = ({ initialThemeId, target, children }: AppThemeProviderProps) => {
  const [themeId, setThemeId] = useState(initialThemeId);
  const theme = findAppTheme(themeId);
  useLayoutEffect(() => {
    applyTokens(target ?? document.documentElement, appTokens, theme);
  }, [target, theme]);
  const value = useMemo(() => ({ theme, setThemeId }), [theme]);
  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
};

export const useAppTheme = (): AppThemeContextValue => {
  const value = useContext(AppThemeContext);
  if (!value) throw new Error('useAppTheme must be used inside AppThemeProvider');
  return value;
};
