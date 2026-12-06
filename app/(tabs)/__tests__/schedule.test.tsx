import { render, screen, waitFor } from '@testing-library/react-native';

jest.mock('../../../lib/darkradio', () => ({
  ...jest.requireActual('../../../lib/darkradio'),
  isOnAir: (t: string) => t.startsWith('12:00'),
}));

import ScheduleScreen from '../schedule';

describe('ScheduleScreen', () => {
  it('lists programs with time and broadcaster', async () => {
    (globalThis as any).fetch = jest.fn(async () => ({
      ok: true,
      text: async () =>
        '<div id="program-schedule-1"><div class="schedule-time-value"><div>12:00 - 13:00</div></div>' +
        '<div class="program-name"><a href="/x">POWER THRASHING</a></div>' +
        '<img src="https://cdn/r.png"><strong class="broadcaster-name"> Reinaldo </strong></div>' +
        '<div id="program-schedule-2"><div class="schedule-time-value"><div>13:00 - 14:00</div></div>' +
        '<div class="program-name"><a href="/y">OTHER</a></div>' +
        '<strong class="broadcaster-name"> Bob </strong></div>',
    }));

    await render(<ScheduleScreen />);

    await waitFor(() => expect(screen.getByText('POWER THRASHING')).toBeTruthy());
    expect(screen.getByText('12:00 - 13:00')).toBeTruthy();
    expect(screen.getByText('Reinaldo')).toBeTruthy();
    expect(screen.getByLabelText('Reinaldo').props.source).toEqual({ uri: 'https://cdn/r.png' });
    expect(screen.getAllByText('Now')).toHaveLength(1);
  });

  it('shows an error message when the schedule cannot be loaded', async () => {
    (globalThis as any).fetch = jest.fn().mockRejectedValue(new Error('offline'));
    await render(<ScheduleScreen />);
    await waitFor(() => expect(screen.getByText('Could not load the schedule.')).toBeTruthy());
  });
});
