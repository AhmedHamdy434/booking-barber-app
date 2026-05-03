import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/Typography";
import { DatePicker } from "../DatePicker";
import { TimeSelector } from "../TimeSelector";
import { useTranslation } from "react-i18next";

interface ScheduleStepProps {
  dates: Date[];
  selectedDate: string | null;
  selectedTime: string | null;
  currentDate: Date;
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
  onBack: () => void;
  availableSlots: string[];
  occupiedRanges: any[];
  workingHours: any;
  loadingSlots: boolean;
  serviceDuration: number;
  COLORS: any;
}

export const ScheduleStep = ({
  dates,
  selectedDate,
  selectedTime,
  currentDate,
  onDateSelect,
  onTimeSelect,
  onBack,
  availableSlots,
  occupiedRanges,
  workingHours,
  loadingSlots,
  serviceDuration,
  COLORS,
}: ScheduleStepProps) => {
  const { t } = useTranslation();
  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.section}>
      <View style={themedStyles.sectionHeaderRow}>
        <Text variant="bold" style={themedStyles.sectionTitle}>
          {t("booking_flow.steps.select_date")}
        </Text>
        <TouchableOpacity onPress={onBack}>
          <Text style={themedStyles.editLink}>{t("booking_flow.steps.footer.back")}</Text>
        </TouchableOpacity>
      </View>
      
      <DatePicker
        dates={dates}
        selectedDate={currentDate}
        onDateSelect={onDateSelect}
      />

      <Text variant="bold" style={[themedStyles.sectionTitle, { marginTop: 24, marginBottom: 16 }]}>
        {t("booking_flow.steps.select_time")}
      </Text>
      <TimeSelector
        selectedTime={selectedTime}
        onTimeSelect={onTimeSelect}
        availableSlots={availableSlots}
        occupiedRanges={occupiedRanges}
        workingHours={workingHours}
        isLoading={loadingSlots}
        serviceDuration={serviceDuration}
      />
    </View>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    section: {
      marginBottom: 16,
    },
    sectionHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      color: COLORS.text,
    },
    editLink: {
      color: COLORS.primary,
      fontSize: 14,
      fontWeight: "bold",
    },
  });
