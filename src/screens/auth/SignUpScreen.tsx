import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, StyleSheet } from 'react-native';
import { Mail, Lock, User } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { BORDER_RADIUS } from '../../constants/theme';
import { AuthHeader } from '../../components/auth/AuthHeader';
import { useTheme } from '../../components/common/ThemeProvider';

export const SignUpScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp } = useAuth();

  const handleSignUp = async () => {
    if (!fullName || !email || !password) {
      setError(t('auth.errors.fill_fields'));
      return;
    }
    setError('');
    setLoading(true);
    try {
      await signUp(email, password, fullName);
    } catch (err: any) {
      setError(err.message || t('auth.errors.signup_failed'));
    } finally {
      setLoading(false);
    }
  };

  const themedStyles = getThemedStyles(COLORS);

  return (
    <KeyboardAvoidingView 
      style={themedStyles.container}
    >
      <ScrollView contentContainerStyle={themedStyles.scrollContent}>
        <AuthHeader 
          title={t('auth.signup.title')} 
          subtitle={t('auth.signup.subtitle')} 
        />

        <View>
          <Input
            label={t('auth.fields.full_name')}
            placeholder={t('auth.fields.full_name_placeholder')}
            value={fullName}
            onChangeText={setFullName}
            icon={<User color={COLORS.muted} size={20} />}
          />
          <Input
            label={t('auth.fields.email')}
            placeholder={t('auth.fields.email_placeholder')}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            icon={<Mail color={COLORS.muted} size={20} />}
          />
          <Input
            label={t('auth.fields.password')}
            placeholder={t('auth.fields.password_placeholder')}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            icon={<Lock color={COLORS.muted} size={20} />}
          />

          {error ? (
            <View style={themedStyles.errorContainer}>
              <Text style={[themedStyles.errorText, { textAlign: 'center' }]}>{error}</Text>
            </View>
          ) : null}

          <Button
            title={t('auth.signup.submit')}
            onPress={handleSignUp}
            loading={loading}
            style={themedStyles.signUpButton}
          />

          <View style={themedStyles.footer}>
            <Text style={themedStyles.footerText}>{t('auth.signup.footer')} </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={themedStyles.signInLink}>{t('auth.signup.link')}</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const getThemedStyles = (COLORS: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 12,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: 16,
  },
  errorText: {
    color: COLORS.destructive,
    fontSize: 14,
  },
  signUpButton: {
    marginTop: 16,
  },
  footer: {
    justifyContent: 'center',
    marginTop: 32,
    flexDirection: 'row',
  },
  footerText: {
    color: COLORS.muted,
  },
  signInLink: {
    color: COLORS.primary,
    fontWeight: 'bold',
    marginHorizontal: 4,
  },
});
