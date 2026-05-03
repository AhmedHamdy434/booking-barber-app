import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../common/ThemeProvider';

interface BookingTabsProps {
  activeTab: 'upcoming' | 'past';
  onTabChange: (tab: 'upcoming' | 'past') => void;
}

export const BookingTabs = ({ activeTab, onTabChange }: BookingTabsProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.tabsContainer}>
      <TouchableOpacity 
        onPress={() => onTabChange('upcoming')}
        style={[themedStyles.tab, activeTab === 'upcoming' && themedStyles.activeTab]}
      >
        <Text style={[themedStyles.tabText, activeTab === 'upcoming' ? themedStyles.activeTabText : themedStyles.inactiveTabText]}>
          {t('bookings.tabs.upcoming')}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity 
        onPress={() => onTabChange('past')}
        style={[themedStyles.tab, activeTab === 'past' && themedStyles.activeTab]}
      >
        <Text style={[themedStyles.tabText, activeTab === 'past' ? themedStyles.activeTabText : themedStyles.inactiveTabText]}>
          {t('bookings.tabs.history')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  tabsContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
    flexDirection: 'row',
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
