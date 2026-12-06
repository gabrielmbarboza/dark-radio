import { useEffect, useState } from 'react';
import { setAudioModeAsync } from 'expo-audio';

export function useAudioMode() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const configureAudio = async () => {
      await setAudioModeAsync({
        allowsRecording: false,
        shouldPlayInBackground: true,
        interruptionMode: 'duckOthers',
        playsInSilentMode: true,
      });

      if (!cancelled) {
        setReady(true);
      }
    };

    configureAudio();

    return () => {
      cancelled = true;
    };
  }, []);

  return { ready };
}
