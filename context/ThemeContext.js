
import React, { createContext, useState, useEffect } from 'react';
import { Appearance } from 'react-native';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(Appearance.getColorScheme());

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setTheme(colorScheme);
    });
    return () => subscription.remove();
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const themeColors = {
    dark: {
      background: '#0f141f',
      primary: '#171f32',
      text: '#fff',
      subtext: '#bbb',
      card: '#192a41',
      // ... other dark theme colors
    },
    light: {
      background: '#F5F7FF',
      primary: '#fff',
      text: '#000',
      subtext: '#555',
      card: '#fff',
      // ... other light theme colors
    },
  };

  const colors = themeColors[theme] || themeColors.light;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeProvider, ThemeContext };
