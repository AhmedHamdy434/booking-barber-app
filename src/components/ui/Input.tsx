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
import { BORDER_RADIUS } from "@/constants/theme";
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

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={[themedStyles.wrapper, containerStyle]}>
      {label && <Text style={themedStyles.label}>{label}</Text>}
      <View
        style={[
          themedStyles.inputContainer,
          {
            borderColor: error
              ? COLORS.destructive
              : isFocused
                ? COLORS.primary
                : COLORS.border,
          },
        ]}
      >
        {icon && <View style={themedStyles.iconContainer}>{icon}</View>}
        <TextInput
          placeholderTextColor={COLORS.muted}
          style={[themedStyles.input, { color: COLORS.text }]}
          autoCapitalize="none"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && <Text style={themedStyles.errorText}>{error}</Text>}
    </View>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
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
