import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/Button";
import { useTheme } from "../common/ThemeProvider";

interface BookingFooterProps {
  price?: number;
  duration?: number;
  onConfirm: () => void;
  disabled: boolean;
  isLoading: boolean;
}

export const BookingFooter = ({
  price,
  duration,
  onConfirm,
  disabled,
  isLoading,
}: BookingFooterProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.footer}>
      <View style={themedStyles.footerInfo}>
        <View style={themedStyles.alignStart}>
          <Text style={themedStyles.footerLabel}>
            {t("booking_flow.summary.total_price")}
          </Text>
          <Text style={themedStyles.footerValue}>
            {price} {t("currency")}
          </Text>
        </View>
        <View style={themedStyles.alignEnd}>
          <Text style={themedStyles.footerLabel}>
            {t("booking_flow.summary.duration")}
          </Text>
          <Text style={themedStyles.footerValueBold}>
            {duration} {t("booking_flow.summary.min")}
          </Text>
        </View>
      </View>

      <Button
        title={t("booking_flow.summary.confirm")}
        disabled={disabled}
        loading={isLoading}
        onPress={onConfirm}
      />
    </View>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    footer: {
      padding: 24,
      backgroundColor: COLORS.card,
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
    },
    footerInfo: {
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
      flexDirection: "row",
    },
    alignStart: {
      alignItems: "flex-start",
    },
    alignEnd: {
      alignItems: "flex-end",
    },
    footerLabel: {
      color: COLORS.textMuted,
      fontSize: 10,
      textTransform: "uppercase",
      textAlign: "auto",
    },
    footerValue: {
      color: COLORS.text,
      fontSize: 24,
      fontWeight: "bold",
      textAlign: "auto",
    },
    footerValueBold: {
      color: COLORS.text,
      fontWeight: "bold",
      textAlign: "auto",
    },
  });
