import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "@/components/ui/Typography";
import { ServiceItem } from "../ServiceItem";
import { useTranslation } from "react-i18next";

interface ServiceStepProps {
  services: any[] | undefined;
  selectedService: any | null;
  onSelect: (service: any) => void;
  COLORS: any;
}

export const ServiceStep = ({
  services,
  selectedService,
  onSelect,
  COLORS,
}: ServiceStepProps) => {
  const { t } = useTranslation();
  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.section}>
      <Text variant="bold" style={themedStyles.sectionTitle}>
        {t("booking_flow.steps.services_header")}
      </Text>
      <View style={themedStyles.itemsGrid}>
        {services?.map((service) => (
          <ServiceItem
            key={service.id}
            item={service}
            isSelected={selectedService?.id === service.id}
            onSelect={() => onSelect(service)}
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
    sectionTitle: {
      fontSize: 18,
      marginBottom: 16,
      color: COLORS.text,
    },
    itemsGrid: {
      gap: 12,
    },
  });
