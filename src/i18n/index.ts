import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import * as Updates from 'expo-updates';
import { storage } from '../utils/storage';

import en from './en.json';
import ar from './ar.json';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

export const initI18n = async () => {
  const savedLanguage = await storage.getLanguage();
  const defaultLanguage = savedLanguage || 'ar'; // Arabic as default per requirement

  await i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: defaultLanguage,
      fallbackLng: 'ar',
      interpolation: {
        escapeValue: false,
      },
      compatibilityJSON: 'v4',
    });

  // Ensure initial RTL state matches the language
  const isRTL = defaultLanguage === 'ar';
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    // Note: On first launch, if system is LTR and we want RTL, 
    // we might need a reload, but usually it works if done before App mount.
  }
};

export const changeLanguage = async (lng: 'ar' | 'en') => {
  await storage.saveLanguage(lng);
  await i18n.changeLanguage(lng);

  const isRTL = lng === 'ar';
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    // Required reload for RTL changes in React Native
    await Updates.reloadAsync();
  }
};

export default i18n;
