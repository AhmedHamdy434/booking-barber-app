import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { COLORS } from '../../constants/theme';

export const ProfileStats = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.statsContainer}>
      <Card style={[styles.statCard, styles.me8]}>
        <Text style={styles.statValue}>12</Text>
        <Text style={styles.statLabel}>{t('profile.stats.visits')}</Text>
      </Card>
      <Card style={[styles.statCard, styles.mx8]}>
        <Text style={styles.statValue}>5</Text>
        <Text style={styles.statLabel}>{t('profile.stats.reviews')}</Text>
      </Card>
      <Card style={[styles.statCard, styles.ms8]}>
        <Text style={styles.statValue}>{t('profile.stats.elite')}</Text>
        <Text style={styles.statLabel}>{t('profile.stats.tier')}</Text>
      </Card>
    </View>
  );
};


const styles = StyleSheet.create({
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
