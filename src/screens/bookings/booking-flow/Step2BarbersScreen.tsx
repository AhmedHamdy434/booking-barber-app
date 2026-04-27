import React from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useBarbers } from '../../../hooks/useBarbers';
import { useBookingFlow } from '../../../features/bookings/BookingContext';
import { COLORS } from '../../../constants/theme';
import { BarberItem } from '../../../components/booking-flow/BarberItem';
import { StepProgressBar } from '../../../components/booking-flow/StepProgressBar';

export const Step2BarbersScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const { data: barbers, isLoading } = useBarbers();
  const { setBarber, selectedBarber } = useBookingFlow();

  const handleSelect = (barber: any) => {
    setBarber(barber);
    navigation.navigate('SelectSchedule');
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StepProgressBar currentStep={1} />
      <FlatList
        data={barbers}
        renderItem={({ item }) => (
          <BarberItem 
            item={item} 
            isSelected={selectedBarber?.id === item.id} 
            onSelect={() => handleSelect(item)} 
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={[styles.headerText, { textAlign: isRTL ? 'right' : 'left' }]}>
            {t('booking_flow.steps.barbers_header')}
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: 24,
  },
  headerText: {
    color: COLORS.textMuted,
    marginBottom: 24,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
