import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useBookingFlow } from '../../../features/bookings/BookingContext';
import { useCreateBooking } from '../../../hooks/useBookings';
import { COLORS } from '../../../constants/theme';
import { format, addDays } from 'date-fns';
import { DatePicker } from '../../../components/booking-flow/DatePicker';
import { TimeSelector } from '../../../components/booking-flow/TimeSelector';
import { BookingFooter } from '../../../components/booking-flow/BookingFooter';
import { useAvailableSlots } from '../../../hooks/useAvailableSlots';
import { BookingConfirmModal } from '../../../components/booking-flow/BookingConfirmModal';
import { StepProgressBar } from '../../../components/booking-flow/StepProgressBar';

export const Step3ScheduleScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const { 
    selectedService, 
    selectedBarber, 
    setDateTime, 
    selectedDate, 
    selectedTime, 
    resetBooking 
  } = useBookingFlow();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [showConfirm, setShowConfirm] = useState(false);

  const { availableSlots, occupiedRanges, workingHours, isLoading: loadingSlots } = useAvailableSlots({
    barberId: selectedBarber?.id || '',
    date: format(currentDate, 'yyyy-MM-dd'),
    serviceDuration: selectedService?.duration || 30,
  });

  const { mutate: createBooking, isPending: isSubmitting } = useCreateBooking();

  const dates = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;

    createBooking({
      service_id: selectedService!.id,
      barber_id: selectedBarber!.id,
      date: selectedDate,
      time: selectedTime,
    }, {
      onSuccess: () => {
        setShowConfirm(false);
        Alert.alert(
          t('booking_flow.alerts.received_title'), 
          t('booking_flow.alerts.received_desc'),
          [{ text: t('booking_flow.alerts.ok'), onPress: () => {
            resetBooking();
            navigation.getParent()?.navigate('MainTabs', { screen: 'Bookings' });
          }}]
        );
      },
      onError: (err: any) => {
        Alert.alert(t('booking_flow.alerts.failed_title'), err.message);
      }
    });
  };

  const onTimeSelect = (slot: string) => {
    setDateTime(format(currentDate, 'yyyy-MM-dd'), slot);
  };

  return (
    <View style={styles.container}>
      <StepProgressBar currentStep={2} />
      
      <ScrollView style={styles.flex1} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>
          {t('booking_flow.steps.select_date')}
        </Text>
        <DatePicker 
          dates={dates} 
          selectedDate={currentDate} 
          onDateSelect={setCurrentDate} 
        />

        <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }, { marginTop: 24 }]}>
          {t('booking_flow.steps.select_time')}
        </Text>
        <TimeSelector 
          selectedTime={selectedDate === format(currentDate, 'yyyy-MM-dd') ? selectedTime : null}
          onTimeSelect={onTimeSelect}
          availableSlots={availableSlots}
          occupiedRanges={occupiedRanges}
          workingHours={workingHours}
          isLoading={loadingSlots}
          serviceDuration={selectedService?.duration || 30}
        />

        <View style={styles.spacer} />
      </ScrollView>

      <BookingFooter 
        price={selectedService?.price}
        duration={selectedService?.duration}
        onConfirm={() => setShowConfirm(true)}
        disabled={!selectedDate || !selectedTime}
        isLoading={false}
      />

      <BookingConfirmModal
        visible={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirm}
        service={selectedService}
        barber={selectedBarber}
        date={selectedDate || ''}
        time={selectedTime || ''}
        loading={isSubmitting}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex1: { flex: 1 },
  scrollContent: {
    padding: 24,
  },
  label: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  subLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginBottom: 16,
  },
  spacer: {
    height: 40,
  },
});
