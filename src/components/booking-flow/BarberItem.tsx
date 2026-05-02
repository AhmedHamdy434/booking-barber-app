import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Star, ChevronRight, User, ChevronLeft } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface BarberItemProps {
  item: any;
  isSelected: boolean;
  onSelect: () => void;
}

export const BarberItem = ({ item, isSelected, onSelect }: BarberItemProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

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
          <Text style={styles.barberName}>
            {item.name}
          </Text>
          <View style={styles.ratingRow}>
            <Star color="#eab308" size={14} fill="#eab308" />
            <Text style={styles.ratingText}>
              4.9 (120+ {t('booking_flow.items.reviews')})
            </Text>
          </View>
        </View>
        {isRTL ? (
          <ChevronLeft color="#404040" size={20} />
        ) : (
          <ChevronRight color="#404040" size={20} />
        )}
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
    alignItems: 'center',
    flexDirection: 'row',
  },
  avatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.cardLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    marginEnd: 16,
  },
  flex1: { flex: 1 },
  barberName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'auto',
  },
  ratingRow: {
    alignItems: 'center',
    marginTop: 4,
    flexDirection: 'row',
  },
  ratingText: {
    color: COLORS.muted,
    fontSize: 12,
    marginStart: 4,
    textAlign: 'auto',
  },
});
