import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#090909',
          borderTopColor: 'rgba(255,255,255,0.08)',
          height: 56 + bottom,
          paddingBottom: bottom,
        },
        tabBarActiveTintColor: '#ff2c6d',
        tabBarInactiveTintColor: '#8c8c8c',
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Player' }} />
      <Tabs.Screen name="schedule" options={{ title: 'Schedule' }} />
      <Tabs.Screen name="about" options={{ title: 'About the radio' }} />
    </Tabs>
  );
}
