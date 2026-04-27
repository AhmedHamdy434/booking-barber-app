import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../../constants/theme';

interface StepProgressBarProps {
  currentStep: number;
}

export const StepProgressBar = ({ currentStep }: StepProgressBarProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const steps = [
    t('booking_flow.steps.labels.service'),
    t('booking_flow.steps.labels.barber'),
    t('booking_flow.steps.labels.time')
  ];

  return (
    <View style={[styles.container, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
      {steps.map((step, index) => {
        const isActive = index <= currentStep;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step}>
            <View style={styles.stepWrapper}>
              <View 
                style={[
                  styles.circle, 
                  isActive ? styles.circleActive : styles.circleInactive
                ]}
              >
                {isActive && <View style={styles.innerCircle} />}
              </View>
              <Text 
                style={[
                  styles.stepLabel, 
                  isActive ? styles.labelActive : styles.labelInactive
                ]}
              >
                {step}
              </Text>
            </View>
            {!isLast && (
              <View 
                style={[
                  styles.line, 
                  index < currentStep ? styles.lineActive : styles.lineInactive,
                  { marginTop: -20 } // Keep consistent with original
                ]} 
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  stepWrapper: {
    alignItems: 'center',
    zIndex: 1,
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  circleActive: {
    borderColor: COLORS.primary,
  },
  circleInactive: {
    borderColor: COLORS.border,
  },
  innerCircle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  line: {
    height: 2,
    width: 60,
    marginHorizontal: -10,
  },
  lineActive: {
    backgroundColor: COLORS.primary,
  },
  lineInactive: {
    backgroundColor: COLORS.border,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 6,
    textTransform: 'uppercase',
  },
  labelActive: {
    color: COLORS.primary,
  },
  labelInactive: {
    color: COLORS.textMuted,
  },
});
