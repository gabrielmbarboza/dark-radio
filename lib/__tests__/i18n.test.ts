import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';

import i18n, {
  loadLanguagePreference,
  resolveLanguage,
  setLanguagePreference,
} from '../i18n';

describe('resolveLanguage', () => {
  it('maps supported language codes and falls back to English', () => {
    expect(resolveLanguage('pt')).toBe('pt');
    expect(resolveLanguage('es')).toBe('es');
    expect(resolveLanguage('en')).toBe('en');
    expect(resolveLanguage('fr')).toBe('en');
    expect(resolveLanguage(null)).toBe('en');
  });
});

describe('language preference', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('applies and persists an explicit language', async () => {
    await setLanguagePreference('es');
    expect(i18n.language).toBe('es');
    expect(await loadLanguagePreference()).toBe('es');
  });

  it('follows the device language when set to system', async () => {
    (Localization.getLocales as jest.Mock).mockReturnValue([{ languageCode: 'pt' }]);
    await setLanguagePreference('system');
    expect(i18n.language).toBe('pt');
    expect(await loadLanguagePreference()).toBe('system');
  });

  it('defaults to system when nothing was saved', async () => {
    expect(await loadLanguagePreference()).toBe('system');
  });

  it('has the same keys in every language', () => {
    const keys = (l: string) => Object.keys(i18n.getResourceBundle(l, 'translation')).sort();
    expect(keys('pt')).toEqual(keys('en'));
    expect(keys('es')).toEqual(keys('en'));
  });
});
