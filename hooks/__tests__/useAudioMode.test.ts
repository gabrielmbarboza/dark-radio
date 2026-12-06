import { renderHook, waitFor } from '@testing-library/react-native';
import { setAudioModeAsync } from 'expo-audio';

import { useAudioMode } from '../useAudioMode';

const mockedSetAudioModeAsync = setAudioModeAsync as jest.Mock;

describe('useAudioMode', () => {
  beforeEach(() => {
    mockedSetAudioModeAsync.mockReset();
    mockedSetAudioModeAsync.mockResolvedValue(undefined);
  });

  it('starts as not ready and configures background playback audio mode', async () => {
    const { result } = await renderHook(() => useAudioMode());

    await waitFor(() => {
      expect(result.current.ready).toBe(true);
    });

    expect(mockedSetAudioModeAsync).toHaveBeenCalledWith(
      expect.objectContaining({
        shouldPlayInBackground: true,
        playsInSilentMode: true,
      })
    );
  });
});
