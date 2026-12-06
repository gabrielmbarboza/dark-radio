import { act, renderHook } from '@testing-library/react-native';
import { createAudioPlayer } from 'expo-audio';

import { useRadioStream } from '../useRadioStream';

const mockedCreatePlayer = createAudioPlayer as jest.Mock;

describe('useRadioStream', () => {
  beforeEach(() => {
    mockedCreatePlayer.mockReset();
  });

  it('starts with playing, loading and error all cleared', async () => {
    const { result } = await renderHook(() => useRadioStream());

    expect(result.current.playing).toBe(false);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('creates the sound and starts playing on first toggle', async () => {
    const play = jest.fn();
    const pause = jest.fn();
    mockedCreatePlayer.mockReturnValue({ play, pause, remove: jest.fn() });

    const { result } = await renderHook(() => useRadioStream());

    await act(async () => {
      await result.current.togglePlayback();
    });

    expect(mockedCreatePlayer).toHaveBeenCalledTimes(1);
    expect(mockedCreatePlayer).toHaveBeenCalledWith({
      uri: 'https://servidor32-3.brlogic.com:8130/live?source=website',
    });
    expect(result.current.playing).toBe(true);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('sets an error and keeps playing false when the stream fails to connect', async () => {
    mockedCreatePlayer.mockImplementation(() => {
      throw new Error('network down');
    });

    const { result } = await renderHook(() => useRadioStream());

    await act(async () => {
      await result.current.togglePlayback();
    });

    expect(result.current.playing).toBe(false);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe('Não foi possível conectar à rádio.');
  });

  it('pauses on the second toggle without recreating the sound', async () => {
    const play = jest.fn();
    const pause = jest.fn();
    mockedCreatePlayer.mockReturnValue({ play, pause, remove: jest.fn() });

    const { result } = await renderHook(() => useRadioStream());

    await act(async () => {
      await result.current.togglePlayback();
    });
    await act(async () => {
      await result.current.togglePlayback();
    });

    expect(mockedCreatePlayer).toHaveBeenCalledTimes(1);
    expect(pause).toHaveBeenCalledTimes(1);
    expect(result.current.playing).toBe(false);
  });
});
