import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Scissors, ChevronRight, ChevronLeft } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface ServiceItemProps {
  item: any;
  isSelected: boolean;
  onSelect: () => void;
}

export const ServiceItem = ({ item, isSelected, onSelect }: ServiceItemProps) => {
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
        <View style={styles.cardLeft}>
          <View style={styles.iconWrapper}>
            <Scissors color={COLORS.primary} size={24} />
          </View>
          <View style={styles.flex1}>
            <Text style={[styles.serviceName, { textAlign: isRTL ? 'right' : 'left' }]}>
              {item.name}
            </Text>
            <Text style={styles.serviceMeta}>
              {t('booking_flow.items.description', { duration: item.duration, price: item.price })}
            </Text>
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.price}>${item.price}</Text>
          {isRTL ? (
            <ChevronLeft color="#404040" size={20} />
          ) : (
            <ChevronRight color="#404040" size={20} />
          )}
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  cardLeft: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
  },
  iconWrapper: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    padding: 12,
    borderRadius: BORDER_RADIUS.md,
    marginEnd: 16,
  },
  flex1: { flex: 1 },
  serviceName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'auto',
  },
  serviceMeta: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'auto',
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  price: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: 'bold',
  },
});
