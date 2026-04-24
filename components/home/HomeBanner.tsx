import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { COLORS } from '../../constants/theme';

interface HomeBannerProps {
  onPress: () => void;
}

export const HomeBanner = ({ onPress }: HomeBannerProps) => {
  return (
    <View style={styles.bannerContainer}>
      <Card style={styles.bannerCard}>
        <View style={styles.z10}>
          <Text style={styles.bannerTitle}>Ready for a fresh look?</Text>
          <Text style={styles.bannerSubtitle}>Book your next session with our master barbers.</Text>
          <Button 
            title="Book Now" 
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
    position: 'relative',
    overflow: 'hidden',
  },
  z10: {
    zIndex: 10,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bannerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
  },
  bannerBtn: {
    width: 128,
    backgroundColor: COLORS.white,
  },
  bannerIcon: {
    position: 'absolute',
    right: -40,
    bottom: -40,
    opacity: 0.2,
  },
});
