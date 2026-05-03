import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import { UnifiedBookingScreen } from "./UnifiedBookingScreen";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { BookingProvider } from "../../../features/bookings/BookingContext";
import { useTheme } from "../../../components/common/ThemeProvider";

const Stack = createNativeStackNavigator();

export const BookingFlowNavigator = () => {
  const { currentTheme: COLORS } = useTheme();
  const { t } = useTranslation();

  return (
    <BookingProvider>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: COLORS.background }}
        edges={["top"]}
      >
        <StatusBar style={COLORS.text === "#1a1a1a" ? "dark" : "light"} />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.background },
            headerTintColor: COLORS.text,
            headerTitleStyle: { 
              fontWeight: "bold",
              fontFamily: "Cairo_700Bold",
            },
            headerTitleAlign: "center",
            headerShadowVisible: false,
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen
            name="UnifiedBooking"
            component={UnifiedBookingScreen}
            options={{ title: t("booking_flow.title") || t("booking_flow.steps.progress.step_1") }}
          />
        </Stack.Navigator>
      </SafeAreaView>
    </BookingProvider>
  );
};
