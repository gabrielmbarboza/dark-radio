import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../locales/en';
import es from '../locales/es';
import pt from '../locales/pt';

export type Language = 'en' | 'pt' | 'es';
export type LanguagePreference = Language | 'system';

const STORAGE_KEY = 'language';
const SUPPORTED: Language[] = ['en', 'pt', 'es'];

export const resolveLanguage = (code?: string | null): Language =>
  SUPPORTED.find((l) => l === code) ?? 'en';

const deviceLanguage = () => resolveLanguage(getLocales()[0]?.languageCode);

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, pt: { translation: pt }, es: { translation: es } },
  lng: deviceLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export async function setLanguagePreference(pref: LanguagePreference) {
  await AsyncStorage.setItem(STORAGE_KEY, pref);
  await i18n.changeLanguage(pref === 'system' ? deviceLanguage() : pref);
}

export async function loadLanguagePreference(): Promise<LanguagePreference> {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);
  return saved === 'system' || SUPPORTED.includes(saved as Language)
    ? (saved as LanguagePreference)
    : 'system';
}

// Applies the saved choice at startup.
export async function applySavedLanguage() {
  const pref = await loadLanguagePreference();
  await i18n.changeLanguage(pref === 'system' ? deviceLanguage() : pref);
}

export default i18n;
