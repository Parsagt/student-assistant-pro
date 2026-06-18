import { createContext, useState, useEffect, useCallback } from 'react';
import { storageService } from '../services/storageService';

export const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => storageService.getTheme());
  const [animations, setAnimations] = useState(
    () => storageService.getSettings().animations ?? true
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    storageService.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (!animations) {
      root.classList.add('no-animations');
    } else {
      root.classList.remove('no-animations');
    }
    const settings = storageService.getSettings();
    storageService.setSettings({ ...settings, animations });
  }, [animations]);

  const setTheme = useCallback((newTheme) => {
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleAnimations = useCallback(() => {
    setAnimations((prev) => !prev);
  }, []);

  const isDark = theme === 'dark';

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark,
        animations,
        setTheme,
        toggleTheme,
        toggleAnimations,
        setAnimations,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
