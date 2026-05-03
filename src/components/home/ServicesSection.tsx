import React from 'react';
import { View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { BORDER_RADIUS } from '../../constants/theme';
import { useServices } from '../../hooks/useServices';
import { Text } from '../ui/Typography';
import { useTheme } from '../common/ThemeProvider';

interface ServicesSectionProps {
  onServicePress: () => void;
}

export const ServicesSection = ({ onServicePress }: ServicesSectionProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const { data: services, isLoading } = useServices();

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.servicesSection}>
      <Text variant="bold" style={themedStyles.sectionTitle}>
        {t('home.services.title')}
      </Text>
      <View style={themedStyles.servicesGrid}>
        {services?.map((service) => (
          <TouchableOpacity 
            key={service.id} 
            style={themedStyles.serviceItem}
            onPress={onServicePress}
          >
            <View style={themedStyles.serviceIconContainer}>
              <Scissors color={COLORS.primary} size={20} />
            </View>
            <Text variant="bold" style={themedStyles.serviceItemTitle}>
              {service.name}
            </Text>
            {service.description && (
              <Text numberOfLines={1} style={themedStyles.serviceDescription}>
                {service.description}
              </Text>
            )}
            <Text style={themedStyles.serviceItemSubtitle}>
              {service.price} {t("currency")}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  servicesSection: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  loaderContainer: {
    padding: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 16,
    color: COLORS.text,
  },
  servicesGrid: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  serviceItem: {
    width: '48%',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  serviceIconContainer: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  serviceItemTitle: {
    fontSize: 14,
    marginBottom: 4,
    color: COLORS.text,
  },
  serviceDescription: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginBottom: 4,
  },
  serviceItemSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
});

const styles = StyleSheet.create({
  loaderContainer: {
    padding: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
