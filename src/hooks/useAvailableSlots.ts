import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { bookingsApi } from '../api/bookings';
import { barbersApi } from '../api/barbers';
import { bookingUtils } from '../utils/bookingUtils';
import { format } from 'date-fns';

interface UseAvailableSlotsProps {
  barberId: string;
  date: string;
  serviceDuration: number;
}

export const useAvailableSlots = ({ barberId, date, serviceDuration }: UseAvailableSlotsProps) => {
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [occupiedRanges, setOccupiedRanges] = useState<any[]>([]);
  const [workingHours, setWorkingHours] = useState<{start: string, end: string} | null>(null);

  // 1. Fetch existing bookings for this barber and date
  const { data: existingBookings, isLoading: loadingBookings } = useQuery({
    queryKey: ['bookings', date, barberId],
    queryFn: () => bookingsApi.fetchBookingsByDateAndBarber(date, barberId),
    enabled: !!barberId && !!date,
  });

  // 2. Fetch barber availability hours
  const { data: availability, isLoading: loadingAvailability } = useQuery({
    queryKey: ['availability', barberId],
    queryFn: () => barbersApi.fetchBarberAvailability(barberId),
    enabled: !!barberId,
  });

  useEffect(() => {
    if (!existingBookings || !availability || !date) return;

    // Get availability for the selected day of the week
    const dayOfWeek = new Date(date).getDay();
    const daySchedule = availability.find((a) => a.day_of_week === dayOfWeek);

    if (!daySchedule) {
      setAvailableSlots([]);
      setWorkingHours(null);
      setOccupiedRanges([]);
      return;
    }

    setWorkingHours({
      start: daySchedule.start_time.slice(0, 5),
      end: daySchedule.end_time.slice(0, 5)
    });

    // Get occupied ranges for display
    setOccupiedRanges(bookingUtils.getOccupiedRanges(existingBookings));

    // 3. Generate all potential slots
    const potentialSlots = bookingUtils.generateSlots(
      daySchedule.start_time,
      daySchedule.end_time,
      15 // 15-minute intervals for more precision
    );

    // 4. Filter out overlapping slots
    const filtered = potentialSlots.filter((slot) => 
      bookingUtils.isSlotAvailable(slot, serviceDuration, existingBookings)
    );

    setAvailableSlots(filtered);
  }, [existingBookings, availability, date, serviceDuration]);

  return {
    availableSlots,
    occupiedRanges,
    workingHours,
    isLoading: loadingBookings || loadingAvailability,
  };
};
