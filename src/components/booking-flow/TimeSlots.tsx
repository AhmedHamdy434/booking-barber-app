import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { BORDER_RADIUS } from '../../constants/theme';
import { useTheme } from '../common/ThemeProvider';

interface TimeSlotsProps {
  slots: string[];
  occupiedSlots: string[];
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  isLoading: boolean;
}

export const TimeSlots = ({ slots, occupiedSlots, selectedTime, onTimeSelect, isLoading }: TimeSlotsProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  if (isLoading) {
    return <ActivityIndicator color={COLORS.primary} style={themedStyles.loader} />;
  }

  if (slots.length === 0) {
    return (
      <Card style={themedStyles.emptyCard}>
        <Text style={themedStyles.emptyText}>{t('booking_flow.time_selector.no_slots_day')}</Text>
      </Card>
    );
  }

  return (
    <View style={themedStyles.slotsGrid}>
      {slots.map((slot, i) => {
        const isOccupied = occupiedSlots.includes(slot);
        const isSelected = selectedTime === slot;
        
        return (
          <TouchableOpacity
            key={i}
            disabled={isOccupied}
            onPress={() => onTimeSelect(slot)}
            style={[
              themedStyles.slotItem,
              isSelected ? themedStyles.slotSelected : (isOccupied ? themedStyles.slotOccupied : themedStyles.slotDefault)
            ]}
          >
            <Text style={[themedStyles.slotText, isSelected ? themedStyles.textWhite : (isOccupied ? themedStyles.textMuted : themedStyles.textDefault)]}>
              {slot}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};


const getThemedStyles = (COLORS: any) => StyleSheet.create({
  loader: {
    marginVertical: 32,
  },
  slotsGrid: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    flexDirection: 'row',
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
