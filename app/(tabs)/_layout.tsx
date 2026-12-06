import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();
  const { t } = useTranslation();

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
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabPlayer'),
          tabBarIcon: ({ color, size }) => <Ionicons name="play-circle" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: t('tabSchedule'),
          tabBarIcon: ({ color, size }) => <Ionicons name="calendar" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: t('tabAbout'),
          tabBarIcon: ({ color, size }) => <Ionicons name="information-circle" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
