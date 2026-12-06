import { act, renderHook } from '@testing-library/react-native';

import { useNowPlaying } from '../useNowPlaying';

const mockFetch = (tracks: string[]) => {
  // status endpoint returns the track; any other url is the cover lookup

  let i = 0;
  (globalThis as any).fetch = jest.fn(async (url: string) => ({
    ok: true,
    json: async () =>
      url.includes('itunes')
        ? { results: [{ artworkUrl100: 'https://img/100x100bb.jpg' }] }
        : { currentTrack: tracks[Math.min(i++, tracks.length - 1)] },
  }));
};

describe('useNowPlaying', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('exposes the current track and keeps a history of earlier ones', async () => {
    mockFetch(['ONE', 'TWO']);
    const { result } = await renderHook(() => useNowPlaying());

    await act(async () => {});
    expect(result.current.track).toBe('ONE');

    await act(async () => {
      jest.advanceTimersByTime(15000);
    });
    expect(result.current.track).toBe('TWO');
    expect(result.current.history).toEqual(['ONE']);
  });

  it('looks up the cover for the current track', async () => {
    mockFetch(['ONE']);
    const { result } = await renderHook(() => useNowPlaying());
    await act(async () => {});
    expect(result.current.cover).toBe('https://img/400x400bb.jpg');
  });

  it('keeps the last track when a request fails', async () => {
    mockFetch(['ONE']);
    const { result } = await renderHook(() => useNowPlaying());
    await act(async () => {});
    (globalThis as any).fetch = jest.fn().mockRejectedValue(new Error('offline'));
    await act(async () => {
      jest.advanceTimersByTime(15000);
    });
    expect(result.current.track).toBe('ONE');
  });
});
