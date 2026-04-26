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
      <View style={[styles.cardContent, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={[styles.cardLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View style={[
            styles.iconWrapper,
            isRTL ? { marginLeft: 16 } : { marginRight: 16 }
          ]}>
            <Scissors color={COLORS.primary} size={24} />
          </View>
          <View style={styles.flex1}>
            <Text style={[styles.serviceName, { textAlign: isRTL ? 'right' : 'left' }]}>
              {item.name}
            </Text>
            <Text style={[styles.serviceMeta, { textAlign: isRTL ? 'right' : 'left' }]}>
              {t('booking_flow.items.description', { duration: item.duration, price: item.price })}
            </Text>
          </View>
        </View>
        <View style={[styles.cardRight, { alignItems: isRTL ? 'flex-start' : 'flex-end' }]}>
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
  },
  cardLeft: {
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    padding: 12,
    borderRadius: BORDER_RADIUS.md,
  },
  flex1: { flex: 1 },
  serviceName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  serviceMeta: {
    color: COLORS.muted,
    fontSize: 14,
  },
  cardRight: {
  },
  price: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: 'bold',
  },
});
