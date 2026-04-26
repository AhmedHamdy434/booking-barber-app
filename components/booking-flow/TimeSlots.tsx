import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface TimeSlotsProps {
  slots: string[];
  occupiedSlots: string[];
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  isLoading: boolean;
}

export const TimeSlots = ({ slots, occupiedSlots, selectedTime, onTimeSelect, isLoading }: TimeSlotsProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  if (isLoading) {
    return <ActivityIndicator color={COLORS.primary} style={styles.loader} />;
  }

  if (slots.length === 0) {
    return (
      <Card style={styles.emptyCard}>
        <Text style={styles.emptyText}>{t('booking_flow.time_selector.no_slots_day')}</Text>
      </Card>
    );
  }

  return (
    <View style={[styles.slotsGrid, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
      {slots.map((slot, i) => {
        const isOccupied = occupiedSlots.includes(slot);
        const isSelected = selectedTime === slot;
        
        return (
          <TouchableOpacity
            key={i}
            disabled={isOccupied}
            onPress={() => onTimeSelect(slot)}
            style={[
              styles.slotItem,
              isSelected ? styles.slotSelected : (isOccupied ? styles.slotOccupied : styles.slotDefault)
            ]}
          >
            <Text style={[styles.slotText, isSelected ? styles.textWhite : (isOccupied ? styles.textMuted : styles.textDefault)]}>
              {slot}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  loader: {
    marginVertical: 32,
  },
  slotsGrid: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  slotItem: {
    width: '31%',
    paddingVertical: 16,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  slotDefault: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
  },
  slotSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  slotOccupied: {
    backgroundColor: COLORS.card,
    borderColor: 'transparent',
    opacity: 0.3,
  },
  slotText: {
    fontWeight: 'bold',
  },
  textWhite: { color: '#fff' },
  textMuted: { color: COLORS.textMuted },
  textDefault: { color: COLORS.text },
  emptyCard: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
