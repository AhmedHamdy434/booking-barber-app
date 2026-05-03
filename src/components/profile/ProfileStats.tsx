import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { useTheme } from '../common/ThemeProvider';

export const ProfileStats = () => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.statsContainer}>
      <Card style={[themedStyles.statCard, themedStyles.me8]}>
        <Text style={themedStyles.statValue}>12</Text>
        <Text style={themedStyles.statLabel}>{t('profile.stats.visits')}</Text>
      </Card>
      <Card style={[themedStyles.statCard, themedStyles.mx8]}>
        <Text style={themedStyles.statValue}>5</Text>
        <Text style={themedStyles.statLabel}>{t('profile.stats.reviews')}</Text>
      </Card>
      <Card style={[themedStyles.statCard, themedStyles.ms8]}>
        <Text style={themedStyles.statValue}>{t('profile.stats.elite')}</Text>
        <Text style={themedStyles.statLabel}>{t('profile.stats.tier')}</Text>
      </Card>
    </View>
  );
};


const getThemedStyles = (COLORS: any) => StyleSheet.create({
  statsContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  statValue: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  me8: { marginEnd: 8 },
  mx8: { marginHorizontal: 8 },
  ms8: { marginStart: 8 },
});
