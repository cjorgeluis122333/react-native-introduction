import { StatusBar } from 'expo-status-bar';

import { HomeScreen } from '../features/home/presentation/screens/HomeScreen';
import { AppProviders } from './providers/AppProviders';

export function AppRoot() {
  return (
    <AppProviders>
      <StatusBar style="dark" />
      <HomeScreen />
    </AppProviders>
  );
}
