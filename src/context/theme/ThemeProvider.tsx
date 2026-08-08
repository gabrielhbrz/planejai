import { useEffect, useState, type PropsWithChildren } from 'react';
import { ThemeContext, type Theme } from './ThemeContext.tsx';

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>(() => {
    const localStorageTheme = localStorage.getItem('theme') as Theme | null;

    if (localStorageTheme) {
      return localStorageTheme;
    }

    const SystemPrefersDark = window.matchMedia('(prefers.color-scheme: dark)').matches;

    return SystemPrefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
