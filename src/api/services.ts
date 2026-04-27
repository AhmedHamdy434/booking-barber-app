import { supabase } from '../lib/supabase';
import { Service } from '../types';

export const servicesApi = {
  async fetchServices(): Promise<Service[]> {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('name');
    if (error) throw error;
    return data || [];
  },
};
