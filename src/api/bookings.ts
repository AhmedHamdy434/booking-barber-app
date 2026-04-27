import { supabase } from '../lib/supabase';
import { Booking, CreateBookingData } from '../types';

export const bookingsApi = {
  async fetchUserBookings(userId: string): Promise<Booking[]> {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        services (*),
        barbers (*)
      `)
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .order('time', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async createBooking(userId: string, bookingData: CreateBookingData): Promise<Booking> {
    const { data, error } = await supabase
      .from('bookings')
      .insert({
        user_id: userId,
        ...bookingData,
        status: 'pending'
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async cancelBooking(bookingId: string): Promise<void> {
    const { error } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', bookingId);
    if (error) throw error;
  },

  async fetchBookingsByDateAndBarber(date: string, barberId: string): Promise<Booking[]> {
    const { data, error } = await supabase
      .from('bookings')
      .select('*, services(*)')
      .eq('date', date)
      .eq('barber_id', barberId)
      .neq('status', 'cancelled');
    if (error) throw error;
    return data || [];
  }
};
