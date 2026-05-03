import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "@/components/ui/Typography";
import { Bell } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { BORDER_RADIUS } from "@/constants/theme";
import { useTheme } from "@/components/common/ThemeProvider";

interface HomeHeaderProps {
  userName: string;
}

export const HomeHeader = ({ userName }: HomeHeaderProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.header}>
      <View>
        <Text style={themedStyles.welcomeText}>{t("home.welcome_back")}</Text>
        <Text variant="bold" style={themedStyles.profileName}>
          {userName || t("home.default_user")}
        </Text>
      </View>
      <TouchableOpacity style={themedStyles.notificationBtn}>
        <Bell color={COLORS.text} size={20} />
      </TouchableOpacity>
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  welcomeText: {
    color: COLORS.muted,
    fontSize: 14,
  },
  profileName: {
    fontSize: 24,
    color: COLORS.text,
  },
  notificationBtn: {
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
