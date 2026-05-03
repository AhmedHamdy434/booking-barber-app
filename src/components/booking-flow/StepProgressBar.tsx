import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { useTheme } from "../common/ThemeProvider";

interface StepProgressBarProps {
  currentStep: number;
}

export const StepProgressBar = ({ currentStep }: StepProgressBarProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const steps = [
    t("booking_flow.steps.labels.service"),
    t("booking_flow.steps.labels.barber"),
    t("booking_flow.steps.labels.time"),
  ];

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.container}>
      {steps.map((step, index) => {
        const isActive = index <= currentStep;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step}>
            <View style={themedStyles.stepWrapper}>
              <View
                style={[
                  themedStyles.circle,
                  isActive
                    ? themedStyles.circleActive
                    : themedStyles.circleInactive,
                ]}
              >
                {isActive && <View style={themedStyles.innerCircle} />}
              </View>
              <Text
                style={[
                  themedStyles.stepLabel,
                  isActive
                    ? themedStyles.labelActive
                    : themedStyles.labelInactive,
                ]}
              >
                {step}
              </Text>
            </View>
            {!isLast && (
              <View
                style={[
                  themedStyles.line,
                  index < currentStep
                    ? themedStyles.lineActive
                    : themedStyles.lineInactive,
                  { marginTop: -20 }, // Keep consistent with original
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 16,
      backgroundColor: COLORS.background,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
      flexDirection: "row",
      width: "100%",
    },
    stepWrapper: {
      alignItems: "center",
      zIndex: 1,
    },
    circle: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: COLORS.background,
    },
    circleActive: {
      borderColor: COLORS.primary,
    },
    circleInactive: {
      borderColor: COLORS.border,
    },
    innerCircle: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: COLORS.primary,
    },
    line: {
      height: 2,
      width: 60,
      marginHorizontal: -10,
    },
    lineActive: {
      backgroundColor: COLORS.primary,
    },
    lineInactive: {
      backgroundColor: COLORS.border,
    },
    stepLabel: {
      fontSize: 10,
      fontWeight: "bold",
      marginTop: 6,
      textTransform: "uppercase",
      textAlign: "auto",
    },
    labelActive: {
      color: COLORS.primary,
    },
    labelInactive: {
      color: COLORS.textMuted,
    },
  });
