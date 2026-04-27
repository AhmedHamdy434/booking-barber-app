import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookingsApi } from '../api/bookings';
import { useAuth } from './useAuth';
import { CreateBookingData } from '../types';
import { isBefore, parseISO } from 'date-fns';

export const useBookings = () => {
  const { user } = useAuth();
  
  const query = useQuery({
    queryKey: ['bookings', user?.id],
    queryFn: () => bookingsApi.fetchUserBookings(user!.id),
    enabled: !!user?.id,
  });

  const upcomingBookings = query.data?.filter(b => 
    b.status !== 'cancelled' && 
    !isBefore(parseISO(`${b.date}T${b.time}`), new Date())
  ) || [];

  const pastBookings = query.data?.filter(b => 
    b.status === 'completed' || 
    b.status === 'cancelled' ||
    isBefore(parseISO(`${b.date}T${b.time}`), new Date())
  ) || [];

  return {
    ...query,
    upcomingBookings,
    pastBookings,
  };
};

export const useCreateBooking = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBookingData) => bookingsApi.createBooking(user!.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings', user?.id] });
    },
  });
};

export const useCancelBooking = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: bookingsApi.cancelBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings', user?.id] });
    },
  });
};
