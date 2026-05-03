import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ChevronRight, ChevronLeft } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/Card";
import { BORDER_RADIUS } from "../../constants/theme";
import { useTheme } from "../common/ThemeProvider";
import { AppIcon } from "../common/AppIcon";

interface ServiceItemProps {
  item: any;
  isSelected: boolean;
  onSelect: () => void;
}

export const ServiceItem = ({
  item,
  isSelected,
  onSelect,
}: ServiceItemProps) => {
  const { t, i18n } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const isRTL = i18n.language === "ar";

  const themedStyles = getThemedStyles(COLORS);

  return (
    <Card
      onPress={onSelect}
      style={[themedStyles.card, isSelected && themedStyles.selectedCard]}
    >
      <View style={themedStyles.cardContent}>
        <View style={themedStyles.leftContent}>
          <View style={themedStyles.iconBox}>
            <AppIcon color={COLORS.primary} size={22} />
          </View>
          <View style={themedStyles.textContainer}>
            <Text style={themedStyles.serviceName}>{item.name}</Text>
            {item.description ? (
              <Text numberOfLines={2} style={themedStyles.description}>
                {item.description}
              </Text>
            ) : (
              <Text style={themedStyles.meta}>
                {item.duration} {t("booking_flow.summary.min")}
              </Text>
            )}
          </View>
        </View>
        
        <View style={themedStyles.rightContent}>
          <Text style={themedStyles.price}>
            {item.price} {t("currency")}
          </Text>
          <View style={themedStyles.arrowBox}>
            {isRTL ? (
              <ChevronLeft color={COLORS.muted} size={18} />
            ) : (
              <ChevronRight color={COLORS.muted} size={18} />
            )}
          </View>
        </View>
      </View>
    </Card>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    card: {
      marginBottom: 12,
      borderWidth: 1.5,
      borderColor: "transparent",
      padding: 16,
    },
    selectedCard: {
      borderColor: COLORS.primary,
      backgroundColor: "rgba(197, 160, 89, 0.05)",
    },
    cardContent: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    leftContent: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      marginEnd: 12,
    },
    iconBox: {
      width: 48,
      height: 48,
      borderRadius: BORDER_RADIUS.md,
      backgroundColor: "rgba(197, 160, 89, 0.1)",
      alignItems: "center",
      justifyContent: "center",
      marginEnd: 12,
    },
    textContainer: {
      flex: 1,
      gap: 2,
    },
    serviceName: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "auto",
    },
    description: {
      color: COLORS.muted,
      fontSize: 12,
      lineHeight: 18,
      textAlign: "auto",
    },
    meta: {
      color: COLORS.primary,
      fontSize: 12,
      fontWeight: "600",
      textAlign: "auto",
    },
    rightContent: {
      alignItems: "flex-end",
      gap: 4,
    },
    price: {
      color: COLORS.primary,
      fontSize: 18,
      fontWeight: "900",
    },
    arrowBox: {
      marginTop: 2,
    },
  });
