import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface ServicesSectionProps {
  onServicePress: () => void;
}

export const ServicesSection = ({ onServicePress }: ServicesSectionProps) => {
  const services = ['Haircut', 'Beard Trim', 'Shave', 'Full Grooming'];

  return (
    <View style={styles.servicesSection}>
      <Text style={styles.sectionTitle}>Our Services</Text>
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
            <Text style={styles.serviceItemTitle}>{service}</Text>
            <Text style={styles.serviceItemSubtitle}>Premium styling</Text>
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
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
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
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  serviceItemTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  serviceItemSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
});
