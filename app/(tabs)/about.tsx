import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GothicBackground } from '../../components/GothicBackground';
import {
  LanguagePreference,
  loadLanguagePreference,
  setLanguagePreference,
} from '../../lib/i18n';

const OPTIONS: { value: LanguagePreference; label?: string }[] = [
  { value: 'system' },
  { value: 'en', label: 'English' },
  { value: 'pt', label: 'Português' },
  { value: 'es', label: 'Español' },
];

export default function AboutScreen() {
  const { t } = useTranslation();
  const [pref, setPref] = useState<LanguagePreference>('system');

  useEffect(() => {
    loadLanguagePreference().then(setPref);
  }, []);

  const choose = (value: LanguagePreference) => {
    setPref(value);
    setLanguagePreference(value);
  };

  return (
    <GothicBackground>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>{t('eyebrow')}</Text>
          <Text style={styles.title}>Dark Radio</Text>
          <Text style={styles.paragraph}>{t('aboutP1')}</Text>
          <Text style={styles.paragraph}>{t('aboutP2')}</Text>

          <Text style={styles.langLabel}>{t('language')}</Text>
          <View style={styles.langRow}>
            {OPTIONS.map((o) => (
              <Pressable
                key={o.value}
                accessibilityRole="button"
                accessibilityState={{ selected: pref === o.value }}
                onPress={() => choose(o.value)}
                style={[styles.langChip, pref === o.value && styles.langChipActive]}
              >
                <Text style={styles.langText}>{o.label ?? t('system')}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </GothicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 390,
    padding: 24,
    borderRadius: 24,
    backgroundColor: 'rgba(9,9,9,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  eyebrow: {
    color: '#b43b5e',
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#f2f2f2',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  paragraph: {
    color: '#b3b3b3',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  infoGrid: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    marginTop: 8,
  },
  infoBox: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  infoLabel: {
    color: '#8c8c8c',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  infoValue: {
    color: '#f2f2f2',
    fontSize: 14,
    fontWeight: '600',
  },
  langLabel: { color: '#8c8c8c', fontSize: 12, letterSpacing: 1, marginBottom: 8 },
  langRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  langChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  langChipActive: { backgroundColor: '#ff2c6d' },
  langText: { color: '#f2f2f2', fontSize: 13 },
});
