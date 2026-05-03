import React, { useState } from 'react';
import { View, Text, FlatList, RefreshControl, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useBookings, useCancelBooking } from '../../hooks/useBookings';
import { Plus } from 'lucide-react-native';
import { BookingCard } from '../../components/bookings/BookingCard';
import { BookingTabs } from '../../components/bookings/BookingTabs';
import { EmptyBookings } from '../../components/bookings/EmptyBookings';
import { useTheme } from '../../components/common/ThemeProvider';

export const MyBookingsScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const { upcomingBookings, pastBookings, isLoading, refetch } = useBookings();
  const { mutate: cancelBooking, isPending: isCancelling } = useCancelBooking();

  const handleCancel = (id: string) => {
    cancelBooking(id);
  };

  const themedStyles = getThemedStyles(COLORS);

  const renderBookingItem = ({ item }: { item: any }) => (
    <BookingCard 
      item={item} 
      isUpcoming={activeTab === 'upcoming'} 
      onCancel={handleCancel}
      isCancelling={isCancelling}
    />
  );

  return (
    <View style={themedStyles.container}>
      <View style={themedStyles.screenHeader}>
        <Text style={themedStyles.screenTitle}>
          {t('bookings.title')}
        </Text>
        <TouchableOpacity 
          style={themedStyles.addButton}
          onPress={() => navigation.navigate('BookingFlow')}
        >
          <Plus color={COLORS.primary} size={24} />
        </TouchableOpacity>
      </View>

      <BookingTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {isLoading ? (
        <View style={themedStyles.centered}>
          <ActivityIndicator color={COLORS.primary} size="large" />
        </View>
      ) : (
        <FlatList
          data={activeTab === 'upcoming' ? upcomingBookings : pastBookings}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={themedStyles.listContent}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />
          }
          ListEmptyComponent={<EmptyBookings activeTab={activeTab} />}
        />
      )}
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 48,
  },
  screenHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
    flexDirection: 'row',
  },
  addButton: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    padding: 8,
    borderRadius: 12,
  },
  screenTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'auto',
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
