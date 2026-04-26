import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight, User, Bell, CreditCard, Shield, Settings, ChevronLeft } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

export const ProfileMenu = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const menuItems = [
    { 
      icon: <User size={20} color="#737373" />, 
      label: t('profile.menu.edit_profile'), 
      sub: t('profile.menu.edit_profile_sub') 
    },
    { 
      icon: <Bell size={20} color="#737373" />, 
      label: t('profile.menu.notifications'), 
      sub: t('profile.menu.notifications_sub') 
    },
    { 
      icon: <CreditCard size={20} color="#737373" />, 
      label: t('profile.menu.payments'), 
      sub: t('profile.menu.payments_sub') 
    },
    { 
      icon: <Shield size={20} color="#737373" />, 
      label: t('profile.menu.privacy'), 
      sub: t('profile.menu.privacy_sub') 
    },
    { 
      icon: <Settings size={20} color="#737373" />, 
      label: t('profile.menu.app_settings'), 
      sub: t('profile.menu.app_settings_sub') 
    },
  ];

  return (
    <View style={styles.menuSection}>
      <Text style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}>
        {t('profile.menu.settings_section')}
      </Text>
      <Card style={styles.menuCard}>
        {menuItems.map((item, index) => (
          <TouchableOpacity 
            key={index}
            style={[
              styles.menuItem,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
              index !== menuItems.length - 1 && styles.borderBottom
            ]}
          >
            <View style={[styles.menuItemLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.menuIconContainer, isRTL ? { marginLeft: 16, marginRight: 0 } : { marginRight: 16 }]}>
                {item.icon}
              </View>
              <View>
                <Text style={[styles.menuItemLabel, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {item.label}
                </Text>
                <Text style={[styles.menuItemSub, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {item.sub}
                </Text>
              </View>
            </View>
            {isRTL ? (
              <ChevronLeft size={18} color="#404040" />
            ) : (
              <ChevronRight size={18} color="#404040" />
            )}
          </TouchableOpacity>
        ))}
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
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
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemLeft: {
    alignItems: 'center',
  },
  menuIconContainer: {
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: BORDER_RADIUS.md,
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
