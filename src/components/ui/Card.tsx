import React from 'react';
import { View, TouchableOpacity, ViewProps, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { BORDER_RADIUS } from '../../constants/theme';
import { useTheme } from '../common/ThemeProvider';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  glass?: boolean;
}

export const Card = ({ children, onPress, style, glass = false, ...props }: CardProps) => {
  const { currentTheme: COLORS } = useTheme();
  const Container = onPress ? TouchableOpacity : View;
  const containerProps = onPress ? { activeOpacity: 0.8, onPress } : {};

  const themedStyles = getThemedStyles(COLORS);

  const content = (
    <View 
      style={[
        themedStyles.card,
        !glass && themedStyles.bgCard,
        style
      ]} 
      {...props}
    >
      {children}
    </View>
  );

  if (glass) {
    return (
      <Container {...containerProps} style={[themedStyles.container, themedStyles.overflowHidden]}>
        <BlurView intensity={20} tint="dark" style={themedStyles.p0}>
          {content}
        </BlurView>
      </Container>
    );
  }

  return <Container {...containerProps} style={themedStyles.container}>{content}</Container>;
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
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
    borderColor: COLORS.border,
  },
  bgCard: {
    backgroundColor: COLORS.card,
  },
  p0: {
    padding: 0,
  },
});
