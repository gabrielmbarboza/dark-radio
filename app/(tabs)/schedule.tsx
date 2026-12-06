import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { GothicBackground } from '../../components/GothicBackground';
import { fetchSchedule, brtNow, isOnAir, ScheduleItem } from '../../lib/darkradio';

export default function ScheduleScreen() {
  const [items, setItems] = useState<ScheduleItem[]>([]);
  const [error, setError] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    fetchSchedule(brtNow().getUTCDay())
      .then(setItems)
      .catch(() => setError(true));
  }, []);

  return (
    <GothicBackground>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{t('scheduleTitle')}</Text>
        {error ? <Text style={styles.error}>{t('scheduleError')}</Text> : null}
        {items.map((i, idx) => (
          <View
            key={`${idx}-${i.time}`}
            style={[styles.row, isOnAir(i.time) && styles.rowNow]}
          >
            {i.photo ? (
              <Image
                source={{ uri: i.photo }}
                accessibilityLabel={i.broadcaster}
                style={styles.photo}
              />
            ) : null}
            <View style={styles.info}>
              <View style={styles.timeRow}>
                <Text style={styles.time}>{i.time}</Text>
                {isOnAir(i.time) ? <Text style={styles.nowBadge}>{t('now')}</Text> : null}
              </View>
              <Text style={styles.program}>{i.program}</Text>
              <Text style={styles.broadcaster}>{i.broadcaster}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </GothicBackground>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 56 },
  title: { color: '#f2f2f2', fontSize: 24, fontWeight: '700', marginBottom: 16 },
  error: { color: '#ff8ea3', fontSize: 13 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(9,9,9,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginBottom: 10,
  },
  rowNow: { borderColor: '#ff2c6d', backgroundColor: 'rgba(255,44,109,0.12)' },
  photo: { width: 48, height: 48, borderRadius: 24 },
  info: { flex: 1 },
  timeRow: { flexDirection: 'row', gap: 8 },
  nowBadge: { fontSize: 12, color: '#ff2c6d', fontWeight: '700' },
  time: { color: '#b43b5e', fontSize: 12, letterSpacing: 1 },
  program: { color: '#f2f2f2', fontSize: 15, fontWeight: '600', marginTop: 2 },
  broadcaster: { color: '#8c8c8c', fontSize: 12, marginTop: 2 },
});
