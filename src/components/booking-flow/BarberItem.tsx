import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Star, ChevronRight, ChevronLeft } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/Card";
import { BORDER_RADIUS } from "../../constants/theme";
import { useTheme } from "../common/ThemeProvider";

interface BarberItemProps {
  item: any;
  isSelected: boolean;
  onSelect: () => void;
}

export const BarberItem = ({ item, isSelected, onSelect }: BarberItemProps) => {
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
        <View style={themedStyles.avatarWrapper}>
          <Image
            source={item.image_url ? { uri: item.image_url } : require("../../../assets/barber-1.jpg")}
            style={themedStyles.avatar}
          />
        </View>
        <View style={themedStyles.infoWrapper}>
          <Text style={themedStyles.barberName}>{item.name}</Text>
          <View style={themedStyles.specialtyBadge}>
            <Text style={themedStyles.specialtyText}>
              {t("home.services.premium_styling")}
            </Text>
          </View>
        </View>
        <View style={themedStyles.actionWrapper}>
          {isRTL ? (
            <ChevronLeft color={COLORS.muted} size={20} />
          ) : (
            <ChevronRight color={COLORS.muted} size={20} />
          )}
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
      padding: 12,
    },
    selectedCard: {
      borderColor: COLORS.primary,
      backgroundColor: "rgba(197, 160, 89, 0.05)",
    },
    cardContent: {
      alignItems: "center",
      flexDirection: "row",
    },
    avatarWrapper: {
      width: 70,
      height: 70,
      borderRadius: BORDER_RADIUS.lg,
      overflow: "hidden",
      backgroundColor: COLORS.cardLight,
      marginEnd: 16,
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    avatar: {
      width: "100%",
      height: "100%",
    },
    infoWrapper: {
      flex: 1,
      gap: 4,
    },
    barberName: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: "800",
      textAlign: "auto",
    },
    ratingRow: {
      alignItems: "center",
      flexDirection: "row",
    },
    ratingText: {
      color: COLORS.muted,
      fontSize: 11,
      marginStart: 4,
      textAlign: "auto",
    },
    specialtyBadge: {
      backgroundColor: "rgba(197, 160, 89, 0.1)",
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: BORDER_RADIUS.sm,
      alignSelf: "flex-start",
      marginTop: 2,
    },
    specialtyText: {
      color: COLORS.primary,
      fontSize: 10,
      fontWeight: "bold",
    },
    actionWrapper: {
      marginStart: 8,
    },
  });
