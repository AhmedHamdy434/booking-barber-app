import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BORDER_RADIUS } from '../../constants/theme';
import { useTheme } from '../common/ThemeProvider';

interface ProfileHeaderProps {
  fullName?: string;
  email?: string;
  role?: string;
}

export const ProfileHeader = ({ fullName, email, role }: ProfileHeaderProps) => {
  const { currentTheme: COLORS } = useTheme();

  const themedStyles = getThemedStyles(COLORS);

  return (
    <View style={themedStyles.header}>
      <View style={themedStyles.avatarContainer}>
        <Text style={themedStyles.avatarText}>
          {fullName ? fullName[0].toUpperCase() : 'U'}
        </Text>
      </View>
      <Text style={themedStyles.profileName}>{fullName}</Text>
      <Text style={themedStyles.emailText}>{email}</Text>
      <View style={themedStyles.roleBadge}>
        <Text style={themedStyles.roleText}>{role}</Text>
      </View>
    </View>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    marginBottom: 16,
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 30,
    fontWeight: 'bold',
  },
  profileName: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  emailText: {
    color: COLORS.textMuted,
    marginTop: 4,
  },
  roleBadge: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
    marginTop: 12,
  },

  roleText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
