import React from "react";
import { View, StyleSheet } from "react-native";
import { Scissors } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { COLORS } from "@/constants/theme";
import { Text } from "@/components/ui/Typography";

interface HomeBannerProps {
  onPress: () => void;
}

export const HomeBanner = ({ onPress }: HomeBannerProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.bannerContainer}>
      <Card style={styles.bannerCard}>
        <View style={styles.z10}>
          <Text
            variant="bold"
            style={styles.bannerTitle}
          >
            {t("home.banner.title")}
          </Text>
          <Text
            style={styles.bannerSubtitle}
          >
            {t("home.banner.subtitle")}
          </Text>
          <Button
            title={t("home.banner.book_now")}
            variant="secondary"
            size="sm"
            style={styles.bannerBtn}
            onPress={onPress}
          />
        </View>
        <View style={styles.bannerIcon}>
          <Scissors color="white" size={160} />
        </View>
      </Card>
    </View>
  );
};


const styles = StyleSheet.create({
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
