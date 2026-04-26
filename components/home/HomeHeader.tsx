import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Bell } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { BORDER_RADIUS } from '../../constants/theme';
import { useTheme } from '../../src/components/common/ThemeProvider';

interface HomeHeaderProps {
  userName: string;
}

export const HomeHeader = ({ userName }: HomeHeaderProps) => {
  const { currentTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const styles = StyleSheet.create({
    header: {
      paddingHorizontal: 24,
      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 32,
    },
    welcomeText: {
      color: currentTheme.muted,
      fontSize: 14,
      fontFamily: i18n.language === 'ar' ? 'Cairo_400Regular' : 'Inter_400Regular',
      textAlign: i18n.language === 'ar' ? 'right' : 'left',
    },
    profileName: {
      color: currentTheme.text,
      fontSize: 24,
      fontWeight: 'bold',
      fontFamily: i18n.language === 'ar' ? 'Cairo_700Bold' : 'Inter_700Bold',
      textAlign: i18n.language === 'ar' ? 'right' : 'left',
    },
    notificationBtn: {
      backgroundColor: currentTheme.surface,
      padding: 12,
      borderRadius: BORDER_RADIUS.full,
      borderWidth: 1,
      borderColor: currentTheme.border,
    },
  });

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.welcomeText}>{t('home.welcome_back')}</Text>
        <Text style={styles.profileName}>{userName || 'Groomer'}</Text>
      </View>
      <TouchableOpacity style={styles.notificationBtn}>
        <Bell color={currentTheme.text} size={20} />
      </TouchableOpacity>
    </View>
  );
};
