import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@booking_app_theme_mode';
const LANGUAGE_KEY = '@booking_app_language';

export const storage = {
  saveThemeMode: async (mode: string) => {
    try {
      await AsyncStorage.setItem(THEME_KEY, mode);
    } catch (e) {
      console.error('Failed to save theme mode', e);
    }
  },
  getThemeMode: async () => {
    try {
      return await AsyncStorage.getItem(THEME_KEY);
    } catch (e) {
      console.error('Failed to get theme mode', e);
      return null;
    }
  },
  saveLanguage: async (language: string) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_KEY, language);
    } catch (e) {
      console.error('Failed to save language', e);
    }
  },
  getLanguage: async () => {
    try {
      return await AsyncStorage.getItem(LANGUAGE_KEY);
    } catch (e) {
      console.error('Failed to get language', e);
      return null;
    }
  },
};
