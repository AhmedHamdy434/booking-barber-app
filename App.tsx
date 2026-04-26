import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts, Cairo_400Regular, Cairo_700Bold } from '@expo-google-fonts/cairo';
import { Inter_400Regular, Inter_700Bold } from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';

import { queryClient } from './lib/queryClient';
import { AuthProvider } from './features/auth/AuthContext';
import { RootNavigator } from './navigation/RootNavigator';
import { ThemeProvider, useTheme } from './src/components/common/ThemeProvider';
import { initI18n } from './src/i18n';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { currentTheme, mode } = useTheme();
  
  return (
    <>
      <RootNavigator />
      <StatusBar style={currentTheme.text === '#1a1a1a' ? 'dark' : 'light'} />
    </>
  );
}

export default function App() {
  const [appReady, setAppReady] = useState(false);

  let [fontsLoaded] = useFonts({
    Cairo_400Regular,
    Cairo_700Bold,
    Inter_400Regular,
    Inter_700Bold,
  });

  useEffect(() => {
    async function prepare() {
      try {
        await initI18n();
        // Artificially delay for a bit
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppReady(true);
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    if (appReady && fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [appReady, fontsLoaded]);

  if (!appReady || !fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
