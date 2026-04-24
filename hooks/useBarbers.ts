import { useQuery } from '@tanstack/react-query';
import { barbersApi } from '../api/barbers';

export const useBarbers = () => {
  return useQuery({
    queryKey: ['barbers'],
    queryFn: barbersApi.fetchBarbers,
  });
};

export const useBarberAvailability = (barberId: string) => {
  return useQuery({
    queryKey: ['barber-availability', barberId],
    queryFn: () => barbersApi.fetchBarberAvailability(barberId),
    enabled: !!barberId,
  });
};
