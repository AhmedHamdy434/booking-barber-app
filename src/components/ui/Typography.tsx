import { Text as RNText, TextProps as RNTextProps, StyleSheet, I18nManager } from 'react-native';
import { useTheme } from '@/components/common/ThemeProvider';

export interface TextProps extends RNTextProps {
  variant?: 'regular' | 'bold';
  color?: string;
  size?: number;
  align?: 'left' | 'center' | 'right' | 'auto';
}

export const Text = ({ 
  style, 
  variant = 'regular', 
  color, 
  size, 
  align = 'auto',
  children, 
  ...props 
}: TextProps) => {
  const { currentTheme, fonts } = useTheme();

const combinedStyle = StyleSheet.flatten([
    {
      fontFamily: variant === 'bold' ? fonts.bold : fonts.regular,
      color: color || currentTheme.text,
      fontSize: size || 16, 
      // textAlign: resolvedAlign,
      // Ensure text direction is correct for the current locale
      // writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
    },
    style,
  ]);

  return (
    <RNText style={combinedStyle} {...props}>
      {children}
    </RNText>
  );
};

Text.displayName = 'Text';
