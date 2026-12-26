import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeMode } from '../types';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return 'dark';
  });

  useEffect(() => {
    localStorage.setItem('balcad_crm_theme_glass_v2', 'dark');
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, [theme]);

  const toggleTheme = () => {
    setThemeState('dark');
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState('dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
