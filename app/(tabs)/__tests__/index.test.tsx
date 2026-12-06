import { fireEvent, render, screen } from '@testing-library/react-native';
import { createAudioPlayer } from 'expo-audio';

import PlayerScreen from '../index';

jest.mock('../../../hooks/useNowPlaying', () => ({
  useNowPlaying: () => ({ track: 'DARKTHRONE - Valkyrie', history: ['SODOM - Indoctrination'], cover: 'https://img/400x400bb.jpg' }),
}));

const mockedCreatePlayer = createAudioPlayer as jest.Mock;

describe('PlayerScreen', () => {
  beforeEach(() => {
    mockedCreatePlayer.mockReset();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('shows the radio title and standby status before playing', async () => {
    await render(<PlayerScreen />);

    expect(screen.getByText('Dark Radio')).toBeTruthy();
    expect(screen.getByText('On standby')).toBeTruthy();
    expect(screen.getByLabelText('Play')).toBeTruthy();
  });

  it('shows the current track and the recent tracks', async () => {
    await render(<PlayerScreen />);

    expect(screen.getByText('DARKTHRONE - Valkyrie')).toBeTruthy();
    expect(screen.getByText('SODOM - Indoctrination')).toBeTruthy();
    expect(screen.getByLabelText('Album cover').props.source).toEqual({ uri: 'https://img/400x400bb.jpg' });
  });

  it('switches to the live status and pause icon after pressing play', async () => {
    mockedCreatePlayer.mockReturnValue({ play: jest.fn(), pause: jest.fn(), remove: jest.fn() });

    await render(<PlayerScreen />);

    await fireEvent.press(screen.getByLabelText('Play'));

    expect(await screen.findByText('Live now')).toBeTruthy();
    expect(screen.getByLabelText('Pause')).toBeTruthy();
  });
});
