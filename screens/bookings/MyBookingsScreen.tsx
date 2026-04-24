import React, { useState } from 'react';
import { View, Text, FlatList, RefreshControl, ActivityIndicator, StyleSheet } from 'react-native';
import { useBookings, useCancelBooking } from '../../hooks/useBookings';
import { COLORS } from '../../constants/theme';
import { BookingCard } from '../../components/bookings/BookingCard';
import { BookingTabs } from '../../components/bookings/BookingTabs';
import { EmptyBookings } from '../../components/bookings/EmptyBookings';

export const MyBookingsScreen = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const { upcomingBookings, pastBookings, isLoading, refetch } = useBookings();
  const { mutate: cancelBooking, isPending: isCancelling } = useCancelBooking();

  const handleCancel = (id: string) => {
    cancelBooking(id);
  };

  const renderBookingItem = ({ item }: { item: any }) => (
    <BookingCard 
      item={item} 
      isUpcoming={activeTab === 'upcoming'} 
      onCancel={handleCancel}
      isCancelling={isCancelling}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.screenHeader}>
        <Text style={styles.screenTitle}>My Bookings</Text>
      </View>

      <BookingTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={COLORS.primary} size="large" />
        </View>
      ) : (
        <FlatList
          data={activeTab === 'upcoming' ? upcomingBookings : pastBookings}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />
          }
          ListEmptyComponent={<EmptyBookings activeTab={activeTab} />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 48,
  },
  screenHeader: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  screenTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
