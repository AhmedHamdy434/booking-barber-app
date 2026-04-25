import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertCircle, Calendar } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { Button } from '../ui/Button';
import { useNavigation } from '@react-navigation/native';

interface EmptyBookingsProps {
  activeTab: 'upcoming' | 'past';
}

export const EmptyBookings = ({ activeTab }: EmptyBookingsProps) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.emptyContainer}>
      <AlertCircle size={48} color="#262626" style={styles.mb16} />
      <Text style={styles.emptyTitle}>
        {activeTab === 'upcoming' ? "No upcoming bookings found" : "No booking history yet"}
      </Text>
      {activeTab === 'upcoming' && (
        <>
          <Text style={styles.emptySubtitle}>
            When you book a session, it will appear here.
          </Text>
          <Button 
            title="Book Your First Session" 
            variant="outline" 
            size="sm"
            style={styles.mt24}
            onPress={() => navigation.navigate('BookingFlow')}
            icon={<Calendar size={18} color={COLORS.primary} />}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    marginTop: 48,
    alignItems: 'center',
  },
  emptyTitle: {
    color: COLORS.textMuted,
    fontSize: 18,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 48,
  },
  mb16: { marginBottom: 16 },
  mt24: { marginTop: 24, width: 'auto', paddingHorizontal: 24 },
});
