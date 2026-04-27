import React from 'react';
import { View, TouchableOpacity, ViewProps, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  glass?: boolean;
}

export const Card = ({ children, onPress, style, glass = false, ...props }: CardProps) => {
  const Container = onPress ? TouchableOpacity : View;
  const containerProps = onPress ? { activeOpacity: 0.8, onPress } : {};

  const content = (
    <View 
      style={[
        styles.card,
        !glass && styles.bgCard,
        style
      ]} 
      {...props}
    >
      {children}
    </View>
  );

  if (glass) {
    return (
      <Container {...containerProps} style={[styles.container, styles.overflowHidden]}>
        <BlurView intensity={20} tint="dark" style={styles.p0}>
          {content}
        </BlurView>
      </Container>
    );
  }

  return <Container {...containerProps} style={styles.container}>{content}</Container>;
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDER_RADIUS.xl,
  },
  overflowHidden: {
    overflow: 'hidden',
  },
  card: {
    borderRadius: BORDER_RADIUS.xl,
    padding: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  bgCard: {
    backgroundColor: COLORS.card,
  },
  p0: {
    padding: 0,
  },
});

