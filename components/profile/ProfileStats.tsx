import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../ui/Card';
import { COLORS } from '../../constants/theme';

export const ProfileStats = () => {
  return (
    <View style={styles.statsContainer}>
      <Card style={[styles.statCard, styles.mr8]}>
        <Text style={styles.statValue}>12</Text>
        <Text style={styles.statLabel}>Visits</Text>
      </Card>
      <Card style={[styles.statCard, styles.mx8]}>
        <Text style={styles.statValue}>5</Text>
        <Text style={styles.statLabel}>Reviews</Text>
      </Card>
      <Card style={[styles.statCard, styles.ml8]}>
        <Text style={styles.statValue}>Elite</Text>
        <Text style={styles.statLabel}>Tier</Text>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 32,
    justifyContent: 'space-between',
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
  mr8: { marginRight: 8 },
  mx8: { marginHorizontal: 8 },
  ml8: { marginLeft: 8 },
});
