import { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { useAudioMode } from '../hooks/useAudioMode';
import { applySavedLanguage } from '../lib/i18n';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { ready } = useAudioMode();

  useEffect(() => {
    applySavedLanguage();
  }, []);

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
