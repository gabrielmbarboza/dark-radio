import { render, screen } from '@testing-library/react-native';

import AboutScreen from '../about';

describe('AboutScreen', () => {
  it('shows the radio name and description', async () => {
    await render(<AboutScreen />);

    expect(screen.getByText('Dark Radio')).toBeTruthy();
    expect(screen.getByText('Heavy rock • live stream')).toBeTruthy();
  });
});
