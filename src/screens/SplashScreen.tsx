import React, { useEffect, useRef } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Animated } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { useTheme } from '../components/common/ThemeProvider';

export const SplashScreen = () => {
  const { currentTheme: COLORS } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const themedStyles = getThemedStyles(COLORS);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  return (
    <View style={themedStyles.container}>
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Scissors color={COLORS.primary} size={80} />
      </Animated.View>
      <Text style={themedStyles.title}>
        BARBER<Text style={themedStyles.primaryText}>SHOP</Text>
      </Text>
      <ActivityIndicator color={COLORS.primary} style={themedStyles.loader} />
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 24,
    letterSpacing: 2,
  },
  primaryText: {
    color: COLORS.primary,
  },
  loader: {
    marginTop: 40,
  },
});
