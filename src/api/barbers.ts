import { supabase } from '../lib/supabase';
import { Barber, BarberAvailability } from '../types';

export const barbersApi = {
  async fetchBarbers(): Promise<Barber[]> {
    const { data, error } = await supabase
      .from('barbers')
      .select('*')
      .eq('is_active', true)
      .order('name');
    if (error) throw error;
    return data || [];
  },

  async fetchBarberAvailability(barberId: string): Promise<BarberAvailability[]> {
    const { data, error } = await supabase
      .from('barber_availability')
      .select('*')
      .eq('barber_id', barberId);
    if (error) throw error;
    return data || [];
  },
};
