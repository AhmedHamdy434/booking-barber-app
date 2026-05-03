import React, { useState } from "react";
import { View, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { useTranslation } from "react-i18next";
import { Dialog } from "@/components/ui/Dialog";
import { useServices } from "../../../hooks/useServices";
import { useBarbers } from "../../../hooks/useBarbers";
import { useBookingFlow } from "../../../features/bookings/BookingContext";
import { useAvailableSlots } from "../../../hooks/useAvailableSlots";
import { useCreateBooking } from "../../../hooks/useBookings";
import { BookingFooter } from "../../../components/booking-flow/BookingFooter";
import { BookingConfirmModal } from "../../../components/booking-flow/BookingConfirmModal";
import { StepProgressBar } from "../../../components/booking-flow/StepProgressBar";
import { useTheme } from "../../../components/common/ThemeProvider";
import { format, addDays } from "date-fns";

// Step Components
import { ServiceStep } from "../../../components/booking-flow/steps/ServiceStep";
import { BarberStep } from "../../../components/booking-flow/steps/BarberStep";
import { ScheduleStep } from "../../../components/booking-flow/steps/ScheduleStep";

export const UnifiedBookingScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const {
    selectedService,
    selectedBarber,
    setService,
    setBarber,
    setDateTime,
    selectedDate,
    selectedTime,
    resetBooking,
  } = useBookingFlow();

  const { data: services, isLoading: loadingServices } = useServices();
  const { data: barbers, isLoading: loadingBarbers } = useBarbers();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showConfirm, setShowConfirm] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{
    title: string;
    description: string;
    onClose: () => void;
  }>({ title: "", description: "", onClose: () => {} });

  const {
    availableSlots,
    occupiedRanges,
    workingHours,
    isLoading: loadingSlots,
  } = useAvailableSlots({
    barberId: selectedBarber?.id || "",
    date: format(currentDate, "yyyy-MM-dd"),
    serviceDuration: selectedService?.duration || 30,
  });

  const { mutate: createBooking, isPending: isSubmitting } = useCreateBooking();
  const dates = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;
    createBooking(
      {
        service_id: selectedService!.id,
        barber_id: selectedBarber!.id,
        date: selectedDate,
        time: selectedTime,
      },
      {
        onSuccess: () => {
          setShowConfirm(false);
          setDialogConfig({
            title: t("booking_flow.alerts.received_title"),
            description: t("booking_flow.alerts.received_desc"),
            onClose: () => {
              resetBooking();
              navigation.getParent()?.navigate("MainTabs", { screen: "Bookings" });
            },
          });
          setDialogVisible(true);
        },
        onError: (err: any) => {
          setDialogConfig({
            title: t("booking_flow.alerts.failed_title"),
            description: err.message,
            onClose: () => setDialogVisible(false),
          });
          setDialogVisible(true);
        },
      }
    );
  };

  const onTimeSelect = (slot: string) => {
    setDateTime(format(currentDate, "yyyy-MM-dd"), slot);
  };

  const themedStyles = getThemedStyles(COLORS);

  if (loadingServices || loadingBarbers) {
    return (
      <View style={themedStyles.centered}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  return (
    <View style={themedStyles.container}>
      <View style={themedStyles.headerProgress}>
        <StepProgressBar currentStep={currentStep} />
      </View>

      <ScrollView
        style={themedStyles.flex1}
        contentContainerStyle={themedStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {currentStep === 0 && (
          <ServiceStep
            services={services}
            selectedService={selectedService}
            onSelect={(s) => { setService(s); setCurrentStep(1); }}
            COLORS={COLORS}
          />
        )}

        {currentStep === 1 && (
          <BarberStep
            barbers={barbers}
            selectedBarber={selectedBarber}
            onSelect={(b) => { setBarber(b); setCurrentStep(2); }}
            onBack={() => setCurrentStep(0)}
            COLORS={COLORS}
          />
        )}

        {currentStep === 2 && (
          <ScheduleStep
            dates={dates}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            currentDate={currentDate}
            onDateSelect={setCurrentDate}
            onTimeSelect={onTimeSelect}
            onBack={() => setCurrentStep(1)}
            availableSlots={availableSlots}
            occupiedRanges={occupiedRanges}
            workingHours={workingHours}
            loadingSlots={loadingSlots}
            serviceDuration={selectedService?.duration || 30}
            COLORS={COLORS}
          />
        )}

        <View style={themedStyles.spacer} />
      </ScrollView>

      {currentStep === 2 && selectedDate && selectedTime && (
        <BookingFooter
          price={selectedService?.price}
          duration={selectedService?.duration}
          onConfirm={() => setShowConfirm(true)}
          disabled={!selectedDate || !selectedTime}
          isLoading={false}
        />
      )}

      <BookingConfirmModal
        visible={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirm}
        service={selectedService}
        barber={selectedBarber}
        date={selectedDate || ""}
        time={selectedTime || ""}
        loading={isSubmitting}
      />

      <Dialog
        visible={dialogVisible}
        onClose={() => {
          setDialogVisible(false);
          dialogConfig.onClose();
        }}
        title={dialogConfig.title}
        description={dialogConfig.description}
        primaryAction={{
          label: t("booking_flow.alerts.ok"),
          onPress: () => {
            setDialogVisible(false);
            dialogConfig.onClose();
          },
        }}
      />
    </View>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    flex1: { flex: 1 },
    headerProgress: {
      backgroundColor: COLORS.background,
      zIndex: 10,
    },
    scrollContent: {
      padding: 24,
    },
    spacer: {
      height: 80,
    },
    centered: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: COLORS.background,
    },
  });
