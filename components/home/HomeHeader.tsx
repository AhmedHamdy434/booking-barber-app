import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Bell } from 'lucide-react-native';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';

interface HomeHeaderProps {
  userName: string;
}

export const HomeHeader = ({ userName }: HomeHeaderProps) => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.welcomeText}>Welcome back,</Text>
        <Text style={styles.profileName}>{userName || 'Groomer'}</Text>
      </View>
      <TouchableOpacity style={styles.notificationBtn}>
        <Bell color={COLORS.text} size={20} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  welcomeText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  profileName: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  notificationBtn: {
    backgroundColor: COLORS.card,
    padding: 12,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
