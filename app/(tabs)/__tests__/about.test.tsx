import { render, screen } from '@testing-library/react-native';

import { fireEvent } from '@testing-library/react-native';
import i18n from '../../../lib/i18n';
import AboutScreen from '../about';

describe('AboutScreen', () => {
  it('shows the radio name and description', async () => {
    await render(<AboutScreen />);

    expect(screen.getByText('Dark Radio')).toBeTruthy();
    expect(screen.getByText('Heavy rock • live stream')).toBeTruthy();
  });

  it('lets the user switch the app language', async () => {
    await render(<AboutScreen />);

    await fireEvent.press(screen.getByText('Español'));

    expect(i18n.language).toBe('es');
    expect(screen.getByText('Idioma')).toBeTruthy();
    await i18n.changeLanguage('en');
  });
});
