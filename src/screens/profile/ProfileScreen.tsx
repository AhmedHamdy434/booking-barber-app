import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { LogOut } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { ProfileHeader } from '../../components/profile/ProfileHeader';
import { ProfileStats } from '../../components/profile/ProfileStats';
import { ProfileMenu } from '../../components/profile/ProfileMenu';

export const ProfileScreen = () => {
  const { t } = useTranslation();
  const { profile, user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.flex1}>
        <ProfileHeader 
          fullName={profile?.full_name} 
          email={user?.email} 
          role={profile?.role} 
        />

        <ProfileStats />

        <ProfileMenu />

        <View style={styles.actionsContainer}>
          <Button 
            title={t('profile.logout')} 
            variant="secondary" 
            onPress={signOut}
            icon={<LogOut size={20} color="#737373" />}
          />
          <Text style={styles.versionText}>{t('profile.version')}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 48,
  },
  flex1: {
    flex: 1,
  },
  actionsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  versionText: {
    color: COLORS.textMuted,
    textAlign: 'center',
    fontSize: 12,
    marginTop: 24,
  },
});
