import React from "react";
import { View, StyleSheet } from "react-native";
import { Scissors } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Text } from "@/components/ui/Typography";
import { useTheme } from "../common/ThemeProvider";

interface HomeBannerProps {
  onPress: () => void;
}

export const HomeBanner = ({ onPress }: HomeBannerProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.bannerContainer}>
      <Card style={themedStyles.bannerCard}>
        <View style={themedStyles.z10}>
          <Text
            variant="bold"
            style={themedStyles.bannerTitle}
          >
            {t("home.banner.title")}
          </Text>
          <Text
            style={themedStyles.bannerSubtitle}
          >
            {t("home.banner.subtitle")}
          </Text>
          <Button
            title={t("home.banner.book_now")}
            variant="secondary"
            size="sm"
            style={themedStyles.bannerBtn}
            onPress={onPress}
          />
        </View>
        <View style={themedStyles.bannerIcon}>
          <Scissors color="white" size={160} />
        </View>
      </Card>
    </View>
  );
};


const getThemedStyles = (COLORS: any) => StyleSheet.create({
  bannerContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  bannerCard: {
    backgroundColor: COLORS.primary,
    padding: 24,
    position: "relative",
    overflow: "hidden",
  },
  z10: {
    zIndex: 10,
    alignItems: "flex-start",
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  bannerSubtitle: {
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 16,
  },
  bannerBtn: {
    width: 128,
    backgroundColor: COLORS.white,
  },
  bannerIcon: {
    position: "absolute",
    bottom: -40,
    end: -40,
    opacity: 0.2,
  },
});
