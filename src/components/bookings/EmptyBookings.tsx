import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertCircle, Calendar } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../common/ThemeProvider';

interface EmptyBookingsProps {
  activeTab: 'upcoming' | 'past';
}

export const EmptyBookings = ({ activeTab }: EmptyBookingsProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const navigation = useNavigation<any>();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.emptyContainer}>
      <AlertCircle size={48} color={COLORS.border} style={themedStyles.mb16} />
      <Text style={themedStyles.emptyTitle}>
        {activeTab === 'upcoming' 
          ? t('bookings.empty.upcoming_title') 
          : t('bookings.empty.past_title')}
      </Text>
      {activeTab === 'upcoming' && (
        <>
          <Text style={themedStyles.emptySubtitle}>
            {t('bookings.empty.subtitle')}
          </Text>
          <Button 
            title={t('bookings.empty.book_first')} 
            variant="outline" 
            size="sm"
            style={themedStyles.mt24}
            onPress={() => navigation.navigate('BookingFlow')}
            icon={<Calendar size={18} color={COLORS.primary} />}
          />
        </>
      )}
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  emptyContainer: {
    marginTop: 48,
    alignItems: 'center',
  },
  emptyTitle: {
    color: COLORS.textMuted,
    fontSize: 18,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 48,
  },
  mb16: { marginBottom: 16 },
  mt24: { marginTop: 24, width: 'auto', paddingHorizontal: 24 },
});
