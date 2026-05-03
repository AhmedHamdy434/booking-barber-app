import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight, User, Bell, CreditCard, Shield, Settings } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { BORDER_RADIUS } from '../../constants/theme';
import { useTheme } from '../common/ThemeProvider';

export const ProfileMenu = () => {
  const { t, i18n } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const isRTL  = i18n.language === "ar";

  const menuItems = [
    { 
      icon: <User size={20} color={COLORS.muted} />, 
      label: t('profile.menu.edit_profile'), 
      sub: t('profile.menu.edit_profile_sub') 
    },
    { 
      icon: <Bell size={20} color={COLORS.muted} />, 
      label: t('profile.menu.notifications'), 
      sub: t('profile.menu.notifications_sub') 
    },
    { 
      icon: <CreditCard size={20} color={COLORS.muted} />, 
      label: t('profile.menu.payments'), 
      sub: t('profile.menu.payments_sub') 
    },
    { 
      icon: <Shield size={20} color={COLORS.muted} />, 
      label: t('profile.menu.privacy'), 
      sub: t('profile.menu.privacy_sub') 
    },
    { 
      icon: <Settings size={20} color={COLORS.muted} />, 
      label: t('profile.menu.app_settings'), 
      sub: t('profile.menu.app_settings_sub') 
    },
  ];

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.menuSection}>
      <Text style={themedStyles.sectionTitle}>
        {t('profile.menu.settings_section')}
      </Text>
      <Card style={themedStyles.menuCard}>
        {menuItems.map((item, index) => (
          <TouchableOpacity 
            key={index}
            style={[
              themedStyles.menuItem,
              index !== menuItems.length - 1 && themedStyles.borderBottom
            ]}
          >
            <View style={themedStyles.menuItemLeft}>
              <View style={themedStyles.menuIconContainer}>
                {item.icon}
              </View>
              <View>
                <Text style={themedStyles.menuItemLabel}>
                  {item.label}
                </Text>
                <Text style={themedStyles.menuItemSub}>
                  {item.sub}
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color={COLORS.border} style={{ transform: [{ scaleX: isRTL ? -1 : 1 }] }} />
          </TouchableOpacity>
        ))}
      </Card>
    </View>
  );
};


const getThemedStyles = (COLORS: any) => StyleSheet.create({
  menuSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 16,
    marginHorizontal: 4,
  },
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    flexDirection: 'row',
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemLeft: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  menuIconContainer: {
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: BORDER_RADIUS.md,
    marginEnd: 16,
  },
  menuItemLabel: {
    color: COLORS.text,
    fontWeight: '600',
  },
  menuItemSub: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
});
