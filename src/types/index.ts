export type UserRole = 'admin' | 'customer';

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
}

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  description?: string;
}

export interface Barber {
  id: string;
  name: string;
  is_active: boolean;
}

export interface BarberAvailability {
  id: string;
  barber_id: string;
  day_of_week: number; // 0-6
  start_time: string; // HH:MM:SS
  end_time: string; // HH:MM:SS
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  user_id: string;
  service_id: string;
  barber_id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  status: BookingStatus;
  created_at: string;
  // Joined fields
  services?: Service;
  barbers?: Barber;
  profiles?: Profile;
}

export interface CreateBookingData {
  service_id: string;
  barber_id: string;
  date: string;
  time: string;
}
