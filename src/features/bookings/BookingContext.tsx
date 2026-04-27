import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Service, Barber, CreateBookingData } from '../../types';

interface BookingContextType {
  selectedService: Service | null;
  selectedBarber: Barber | null;
  selectedDate: string | null;
  selectedTime: string | null;
  setService: (service: Service) => void;
  setBarber: (barber: Barber) => void;
  setDateTime: (date: string, time: string) => void;
  resetBooking: () => void;
  isComplete: boolean;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const setService = (service: Service) => setSelectedService(service);
  const setBarber = (barber: Barber) => setSelectedBarber(barber);
  const setDateTime = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
  };

  const resetBooking = () => {
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const isComplete = !!(selectedService && selectedBarber && selectedDate && selectedTime);

  return (
    <BookingContext.Provider
      value={{
        selectedService,
        selectedBarber,
        selectedDate,
        selectedTime,
        setService,
        setBarber,
        setDateTime,
        resetBooking,
        isComplete,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingFlow = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBookingFlow must be used within a BookingProvider');
  }
  return context;
};
