import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { GothicBackground } from '../../components/GothicBackground';
import { SoundWave } from '../../components/SoundWave';
import { useNowPlaying } from '../../hooks/useNowPlaying';
import { useRadioStream } from '../../hooks/useRadioStream';

export default function PlayerScreen() {
  const { playing, loading, error, togglePlayback } = useRadioStream();
  const { track, history, cover } = useNowPlaying();
  const { t } = useTranslation();

  return (
    <GothicBackground>
      <View style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.phoneFrame}>
          <View style={styles.card}>
            <Image
              source={cover ? { uri: cover } : require('../../assets/logo.jpg')}
              accessibilityLabel={cover ? t('albumCover') : t('logo')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.eyebrow}>{t('eyebrow')}</Text>
            <Text style={styles.title}>Dark Radio</Text>
            <Text style={styles.subtitle}>{track ?? t('tagline')}</Text>

            <View style={styles.statusPill}>
              <View style={[styles.statusDot, playing && styles.liveDot]} />
              <Text style={styles.statusTextPill}>
                {loading ? t('connecting') : playing ? t('liveNow') : t('standby')}
              </Text>
            </View>

            <Pressable
              onPress={togglePlayback}
              accessibilityRole="button"
              accessibilityLabel={playing ? t('pause') : t('play')}
              style={[styles.playButton, playing && styles.playButtonActive]}
            >
              {playing ? (
                <View style={styles.pauseIcon}>
                  <View style={styles.pauseBar} />
                  <View style={styles.pauseBar} />
                </View>
              ) : (
                <View style={styles.playTriangle} />
              )}
            </Pressable>

            <View style={styles.soundWave}>
              <SoundWave playing={playing} />
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            {history.length > 0 ? (
              <View style={styles.history}>
                <Text style={styles.infoLabel}>{t('recentlyPlayed')}</Text>
                {history.map((item, i) => (
                  <Text key={`${i}-${item}`} style={styles.historyItem} numberOfLines={1}>
                    {item}
                  </Text>
                ))}
              </View>
            ) : null}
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
  phoneFrame: {
    width: '100%',
    maxWidth: 390,
    padding: 16,
    borderRadius: 32,
    backgroundColor: 'rgba(18,18,18,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 10,
  },
  card: {
    padding: 24,
    borderRadius: 24,
    backgroundColor: 'rgba(9,9,9,0.85)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 12,
    marginBottom: 16,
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
    marginBottom: 8,
  },
  subtitle: {
    color: '#b3b3b3',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 18,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.07)',
    marginBottom: 20,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#666',
    marginRight: 8,
  },
  liveDot: {
    backgroundColor: '#ff2c6d',
  },
  statusTextPill: {
    color: '#f2f2f2',
    fontSize: 13,
  },
  soundWave: {
    marginBottom: 20,
  },
  playButton: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#ff2c6d',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  playButtonActive: {
    backgroundColor: '#4d4d4d',
  },
  pauseIcon: { flexDirection: 'row', gap: 6 },
  pauseBar: { width: 8, height: 28, borderRadius: 2, backgroundColor: '#fff' },
  // CSS triangle; marginLeft optically centers it in the circle
  playTriangle: {
    marginLeft: 6,
    borderTopWidth: 15,
    borderBottomWidth: 15,
    borderLeftWidth: 26,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#fff',
  },
  infoLabel: {
    color: '#8c8c8c',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  history: {
    width: '100%',
    marginBottom: 16,
  },
  historyItem: {
    color: '#b3b3b3',
    fontSize: 12,
    marginTop: 4,
  },
  errorText: {
    color: '#ff8ea3',
    fontSize: 12,
    marginBottom: 12,
    textAlign: 'center',
  },
});
