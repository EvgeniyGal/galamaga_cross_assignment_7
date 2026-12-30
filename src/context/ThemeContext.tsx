import React, {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react';
import {
  THEME_DARK,
  THEME_LIGHT,
  ThemeColors,
  ThemeName,
  themePalettes,
} from '../theme/colors';

export type ThemeContextValue = {
  theme: ThemeName;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};

/** Контекст теми: світла / темна палітра і функція перемикання. */
export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

type Props = {
  children: ReactNode;
};

/**
 * Провайдер глобальної теми.
 * Зберігає вибрану тему в useState і віддає палітру кольорів усім нащадкам.
 */
export function ThemeProvider({children}: Props) {
  const [theme, setTheme] = useState<ThemeName>(THEME_LIGHT);

  const toggleTheme = () => {
    setTheme(current =>
      current === THEME_LIGHT ? THEME_DARK : THEME_LIGHT,
    );
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      colors: themePalettes[theme],
      isDark: theme === THEME_DARK,
      toggleTheme,
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/**
 * Доступ до теми через useContext.
 * Кидає помилку, якщо компонент опинився поза ThemeProvider.
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return context;
}
