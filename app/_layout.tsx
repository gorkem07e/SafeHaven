import { Stack } from 'expo-router';
import { LanguageProvider } from '@/i18n/LanguageContext';

export default function Layout() {
  return (
    <LanguageProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </LanguageProvider>
  );
}




