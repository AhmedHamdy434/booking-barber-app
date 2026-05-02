export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeFonts {
  regular: string;
  bold: string;
}

export interface ThemeColors {
  primary: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  destructive: string;
  card: string;
  success: string;
  white: string;
  error: string;
  textMuted: string;
  cardLight: string;
}

export const FONTS = {
  ar: {
    regular: 'Cairo_400Regular',
    bold: 'Cairo_700Bold',
  },
  en: {
    regular: 'Inter_400Regular',
    bold: 'Inter_700Bold',
  },
};

export const lightTheme: ThemeColors = {
  primary: '#c5a059',
  background: '#fafafa',
  surface: '#ffffff',
  text: '#1a1a1a',
  muted: '#737373',
  border: '#e5e5e5',
  destructive: '#ef4444',
  card: '#f5f5f5',
  success: '#10b981',
  white: '#ffffff',
  error: '#ef4444',
  textMuted: '#737373',
  cardLight: '#f5f5f5',
};

export const darkTheme: ThemeColors = {
  primary: '#d4af37',
  background: '#0a0a0a',
  surface: '#141414',
  text: '#e5e5e5',
  muted: '#a3a3a3',
  border: '#262626',
  destructive: '#ef4444',
  card: '#171717',
  success: '#10b981',
  white: '#ffffff',
  error: '#ef4444',
  textMuted: '#a3a3a3',
  cardLight: '#1c1c1c',
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 20,
  full: 9999,
};

// DEPRECATED: Use useTheme() hook for dynamic theme colors.
// Defaulting to lightTheme to avoid black background issues in light mode.
export const COLORS = lightTheme;
