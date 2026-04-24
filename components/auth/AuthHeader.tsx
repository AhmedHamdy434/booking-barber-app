import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

export const AuthHeader = ({ title, subtitle }: AuthHeaderProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.logoContainer}>
        <Scissors color={COLORS.primary} size={48} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 48,
  },
  logoContainer: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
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
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
});
