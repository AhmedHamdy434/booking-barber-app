import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";
import { useTranslation } from "react-i18next";
import { BORDER_RADIUS } from "@/constants/theme";
import { useTheme } from "@/components/common/ThemeProvider";

interface ButtonProps {
  onPress: () => void;
  title: string;
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  icon?: React.ReactNode;
}

export const Button = ({
  onPress,
  title,
  loading = false,
  variant = "primary",
  size = "md",
  disabled = false,
  style,
  icon,
}: ButtonProps) => {
  const { i18n } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const isRTL = i18n.language === "ar";

  const themedStyles = getThemedStyles(COLORS);

  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case "primary":
        return themedStyles.btnPrimary;
      case "secondary":
        return themedStyles.btnSecondary;
      case "outline":
        return themedStyles.btnOutline;
      case "ghost":
        return themedStyles.btnGhost;
      case "danger":
        return themedStyles.btnDanger;
      default:
        return themedStyles.btnPrimary;
    }
  };

  const getTextStyles = (): TextStyle => {
    switch (variant) {
      case "outline":
      case "ghost":
      case "secondary":
        return themedStyles.textPrimary;
      default:
        return themedStyles.textWhite;
    }
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case "sm":
        return themedStyles.sizeSm;
      case "lg":
        return themedStyles.sizeLg;
      default:
        return themedStyles.sizeMd;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        themedStyles.button,
        { flexDirection: isRTL ? "row-reverse" : "row" },
        getVariantStyles(),
        getSizeStyles(),
        disabled && themedStyles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "outline" || variant === "ghost"
              ? COLORS.primary
              : "#fff"
          }
        />
      ) : (
        <>
          {icon && (
            <View style={[isRTL ? { marginLeft: 8 } : { marginRight: 8 }]}>
              {icon}
            </View>
          )}
          <Text
            style={[
              themedStyles.text,
              getTextStyles(),
              size === "sm" ? themedStyles.textSm : themedStyles.textBase,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  button: {
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
  },
  btnSecondary: {
    backgroundColor: COLORS.card,
  },
  btnOutline: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: "transparent",
  },
  btnGhost: {
    backgroundColor: "transparent",
  },
  btnDanger: {
    backgroundColor: COLORS.error,
  },
  sizeSm: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  sizeMd: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  sizeLg: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: "600",
    textAlign: "center",
  },
  textWhite: {
    color: "#fff",
  },
  textPrimary: {
    color: COLORS.primary,
  },
  textSm: {
    fontSize: 14,
  },
  textBase: {
    fontSize: 16,
  },
});
