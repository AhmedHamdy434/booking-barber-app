import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { BORDER_RADIUS } from '../../constants/theme';
import { useTheme } from '../common/ThemeProvider';

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

export const AuthHeader = ({ title, subtitle }: AuthHeaderProps) => {
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.header}>
      <View style={themedStyles.logoContainer}>
        <Scissors color={COLORS.primary} size={48} />
      </View>
      <Text style={themedStyles.title}>{title}</Text>
      <Text style={themedStyles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 48,
  },
  logoContainer: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    padding: 16,
    borderRadius: BORDER_RADIUS.full,
    marginBottom: 16,
  },
  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitle: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
  },
});
