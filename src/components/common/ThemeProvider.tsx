import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme, LayoutAnimation } from 'react-native';
import { ThemeMode, ThemeColors, lightTheme, darkTheme } from '../../constants/theme';
import { storage } from '../../utils/storage';

interface ThemeContextType {
  mode: ThemeMode;
  currentTheme: ThemeColors;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');

  useEffect(() => {
    const loadMode = async () => {
      const savedMode = await storage.getThemeMode();
      if (savedMode) {
        setModeState(savedMode as ThemeMode);
      }
    };
    loadMode();
  }, []);

  const setMode = (newMode: ThemeMode) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setModeState(newMode);
    storage.saveThemeMode(newMode);
  };

  const resolvedTheme = mode === 'system' 
    ? (systemColorScheme === 'dark' ? darkTheme : lightTheme)
    : (mode === 'dark' ? darkTheme : lightTheme);

  return (
    <ThemeContext.Provider value={{ mode, currentTheme: resolvedTheme, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
