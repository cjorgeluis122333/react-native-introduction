import { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthSessionProvider } from '../../shared/providers/AuthSessionProvider';

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SafeAreaProvider>
      <AuthSessionProvider>{children}</AuthSessionProvider>
    </SafeAreaProvider>
  );
}
