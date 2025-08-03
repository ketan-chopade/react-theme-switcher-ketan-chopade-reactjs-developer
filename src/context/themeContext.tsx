import React, { createContext, useState, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import themes from '../styles/themes';

type ThemeName = 'theme1' | 'theme2' | 'theme3';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: 'theme1',
  setTheme: () => {}
});

export const CustomThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeName>('theme1');

  useEffect(() => {
    const stored = localStorage.getItem('theme') as ThemeName;
    if (stored) setThemeState(stored);
  }, []);

  const setTheme = (name: ThemeName) => {
    localStorage.setItem('theme', name);
    setThemeState(name);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ThemeProvider theme={themes[theme]}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
