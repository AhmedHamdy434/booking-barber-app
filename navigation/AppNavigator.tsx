import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Calendar, User } from 'lucide-react-native';
import { HomeScreen } from '../screens/home/HomeScreen';
import { MyBookingsScreen } from '../screens/bookings/MyBookingsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { BookingFlowNavigator } from '../screens/bookings/booking-flow/BookingFlowNavigator';
import { COLORS } from '../constants/theme';
import { Platform } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#0a0a0a',
        borderTopColor: '#171717',
        paddingBottom: Platform.OS === 'ios' ? 24 : 12,
        paddingTop: 12,
        height: Platform.OS === 'ios' ? 88 : 68,
      },
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: '#737373',
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name="Bookings"
      component={MyBookingsScreen}
      options={{
        tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
      }}
    />
  </Tab.Navigator>
);

export const AppNavigator = () => {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="MainTabs" component={TabNavigator} />
      <RootStack.Screen 
        name="BookingFlow" 
        component={BookingFlowNavigator} 
        options={{ presentation: 'fullScreenModal' }}
      />
    </RootStack.Navigator>
  );
};
