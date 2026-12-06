import { render } from '@testing-library/react-native';

import TabsLayout from '../_layout';

const mockScreens: Record<string, any> = {};
let mockTabsProps: any;

jest.mock('expo-router', () => {
  const Tabs: any = (props: any) => {
    mockTabsProps = props;
    return props.children;
  };
  Tabs.Screen = (props: any) => {
    mockScreens[props.name] = props.options;
    return null;
  };
  return { Tabs };
});

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 34, left: 0, right: 0 }),
}));

describe('TabsLayout', () => {
  it('uses English tab titles', async () => {
    await render(<TabsLayout />);
    expect(mockScreens.about.title).toBe('About the radio');
  });

  it('keeps the tab bar above the system navigation bar', async () => {
    await render(<TabsLayout />);
    const style = mockTabsProps.screenOptions.tabBarStyle;
    expect(style.paddingBottom).toBe(34);
    expect(style.height).toBe(56 + 34);
  });

  it('gives every tab an icon', async () => {
    await render(<TabsLayout />);
    ['index', 'schedule', 'about'].forEach((name) =>
      expect(typeof mockScreens[name].tabBarIcon).toBe('function')
    );
  });
});
