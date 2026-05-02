import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface ServicesSectionProps {
  onServicePress: () => void;
}

export const ServicesSection = ({ onServicePress }: ServicesSectionProps) => {
  const { t } = useTranslation();

  const services = [
    { name: t('home.services.items.haircut'), key: 'haircut' },
    { name: t('home.services.items.beard_trim'), key: 'beard_trim' },
    { name: t('home.services.items.shave'), key: 'shave' },
    { name: t('home.services.items.full_grooming'), key: 'full_grooming' }
  ];

  return (
    <View style={styles.servicesSection}>
      <Text style={styles.sectionTitle}>
        {t('home.services.title')}
      </Text>
      <View style={styles.servicesGrid}>
        {services.map((service, i) => (
          <TouchableOpacity 
            key={i} 
            style={styles.serviceItem}
            onPress={onServicePress}
          >
            <View style={styles.serviceIconContainer}>
              <Scissors color={COLORS.primary} size={20} />
            </View>
            <Text style={styles.serviceItemTitle}>
              {service.name}
            </Text>
            <Text style={styles.serviceItemSubtitle}>
              {t('home.services.premium_styling')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  servicesSection: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'auto',
  },
  servicesGrid: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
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
    alignSelf: 'flex-start',
  },
  serviceItemTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'auto',
  },
  serviceItemSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'auto',
  },
});
