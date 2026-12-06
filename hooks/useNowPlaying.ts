import { useEffect, useState } from 'react';

import { addToHistory, fetchCover, STATUS_URL } from '../lib/darkradio';

const POLL_MS = 15000;

export function useNowPlaying() {
  const [tracks, setTracks] = useState<string[]>([]);
  const [cover, setCover] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const res = await fetch(STATUS_URL);
        const { currentTrack } = await res.json();
        if (active && currentTrack) setTracks((t) => addToHistory(t, currentTrack));
      } catch {
        // keep showing the last known track
      }
    };
    poll();
    const id = setInterval(poll, POLL_MS);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const track = tracks[0] ?? null;
  useEffect(() => {
    let active = true;
    setCover(null);
    if (track) fetchCover(track).then((c) => active && setCover(c));
    return () => {
      active = false;
    };
  }, [track]);

  return { track, cover, history: tracks.slice(1) };
}
