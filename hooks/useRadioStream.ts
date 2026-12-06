import { useEffect, useRef, useState } from 'react';
import { AudioPlayer, createAudioPlayer } from 'expo-audio';

import i18n from '../lib/i18n';

const STREAM_URL = 'https://servidor32-3.brlogic.com:8130/live?source=website';

export function useRadioStream() {
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const playerRef = useRef<AudioPlayer | null>(null);

  useEffect(() => {
    return () => {
      playerRef.current?.remove();
    };
  }, []);

  const togglePlayback = async () => {
    if (playing) {
      try {
        playerRef.current?.pause();
        setPlaying(false);
      } catch (err) {
        setError(i18n.t('errorPause'));
      }
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (!playerRef.current) {
        playerRef.current = createAudioPlayer({ uri: STREAM_URL });
      }
      playerRef.current.play();

      setPlaying(true);
    } catch (err) {
      setError(i18n.t('errorConnect'));
    } finally {
      setLoading(false);
    }
  };

  return { playing, loading, error, togglePlayback };
}
