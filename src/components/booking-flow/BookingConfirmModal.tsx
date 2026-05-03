import React from "react";
import { View, Text, Modal, StyleSheet, TouchableOpacity } from "react-native";
import { X, Check } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { BORDER_RADIUS } from "../../constants/theme";
import { Button } from "../ui/Button";
import { format, parseISO } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { useTheme } from "../common/ThemeProvider";
import { AppIcon } from "../common/AppIcon";

interface BookingConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  service: any;
  barber: any;
  date: string;
  time: string;
  loading: boolean;
}

export const BookingConfirmModal = ({
  visible,
  onClose,
  onConfirm,
  service,
  barber,
  date,
  time,
  loading,
}: BookingConfirmModalProps) => {
  const { t, i18n } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const dateLocale = i18n.language === "ar" ? ar : enUS;

  const themedStyles = getThemedStyles(COLORS);

  if (!service || !barber || !date || !time) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={themedStyles.overlay}>
        <View style={themedStyles.content}>
          <View style={themedStyles.header}>
            <Text style={themedStyles.headerTitle}>
              {t("booking_flow.summary.title")}
            </Text>
            <TouchableOpacity onPress={onClose} disabled={loading}>
              <X color={COLORS.textMuted} size={24} />
            </TouchableOpacity>
          </View>

          <View style={themedStyles.summaryBox}>
            <View style={themedStyles.item}>
              <View style={themedStyles.iconWrapper}>
                <AppIcon color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={themedStyles.itemLabel}>
                  {t("booking_flow.summary.service")}
                </Text>
                <Text style={themedStyles.itemValue}>
                  {service?.name || t("booking_flow.summary.service")}
                </Text>
                <Text style={themedStyles.itemSub}>
                  {service?.duration} {t("booking_flow.summary.min")} •{" "}
                  {service?.price} {t("currency")}
                </Text>
              </View>
            </View>

            <View style={themedStyles.item}>
              <View style={themedStyles.iconWrapper}>
                <AppIcon color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={themedStyles.itemLabel}>
                  {t("booking_flow.summary.barber")}
                </Text>
                <Text style={themedStyles.itemValue}>
                  {barber?.name || t("booking_flow.summary.barber")}
                </Text>
              </View>
            </View>

            <View style={themedStyles.item}>
              <View style={themedStyles.iconWrapper}>
                <AppIcon color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={themedStyles.itemLabel}>
                  {t("booking_flow.summary.date")}
                </Text>
                <Text style={themedStyles.itemValue}>
                  {format(parseISO(date), "EEEE, MMM d, yyyy", {
                    locale: dateLocale,
                  })}
                </Text>
              </View>
            </View>

            <View style={themedStyles.item}>
              <View style={themedStyles.iconWrapper}>
                <AppIcon color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={themedStyles.itemLabel}>
                  {t("booking_flow.summary.time")}
                </Text>
                <Text style={themedStyles.itemValue}>{time}</Text>
              </View>
            </View>
          </View>

          <View style={themedStyles.footer}>
            <View style={themedStyles.statusNote}>
              <Text style={themedStyles.statusNoteText}>
                {t("booking_flow.summary.status_note")}
              </Text>
            </View>
            <Button
              title={t("booking_flow.summary.confirm")}
              onPress={onConfirm}
              loading={loading}
              icon={<Check color="#fff" size={20} />}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      justifyContent: "center",
      padding: 24,
    },
    content: {
      backgroundColor: COLORS.card,
      borderRadius: BORDER_RADIUS.xl,
      overflow: "hidden",
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    header: {
      justifyContent: "space-between",
      alignItems: "center",
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
      flexDirection: "row",
    },
    headerTitle: {
      color: COLORS.text,
      fontSize: 20,
      fontWeight: "bold",
    },
    summaryBox: {
      padding: 20,
      gap: 20,
    },
    item: {
      alignItems: "center",
      flexDirection: "row",
    },
    iconWrapper: {
      width: 40,
      height: 40,
      borderRadius: BORDER_RADIUS.md,
      backgroundColor: "rgba(197, 160, 89, 0.1)",
      alignItems: "center",
      justifyContent: "center",
      marginEnd: 16,
    },
    itemLabel: {
      color: COLORS.textMuted,
      fontSize: 12,
      textTransform: "uppercase",
      letterSpacing: 1,
      textAlign: "auto",
    },
    itemValue: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "auto",
    },
    itemSub: {
      color: COLORS.primary,
      fontSize: 12,
      fontWeight: "600",
      textAlign: "auto",
    },
    footer: {
      padding: 20,
      backgroundColor: "rgba(255, 255, 255, 0.02)",
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
    },
    statusNote: {
      marginBottom: 20,
      padding: 12,
      backgroundColor: "rgba(234, 179, 8, 0.05)",
      borderRadius: BORDER_RADIUS.md,
      borderWidth: 1,
      borderColor: "rgba(234, 179, 8, 0.1)",
    },
    statusNoteText: {
      color: "#eab308",
      fontSize: 13,
      textAlign: "center",
      lineHeight: 18,
    },
  });
