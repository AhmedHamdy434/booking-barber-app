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
import { BORDER_RADIUS, COLORS } from "@/constants/theme";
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
  const { currentTheme: COLORS, fonts } = useTheme();
  const isRTL = i18n.language === "ar";

  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case "primary":
        return styles.btnPrimary;
      case "secondary":
        return styles.btnSecondary;
      case "outline":
        return styles.btnOutline;
      case "ghost":
        return styles.btnGhost;
      case "danger":
        return styles.btnDanger;
      default:
        return styles.btnPrimary;
    }
  };

  const getTextStyles = (): TextStyle => {
    switch (variant) {
      case "outline":
      case "ghost":
        return styles.textPrimary;
      default:
        return styles.textWhite;
    }
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case "sm":
        return styles.sizeSm;
      case "lg":
        return styles.sizeLg;
      default:
        return styles.sizeMd;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        styles.button,
        { flexDirection: isRTL ? "row-reverse" : "row" },
        getVariantStyles(),
        getSizeStyles(),
        disabled && styles.disabled,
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
              styles.text,
              getTextStyles(),
              size === "sm" ? styles.textSm : styles.textBase,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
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
