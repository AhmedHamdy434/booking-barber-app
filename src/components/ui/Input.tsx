import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TextInputProps,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";
import { useTranslation } from "react-i18next";
import { BORDER_RADIUS, COLORS } from "@/constants/theme";
import { useTheme } from "@/components/common/ThemeProvider";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  icon?: React.ReactNode;
}

export const Input = ({
  label,
  error,
  containerStyle,
  icon,
  ...props
}: InputProps) => {
  const { currentTheme: COLORS } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          {
            borderColor: error
              ? COLORS.destructive
              : isFocused
                ? COLORS.primary
                : COLORS.border,
          },
        ]}
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <TextInput
          placeholderTextColor={COLORS.muted}
          style={[styles.input, { color: COLORS.text }]}
          autoCapitalize="none"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
    alignItems: "flex-start",
  },
  label: {
    color: COLORS.muted,
    marginBottom: 8,
    marginHorizontal: 4,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
  },
  borderDefault: {
    borderColor: COLORS.border,
  },
  borderPrimary: {
    borderColor: COLORS.primary,
  },
  borderError: {
    borderColor: COLORS.destructive,
  },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
  },
  iconContainer: {
    marginEnd: 12,
  },
  errorText: {
    color: COLORS.destructive,
    fontSize: 12,
    marginTop: 4,
    marginHorizontal: 4,
    textAlign: "auto",
  },
});
