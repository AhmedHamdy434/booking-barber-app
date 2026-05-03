import React from "react";
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { Text } from "./Typography";
import { Button } from "./Button";
import { BORDER_RADIUS } from "@/constants/theme";
import { useTheme } from "@/components/common/ThemeProvider";
import { X } from "lucide-react-native";

interface DialogProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  primaryAction?: {
    label: string;
    onPress: () => void;
    loading?: boolean;
    variant?: "primary" | "outline" | "danger";
  };
  secondaryAction?: {
    label: string;
    onPress: () => void;
  };
}

export const Dialog = ({
  visible,
  onClose,
  title,
  description,
  children,
  primaryAction,
  secondaryAction,
}: DialogProps) => {
  const { currentTheme: COLORS } = useTheme();
  const themedStyles = getThemedStyles(COLORS);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={themedStyles.overlay}>
          <TouchableWithoutFeedback>
            <View style={themedStyles.content}>
              <View style={themedStyles.header}>
                <Text variant="bold" style={themedStyles.title}>
                  {title}
                </Text>
                <TouchableOpacity
                  onPress={onClose}
                  style={themedStyles.closeBtn}
                >
                  <X size={20} color={COLORS.textMuted} />
                </TouchableOpacity>
              </View>

              <View style={themedStyles.body}>
                {description && (
                  <Text style={themedStyles.description}>{description}</Text>
                )}
                {children}
              </View>

              <View style={themedStyles.footer}>
                {secondaryAction && (
                  <TouchableOpacity
                    onPress={secondaryAction.onPress}
                    style={themedStyles.secondaryBtn}
                  >
                    <Text style={themedStyles.secondaryBtnText}>
                      {secondaryAction.label}
                    </Text>
                  </TouchableOpacity>
                )}
                {primaryAction && (
                  <Button
                    title={primaryAction.label}
                    onPress={primaryAction.onPress}
                    loading={primaryAction.loading}
                    variant={primaryAction.variant || "primary"}
                    style={themedStyles.primaryBtn}
                  />
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const getThemedStyles = (COLORS: any) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
    },
    content: {
      backgroundColor: COLORS.surface,
      borderRadius: BORDER_RADIUS.xl,
      width: "100%",
      maxWidth: 400,
      padding: 24,
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    title: {
      fontSize: 20,
      color: COLORS.text,
    },
    closeBtn: {
      padding: 4,
    },
    body: {
      marginBottom: 24,
    },
    description: {
      color: COLORS.textMuted,
      fontSize: 16,
      lineHeight: 24,
    },
    footer: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: 12,
    },
    primaryBtn: {
      flex: 1,
    },
    secondaryBtn: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    secondaryBtnText: {
      color: COLORS.textMuted,
      fontWeight: "bold",
    },
  });
