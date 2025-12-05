// app/_layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme'; // kalau gak dipakai, boleh pakai dari 'react-native'

export const unstable_settings = {
  // optional: route pertama yang dibuka
  initialRouteName: 'login',   // atau 'index' kalau mau
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* halaman awal */}
        <Stack.Screen name="index" options={{ headerShown: false }} />

        {/* login & home yang barusan kita bikin */}
        <Stack.Screen name="login" options={{ title: 'Login' }} />
        <Stack.Screen name="home" options={{ title: 'Home' }} />

        {/* modal (kalau kamu pakai) */}
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Modal' }}
        />
      </Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
