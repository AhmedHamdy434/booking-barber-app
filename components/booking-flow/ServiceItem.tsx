import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Scissors, ChevronRight } from 'lucide-react-native';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface ServiceItemProps {
  item: any;
  isSelected: boolean;
  onSelect: () => void;
}

export const ServiceItem = ({ item, isSelected, onSelect }: ServiceItemProps) => {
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
            <Text style={styles.serviceName}>{item.name}</Text>
            <Text style={styles.serviceMeta}>{item.duration} min • Premium service</Text>
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.price}>${item.price}</Text>
          <ChevronRight color="#404040" size={20} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    padding: 12,
    borderRadius: BORDER_RADIUS.md,
    marginRight: 16,
  },
  flex1: { flex: 1 },
  serviceName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  serviceMeta: {
    color: COLORS.textMuted,
    fontSize: 14,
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
