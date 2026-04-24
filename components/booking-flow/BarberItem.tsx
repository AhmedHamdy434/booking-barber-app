import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Star, ChevronRight, User } from 'lucide-react-native';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface BarberItemProps {
  item: any;
  isSelected: boolean;
  onSelect: () => void;
}

export const BarberItem = ({ item, isSelected, onSelect }: BarberItemProps) => {
  return (
    <Card 
      onPress={onSelect}
      style={[
        styles.card,
        isSelected && styles.selectedCard
      ]}
    >
      <View style={styles.cardContent}>
        <View style={styles.avatarWrapper}>
          <User color={COLORS.primary} size={32} />
        </View>
        <View style={styles.flex1}>
          <Text style={styles.barberName}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <Star color="#eab308" size={14} fill="#eab308" />
            <Text style={styles.ratingText}>4.9 (120+ reviews)</Text>
          </View>
        </View>
        <ChevronRight color="#404040" size={20} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: COLORS.primary,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.cardLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 2,
    borderColor: 'rgba(14, 165, 233, 0.2)',
  },
  flex1: { flex: 1 },
  barberName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginLeft: 4,
  },
});
