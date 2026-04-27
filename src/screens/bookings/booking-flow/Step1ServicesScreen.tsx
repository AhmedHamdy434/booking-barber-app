import React from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useServices } from '../../../hooks/useServices';
import { useBookingFlow } from '../../../features/bookings/BookingContext';
import { COLORS } from '../../../constants/theme';
import { ServiceItem } from '../../../components/booking-flow/ServiceItem';
import { StepProgressBar } from '../../../components/booking-flow/StepProgressBar';

export const Step1ServicesScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const { data: services, isLoading } = useServices();
  const { setService, selectedService } = useBookingFlow();

  const handleSelect = (service: any) => {
    setService(service);
    navigation.navigate('SelectBarber');
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StepProgressBar currentStep={0} />
      <FlatList
        data={services}
        renderItem={({ item }) => (
          <ServiceItem 
            item={item} 
            isSelected={selectedService?.id === item.id} 
            onSelect={() => handleSelect(item)} 
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={[styles.headerText, { textAlign: isRTL ? 'right' : 'left' }]}>
            {t('booking_flow.steps.services_header')}
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: 24,
  },
  headerText: {
    color: COLORS.textMuted,
    marginBottom: 24,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
