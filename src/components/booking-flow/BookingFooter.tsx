import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { COLORS } from '../../constants/theme';

interface BookingFooterProps {
  price?: number;
  duration?: number;
  onConfirm: () => void;
  disabled: boolean;
  isLoading: boolean;
}

export const BookingFooter = ({ price, duration, onConfirm, disabled, isLoading }: BookingFooterProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <View style={styles.footer}>
      <View style={[styles.footerInfo, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={{ alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
          <Text style={styles.footerLabel}>{t('booking_flow.summary.total_price')}</Text>
          <Text style={styles.footerValue}>${price}</Text>
        </View>
        <View style={{ alignItems: isRTL ? 'flex-start' : 'flex-end' }}>
          <Text style={styles.footerLabel}>{t('booking_flow.summary.duration')}</Text>
          <Text style={styles.footerValueBold}>{duration} {t('booking_flow.summary.min')}</Text>
        </View>
      </View>
      <Button 
        title={t('booking_flow.summary.confirm')} 
        disabled={disabled}
        loading={isLoading}
        onPress={onConfirm}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    padding: 24,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerInfo: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  footerLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    textTransform: 'uppercase',
  },
  footerValue: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  footerValueBold: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
