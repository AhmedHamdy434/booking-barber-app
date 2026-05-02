import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { format, isSameDay } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface DatePickerProps {
  dates: Date[];
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export const DatePicker = ({ dates, selectedDate, onDateSelect }: DatePickerProps) => {
  const { i18n } = useTranslation();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
      {dates.map((date, i) => {
        const isSelected = isSameDay(date, selectedDate);
        return (
          <TouchableOpacity
            key={i}
            onPress={() => onDateSelect(date)}
            style={[
              styles.dateItem,
              isSelected ? styles.dateItemSelected : styles.dateItemDefault
            ]}
          >
            <Text style={[styles.dateDay, isSelected ? styles.textWhite80 : styles.textMuted]}>
              {format(date, 'EEE', { locale: dateLocale })}
            </Text>
            <Text style={[styles.dateNum, isSelected ? styles.textWhite : styles.textDefault]}>
              {format(date, 'd', { locale: dateLocale })}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  dateScroll: {
    marginBottom: 32,
  },
  dateItem: {
    marginEnd: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: 64,
    height: 80,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
  },
  dateItemDefault: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
  },
  dateItemSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dateDay: {
    fontSize: 12,
    textAlign: 'auto',
  },
  dateNum: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'auto',
  },
  textWhite80: { color: 'rgba(255, 255, 255, 0.8)' },
  textWhite: { color: '#fff' },
  textMuted: { color: COLORS.textMuted },
  textDefault: { color: COLORS.text },
});
