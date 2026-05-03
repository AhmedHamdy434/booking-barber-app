import { View, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { useBookings } from '../../hooks/useBookings';
import { HomeHeader } from '../../components/home/HomeHeader';
import { HomeBanner } from '../../components/home/HomeBanner';
import { UpcomingSessions } from '../../components/home/UpcomingSessions';
import { ServicesSection } from '../../components/home/ServicesSection';
import { useTheme } from '@/components/common/ThemeProvider';

export const HomeScreen = ({ navigation }: any) => {
  const { profile } = useAuth();
  const { upcomingBookings } = useBookings();
  const { currentTheme: COLORS } = useTheme();

  const handleBookingNavigation = () => {
    navigation.navigate('BookingFlow');
  };

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.container}>
      <ScrollView style={themedStyles.flex1}>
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

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 48,
  },
  flex1: {
    flex: 1,
  },
});
