import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    isDark,
    toggleTheme,
    colors: {
      primary: "#00c2e8",
      primary_dark: "#0097b8",
      background: isDark ? "#000000" : "#f6f8fb",
      surface: isDark ? "#1C1C1E" : "#ffffff",
      text: isDark ? "#FFFFFF" : "#16202a",
      text_muted: isDark ? "#98a2b3" : "#667085",
      border: isDark ? "#333333" : "#e6edf2",
      danger: "#d92d20",
      success: "#12b76a",
      shadow: "#101828",
      accent: "#FF8C00"
    }
  };

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);