import React from "react";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Text } from "@/components/ui/Typography";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/components/common/ThemeProvider";
import { changeLanguage } from "@/i18n";
import {
  LucideIcon,
  Moon,
  Sun,
  Monitor,
  Languages,
  Check,
} from "lucide-react-native";
import { ThemeMode } from "@/constants/theme";

export const SettingsScreen = () => {
  const { t, i18n } = useTranslation();
  const { mode, setMode, currentTheme, fonts } = useTheme();

  const themeOptions: { label: string; value: ThemeMode; icon: LucideIcon }[] =
    [
      { label: t("common.light"), value: "light", icon: Sun },
      { label: t("common.dark"), value: "dark", icon: Moon },
      { label: t("common.system"), value: "system", icon: Monitor },
    ];

  const languageOptions = [
    { label: "العربية", value: "ar" },
    { label: "English", value: "en" },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: currentTheme.background,
      padding: 20,
    },
    section: {
      marginBottom: 30,
    },
    sectionTitle: {
      fontSize: 18,
      color: currentTheme.text,
      marginBottom: 15,
    },
    optionCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: currentTheme.surface,
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: currentTheme.border,
    },
    activeOptionCard: {
      borderColor: currentTheme.primary,
      backgroundColor: currentTheme.surface,
    },
    optionText: {
      flex: 1,
      fontSize: 16,
      color: currentTheme.text,
      marginHorizontal: 15,
    },
    activeOptionText: {
      color: currentTheme.primary,
      fontWeight: "bold",
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text
          variant="bold"
          style={styles.sectionTitle}
          accessibilityRole="header"
        >
          {t("common.theme")}
        </Text>
        {themeOptions.map((option) => {
          const Icon = option.icon;
          const isActive = mode === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[styles.optionCard, isActive && styles.activeOptionCard]}
              onPress={() => setMode(option.value)}
              activeOpacity={0.7}
              accessibilityLabel={option.label}
              accessibilityRole="button"
            >
              <Icon
                size={24}
                color={isActive ? currentTheme.primary : currentTheme.muted}
              />
              <Text
                style={[styles.optionText, isActive && styles.activeOptionText]}
              >
                {option.label}
              </Text>
              {isActive && <Check size={20} color={currentTheme.primary} />}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.section}>
        <Text
          variant="bold"
          style={styles.sectionTitle}
          accessibilityRole="header"
        >
          {t("common.language")}
        </Text>
        {languageOptions.map((option) => {
          const isActive = i18n.language === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[styles.optionCard, isActive && styles.activeOptionCard]}
              onPress={() => changeLanguage(option.value as "ar" | "en")}
              activeOpacity={0.7}
              accessibilityLabel={option.label}
              accessibilityRole="button"
            >
              <Languages
                size={24}
                color={isActive ? currentTheme.primary : currentTheme.muted}
              />
              <Text
                style={[styles.optionText, isActive && styles.activeOptionText]}
              >
                {option.label}
              </Text>
              {isActive && <Check size={20} color={currentTheme.primary} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};
