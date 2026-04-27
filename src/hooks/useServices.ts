import { useQuery } from '@tanstack/react-query';
import { servicesApi } from '../api/services';

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: servicesApi.fetchServices,
  });
};
