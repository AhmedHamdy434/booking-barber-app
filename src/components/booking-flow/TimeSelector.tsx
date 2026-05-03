import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Edit3 } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { BORDER_RADIUS } from "../../constants/theme";
import { useState } from "react";
import { useTheme } from "../common/ThemeProvider";
import { ManualTimeModal } from "./ManualTimeModal";
import { AppIcon } from "../common/AppIcon";

interface TimeSelectorProps {
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  availableSlots: string[];
  occupiedRanges: any[];
  workingHours: { start: string; end: string } | null;
  isLoading: boolean;
  serviceDuration: number;
}

export const TimeSelector = ({
  selectedTime,
  onTimeSelect,
  occupiedRanges,
  workingHours,
  serviceDuration,
}: TimeSelectorProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.container}>
      {/* Working Hours */}
      <View style={themedStyles.section}>
        <View style={themedStyles.sectionHeader}>
          <AppIcon size={18} color={COLORS.primary} />
          <Text style={themedStyles.sectionTitle}>
            {t("booking_flow.time_selector.working_hours")}
          </Text>
        </View>
        {workingHours ? (
          <View style={themedStyles.hoursBadge}>
            <Text style={themedStyles.hoursText}>
              {t("booking_flow.time_selector.from_to", {
                start: workingHours.start,
                end: workingHours.end,
              })}
            </Text>
          </View>
        ) : (
          <Text style={themedStyles.errorText}>
            {t("booking_flow.time_selector.no_availability")}
          </Text>
        )}
      </View>

      {/* Booked Times */}
      <View style={themedStyles.section}>
        <View style={themedStyles.sectionHeader}>
          <AppIcon size={18} color={COLORS.error} />
          <Text style={themedStyles.sectionTitle}>
            {t("booking_flow.time_selector.booked_times")}
          </Text>
        </View>
        {occupiedRanges.length > 0 ? (
          <View style={themedStyles.rangesContainer}>
            {occupiedRanges.map((range, index) => (
              <View key={index} style={themedStyles.rangeItem}>
                <View style={themedStyles.dot} />
                <Text style={themedStyles.rangeText}>
                  {range.start} - {range.end}{" "}
                  <Text style={themedStyles.serviceName}>
                    ({range.service})
                  </Text>
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={themedStyles.mutedText}>
            {t("booking_flow.time_selector.no_bookings")}
          </Text>
        )}
      </View>

      {/* Selected Time Display */}
      <View style={themedStyles.inputSection}>
        <View style={themedStyles.inputLabelRow}>
          <Text style={themedStyles.label}>
            {t("booking_flow.time_selector.selected_time")}
          </Text>
          <TouchableOpacity
            style={themedStyles.manualBtn}
            onPress={() => setModalVisible(true)}
          >
            <Edit3 size={16} color={COLORS.primary} />
            <Text style={themedStyles.manualBtnText}>
              {t("booking_flow.time_selector.enter_manually")}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={themedStyles.timeInput}>
          <AppIcon size={20} color={COLORS.primary} />
          <Text
            style={[
              themedStyles.timeInputValue,
              !selectedTime && themedStyles.placeholder,
            ]}
          >
            {selectedTime || t("booking_flow.time_selector.placeholder")}
          </Text>
        </View>
      </View>

      <ManualTimeModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onConfirm={onTimeSelect}
        workingHours={workingHours}
        occupiedRanges={occupiedRanges}
        serviceDuration={serviceDuration}
        COLORS={COLORS}
      />
    </View>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      gap: 24,
    },
    section: {
      gap: 12,
    },
    sectionHeader: {
      alignItems: "center",
      gap: 8,
      flexDirection: "row",
    },
    sectionTitle: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: "bold",
    },
    hoursBadge: {
      backgroundColor: "rgba(197, 160, 89, 0.1)",
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: BORDER_RADIUS.md,
      alignSelf: "flex-start",
    },
    hoursText: {
      color: COLORS.primary,
      fontWeight: "bold",
      textAlign: "auto",
    },
    rangesContainer: {
      backgroundColor: "rgba(239, 68, 68, 0.05)",
      borderRadius: BORDER_RADIUS.lg,
      padding: 16,
      gap: 8,
      borderWidth: 1,
      borderColor: "rgba(239, 68, 68, 0.1)",
    },
    rangeItem: {
      alignItems: "center",
      gap: 8,
      flexDirection: "row",
    },
    dot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: COLORS.error,
    },
    rangeText: {
      color: COLORS.text,
      fontSize: 14,
      textAlign: "auto",
    },
    serviceName: {
      color: COLORS.textMuted,
      fontSize: 12,
    },
    mutedText: {
      color: COLORS.textMuted,
      fontSize: 13,
      fontStyle: "italic",
    },
    errorText: {
      color: COLORS.error,
      fontSize: 13,
    },
    inputSection: {
      gap: 8,
      marginTop: 8,
    },
    label: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: "bold",
    },
    timeInput: {
      alignItems: "center",
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: BORDER_RADIUS.lg,
      padding: 16,
      flexDirection: "row",
    },
    timeInputValue: {
      color: COLORS.text,
      fontSize: 18,
      fontWeight: "bold",
      marginStart: 12,
    },
    placeholder: {
      color: COLORS.textMuted,
      fontSize: 14,
      fontWeight: "normal",
    },
    inputLabelRow: {
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
      flexDirection: "row",
    },
    manualBtn: {
      alignItems: "center",
      gap: 4,
      backgroundColor: "rgba(197, 160, 89, 0.1)",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: BORDER_RADIUS.md,
      flexDirection: "row",
    },
    manualBtnText: {
      color: COLORS.primary,
      fontSize: 12,
      fontWeight: "bold",
      marginStart: 4,
    },
  });
