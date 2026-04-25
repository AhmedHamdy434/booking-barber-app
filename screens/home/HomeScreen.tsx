import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { useBookings } from '../../hooks/useBookings';
import { COLORS } from '../../constants/theme';
import { HomeHeader } from '../../components/home/HomeHeader';
import { HomeBanner } from '../../components/home/HomeBanner';
import { UpcomingSessions } from '../../components/home/UpcomingSessions';
import { ServicesSection } from '../../components/home/ServicesSection';

export const HomeScreen = ({ navigation }: any) => {
  const { profile } = useAuth();
  const { upcomingBookings } = useBookings();

  const handleBookingNavigation = () => {
    navigation.navigate('BookingFlow');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.flex1}>
        <HomeHeader userName={profile?.full_name || 'Groomer'} />
        
        <HomeBanner onPress={handleBookingNavigation} />

        <UpcomingSessions 
          bookings={upcomingBookings} 
          onSeeAll={handleBookingNavigation} 
        />

        <ServicesSection onServicePress={handleBookingNavigation} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 48,
  },
  flex1: {
    flex: 1,
  },
});
