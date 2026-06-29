import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);

  // כאן נגדיר את הצבעים. אפשר להרחיב את זה לפי הצורך
  const theme = {
    isDark,
    toggleTheme,
    colors: {
      background: isDark ? '#000000' : '#FFFFFF',
      text: isDark ? '#FFFFFF' : '#000000',
      primary: '#00B8FF', // כחול של וולט
      text_muted: '#98a2b3', // אפור שנשאר קבוע
      surface: isDark ? '#1C1C1E' : '#FFFFFF',
    }
  };

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);