import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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
  return (
    <View style={styles.footer}>
      <View style={styles.footerInfo}>
        <View>
          <Text style={styles.footerLabel}>Total Price</Text>
          <Text style={styles.footerValue}>${price}</Text>
        </View>
        <View style={styles.itemsEnd}>
          <Text style={styles.footerLabel}>Duration</Text>
          <Text style={styles.footerValueBold}>{duration} min</Text>
        </View>
      </View>
      <Button 
        title="Confirm Booking" 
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
    flexDirection: 'row',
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
  itemsEnd: {
    alignItems: 'flex-end',
  },
  footerValueBold: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
