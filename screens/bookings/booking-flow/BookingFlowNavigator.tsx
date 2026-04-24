import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Step1ServicesScreen } from './Step1ServicesScreen';
import { Step2BarbersScreen } from './Step2BarbersScreen';
import { Step3ScheduleScreen } from './Step3ScheduleScreen';
import { BookingProvider } from '../../../features/bookings/BookingContext';
import { COLORS } from '../../../constants/theme';

const Stack = createNativeStackNavigator();

export const BookingFlowNavigator = () => {
  return (
    <BookingProvider>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0a0a0a' },
          headerTintColor: COLORS.text,
          headerTitleStyle: { fontWeight: 'bold' },
          headerShadowVisible: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen 
          name="SelectService" 
          component={Step1ServicesScreen} 
          options={{ title: 'Select Service' }}
        />
        <Stack.Screen 
          name="SelectBarber" 
          component={Step2BarbersScreen} 
          options={{ title: 'Choose Barber' }}
        />
        <Stack.Screen 
          name="SelectSchedule" 
          component={Step3ScheduleScreen} 
          options={{ title: 'Pick Time' }}
        />
      </Stack.Navigator>
    </BookingProvider>
  );
};
