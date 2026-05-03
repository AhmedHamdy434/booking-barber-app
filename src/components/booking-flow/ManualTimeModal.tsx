import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import { X, Check } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { parse, addMinutes, isBefore, isAfter } from "date-fns";
import { BORDER_RADIUS } from "../../constants/theme";
import { Button } from "../ui/Button";
import { AppIcon } from "../common/AppIcon";

interface ManualTimeModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (time: string) => void;
  workingHours: { start: string; end: string } | null;
  occupiedRanges: any[];
  serviceDuration: number;
  COLORS: any;
}

export const ManualTimeModal = ({
  visible,
  onClose,
  onConfirm,
  workingHours,
  occupiedRanges,
  serviceDuration,
  COLORS,
}: ManualTimeModalProps) => {
  const { t } = useTranslation();
  const [hh, setHH] = useState("");
  const [mm, setMM] = useState("");

  const themedStyles = getThemedStyles(COLORS);

  const handleConfirm = () => {
    const hour = parseInt(hh);
    const minute = parseInt(mm);

    if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
      Alert.alert(
        t("booking_flow.time_selector.validation.invalid_time"),
        t("booking_flow.time_selector.validation.invalid_time_desc")
      );
      return;
    }

    const timeStr = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;

    if (workingHours) {
      if (timeStr < workingHours.start || timeStr > workingHours.end) {
        Alert.alert(
          t("booking_flow.time_selector.validation.out_of_range"),
          t("booking_flow.time_selector.validation.out_of_range_desc", {
            start: workingHours.start,
            end: workingHours.end,
          })
        );
        return;
      }
    }

    const newStart = parse(timeStr, "HH:mm", new Date());
    const newEnd = addMinutes(newStart, serviceDuration);

    for (const range of occupiedRanges) {
      const bStart = parse(range.start, "HH:mm", new Date());
      const bEnd = parse(range.end, "HH:mm", new Date());

      if (isBefore(newStart, bEnd) && isAfter(newEnd, bStart)) {
        Alert.alert(
          t("booking_flow.time_selector.validation.conflict"),
          t("booking_flow.time_selector.validation.conflict_desc", {
            start: range.start,
            end: range.end,
            service: range.service,
          })
        );
        return;
      }
    }

    onConfirm(timeStr);
    setHH("");
    setMM("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={themedStyles.modalOverlay}>
        <View style={themedStyles.modalContent}>
          <View style={themedStyles.modalHeader}>
            <Text style={themedStyles.modalTitle}>
              {t("booking_flow.time_selector.manual.title")}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={themedStyles.modalBody}>
            <Text style={themedStyles.modalSub}>
              {t("booking_flow.time_selector.manual.subtitle")}
            </Text>

            <View style={themedStyles.timeInputsRow}>
              <View style={themedStyles.inputBox}>
                <Text style={themedStyles.inputLabel}>
                  {t("booking_flow.time_selector.manual.hour")}
                </Text>
                <TextInput
                  style={themedStyles.textInput}
                  placeholder="HH"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="number-pad"
                  maxLength={2}
                  value={hh}
                  onChangeText={setHH}
                  autoFocus
                />
              </View>
              <Text style={themedStyles.colon}>:</Text>
              <View style={themedStyles.inputBox}>
                <Text style={themedStyles.inputLabel}>
                  {t("booking_flow.time_selector.manual.minute")}
                </Text>
                <TextInput
                  style={themedStyles.textInput}
                  placeholder="MM"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="number-pad"
                  maxLength={2}
                  value={mm}
                  onChangeText={setMM}
                />
              </View>
            </View>

            <View style={themedStyles.modalNote}>
              <AppIcon size={14} color={COLORS.textMuted} />
              <Text style={themedStyles.noteText}>
                {t("booking_flow.time_selector.manual.note")}
              </Text>
            </View>
          </View>

          <View style={themedStyles.modalFooter}>
            <Button
              title={t("booking_flow.time_selector.manual.apply")}
              onPress={handleConfirm}
              icon={<Check size={20} color="#fff" />}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      justifyContent: "flex-end",
    },
    modalContent: {
      backgroundColor: COLORS.card,
      borderTopLeftRadius: BORDER_RADIUS.xl,
      borderTopRightRadius: BORDER_RADIUS.xl,
      padding: 24,
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
    },
    modalHeader: {
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24,
      flexDirection: "row",
    },
    modalTitle: {
      color: COLORS.text,
      fontSize: 20,
      fontWeight: "bold",
    },
    modalBody: {
      alignItems: "center",
      marginBottom: 32,
    },
    modalSub: {
      color: COLORS.textMuted,
      marginBottom: 24,
    },
    timeInputsRow: {
      alignItems: "center",
      gap: 16,
      flexDirection: "row",
      direction: "ltr",
    },
    inputBox: {
      width: 80,
      gap: 8,
    },
    inputLabel: {
      color: COLORS.textMuted,
      fontSize: 10,
      textAlign: "center",
      textTransform: "uppercase",
    },
    textInput: {
      backgroundColor: COLORS.background,
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: BORDER_RADIUS.lg,
      color: COLORS.text,
      fontSize: 32,
      fontWeight: "bold",
      textAlign: "center",
      padding: 12,
    },
    colon: {
      color: COLORS.text,
      fontSize: 32,
      fontWeight: "bold",
      marginTop: 20,
    },
    modalNote: {
      alignItems: "center",
      gap: 8,
      marginTop: 24,
      flexDirection: "row",
    },
    noteText: {
      color: COLORS.textMuted,
      fontSize: 12,
      marginStart: 8,
    },
    modalFooter: {
      paddingBottom: 24,
    },
  });
