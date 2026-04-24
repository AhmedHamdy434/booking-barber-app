import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

interface BookingTabsProps {
  activeTab: 'upcoming' | 'past';
  onTabChange: (tab: 'upcoming' | 'past') => void;
}

export const BookingTabs = ({ activeTab, onTabChange }: BookingTabsProps) => {
  return (
    <View style={styles.tabsContainer}>
      <TouchableOpacity 
        onPress={() => onTabChange('upcoming')}
        style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
      >
        <Text style={[styles.tabText, activeTab === 'upcoming' ? styles.activeTabText : styles.inactiveTabText]}>Upcoming</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        onPress={() => onTabChange('past')}
        style={[styles.tab, activeTab === 'past' && styles.activeTab]}
      >
        <Text style={[styles.tabText, activeTab === 'past' ? styles.activeTabText : styles.inactiveTabText]}>History</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontWeight: 'bold',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  inactiveTabText: {
    color: COLORS.textMuted,
  },
});
