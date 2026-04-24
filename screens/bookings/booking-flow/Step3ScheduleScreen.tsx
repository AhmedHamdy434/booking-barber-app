import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { useBookingFlow } from '../../../features/bookings/BookingContext';
import { useBarberAvailability } from '../../../hooks/useBarbers';
import { useCreateBooking } from '../../../hooks/useBookings';
import { bookingsApi } from '../../../api/bookings';
import { COLORS } from '../../../constants/theme';
import { format, addDays, isSameDay, parse } from 'date-fns';
import { DatePicker } from '../../../components/booking-flow/DatePicker';
import { TimeSlots } from '../../../components/booking-flow/TimeSlots';
import { BookingFooter } from '../../../components/booking-flow/BookingFooter';

export const Step3ScheduleScreen = ({ navigation }: any) => {
  const { selectedService, selectedBarber, setDateTime, selectedDate, selectedTime, resetBooking } = useBookingFlow();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [occupiedSlots, setOccupiedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const { data: availability } = useBarberAvailability(selectedBarber?.id || '');
  const { mutate: createBooking, isPending: isSubmitting } = useCreateBooking();

  const dates = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

  useEffect(() => {
    if (selectedBarber && currentDate) {
      fetchOccupiedSlots();
    }
  }, [selectedBarber, currentDate]);

  const fetchOccupiedSlots = async () => {
    setLoadingSlots(true);
    try {
      const dateStr = format(currentDate, 'yyyy-MM-dd');
      const bookings = await bookingsApi.fetchBookingsByDateAndBarber(dateStr, selectedBarber!.id);
      const occupied = bookings.map(b => b.time.slice(0, 5));
      setOccupiedSlots(occupied);
      generateAvailableSlots();
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSlots(false);
    }
  };

  const generateAvailableSlots = () => {
    if (!availability) return;
    const dayNum = currentDate.getDay();
    const dayAvailability = availability.find(a => a.day_of_week === dayNum);
    if (!dayAvailability) {
      setAvailableSlots([]);
      return;
    }
    const slots: string[] = [];
    const start = parse(dayAvailability.start_time, 'HH:mm:ss', new Date());
    const end = parse(dayAvailability.end_time, 'HH:mm:ss', new Date());
    let current = start;
    while (current < end) {
      slots.push(format(current, 'HH:mm'));
      current = new Date(current.getTime() + 30 * 60000);
    }
    setAvailableSlots(slots);
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;
    createBooking({
      service_id: selectedService!.id,
      barber_id: selectedBarber!.id,
      date: selectedDate,
      time: selectedTime,
    }, {
      onSuccess: () => {
        Alert.alert("Success", "Your booking has been confirmed!", [
          { text: "OK", onPress: () => {
            resetBooking();
            navigation.getParent()?.navigate('MainTabs', { screen: 'Bookings' });
          }}
        ]);
      },
      onError: (err: any) => {
        Alert.alert("Booking Failed", err.message);
      }
    });
  };

  const onTimeSelect = (slot: string) => {
    setDateTime(format(currentDate, 'yyyy-MM-dd'), slot);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.flex1} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.label}>Select Date</Text>
        <DatePicker 
          dates={dates} 
          selectedDate={currentDate} 
          onDateSelect={setCurrentDate} 
        />

        <Text style={styles.label}>Available Slots</Text>
        <TimeSlots 
          slots={availableSlots}
          occupiedSlots={occupiedSlots}
          selectedTime={selectedDate === format(currentDate, 'yyyy-MM-dd') ? selectedTime : null}
          onTimeSelect={onTimeSelect}
          isLoading={loadingSlots}
        />

        <View style={styles.spacer} />
      </ScrollView>

      <BookingFooter 
        price={selectedService?.price}
        duration={selectedService?.duration}
        onConfirm={handleConfirm}
        disabled={!selectedDate || !selectedTime}
        isLoading={isSubmitting}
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
    marginBottom: 16,
  },
  spacer: {
    height: 40,
  },
});
