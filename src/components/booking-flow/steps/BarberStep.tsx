import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/Typography";
import { BarberItem } from "../BarberItem";
import { useTranslation } from "react-i18next";

interface BarberStepProps {
  barbers: any[] | undefined;
  selectedBarber: any | null;
  onSelect: (barber: any) => void;
  onBack: () => void;
  COLORS: any;
}

export const BarberStep = ({
  barbers,
  selectedBarber,
  onSelect,
  onBack,
  COLORS,
}: BarberStepProps) => {
  const { t } = useTranslation();
  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.section}>
      <View style={themedStyles.sectionHeaderRow}>
        <Text variant="bold" style={themedStyles.sectionTitle}>
          {t("booking_flow.steps.barbers_header")}
        </Text>
        <TouchableOpacity onPress={onBack}>
          <Text style={themedStyles.editLink}>{t("booking_flow.steps.footer.back")}</Text>
        </TouchableOpacity>
      </View>
      <View style={themedStyles.itemsGrid}>
        {barbers?.map((barber) => (
          <BarberItem
            key={barber.id}
            item={barber}
            isSelected={selectedBarber?.id === barber.id}
            onSelect={() => onSelect(barber)}
          />
        ))}
      </View>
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
    itemsGrid: {
      gap: 12,
    },
  });
