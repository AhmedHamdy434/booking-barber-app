import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight, User, Bell, CreditCard, Shield, Settings } from 'lucide-react-native';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

export const ProfileMenu = () => {
  const menuItems = [
    { icon: <User size={20} color="#737373" />, label: 'Edit Profile', sub: 'Change your personal info' },
    { icon: <Bell size={20} color="#737373" />, label: 'Notifications', sub: 'Manage your alerts' },
    { icon: <CreditCard size={20} color="#737373" />, label: 'Payments', sub: 'Saved cards and methods' },
    { icon: <Shield size={20} color="#737373" />, label: 'Privacy', sub: 'Data and security settings' },
    { icon: <Settings size={20} color="#737373" />, label: 'App Settings', sub: 'Language, dark mode' },
  ];

  return (
    <View style={styles.menuSection}>
      <Text style={styles.sectionTitle}>Settings</Text>
      <Card style={styles.menuCard}>
        {menuItems.map((item, index) => (
          <TouchableOpacity 
            key={index}
            style={[
              styles.menuItem,
              index !== menuItems.length - 1 && styles.borderBottom
            ]}
          >
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                {item.icon}
              </View>
              <View>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
                <Text style={styles.menuItemSub}>{item.sub}</Text>
              </View>
            </View>
            <ChevronRight size={18} color="#404040" />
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
    marginLeft: 4,
  },
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: BORDER_RADIUS.md,
    marginRight: 16,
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
