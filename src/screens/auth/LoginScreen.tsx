import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { Mail, Lock } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../hooks/useAuth";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { COLORS, BORDER_RADIUS } from "../../constants/theme";
import { AuthHeader } from "../../components/auth/AuthHeader";

export const LoginScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      setError(t("auth.errors.fill_fields"));
      return;
    }
    setError("");
    setLoading(true);
    try {
      await signIn(email, password);
    } catch (err: any) {
      setError(err.message || t("auth.errors.login_failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      // behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader
          title={t("auth.login.title")}
          subtitle={t("auth.login.subtitle")}
        />

        <View>
          <Input
            label={t("auth.fields.email")}
            placeholder={t("auth.fields.email_placeholder")}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            icon={<Mail color="#737373" size={20} />}
          />
          <Input
            label={t("auth.fields.password")}
            placeholder={t("auth.fields.password_placeholder")}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            icon={<Lock color="#737373" size={20} />}
          />

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={[styles.errorText, { textAlign: "center" }]}>
                {error}
              </Text>
            </View>
          ) : null}

          <Button
            title={t("auth.login.submit")}
            onPress={handleLogin}
            loading={loading}
            style={styles.loginButton}
          />

          <View
            style={[
              styles.footer,
              { flexDirection: isRTL ? "row-reverse" : "row" },
            ]}
          >
            <Text style={styles.footerText}>{t("auth.login.footer")} </Text>
            <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
              <Text style={styles.signUpLink}>{t("auth.login.link")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    padding: 12,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: 16,
  },
  errorText: {
    color: COLORS.destructive,
    fontSize: 14,
  },
  loginButton: {
    marginTop: 16,
  },
  footer: {
    justifyContent: "center",
    marginTop: 32,
  },
  footerText: {
    color: COLORS.muted,
  },
  signUpLink: {
    color: COLORS.primary,
    fontWeight: "bold",
    marginHorizontal: 4,
  },
});
