import { createContext, ReactNode, useEffect, useMemo, useState } from 'react';

import { authSessionStore } from '../services/auth/auth-session.store';
import type { AuthSession } from '../types/auth.types';

type AuthSessionContextValue = {
  session: AuthSession | null;
  isAuthenticated: boolean;
  isHydrating: boolean;
  setSession: (session: AuthSession) => Promise<void>;
  clearSession: () => Promise<void>;
};

export const AuthSessionContext = createContext<AuthSessionContextValue | null>(null);

type AuthSessionProviderProps = {
  children: ReactNode;
};

export function AuthSessionProvider({ children }: AuthSessionProviderProps) {
  const [session, setSessionState] = useState<AuthSession | null>(null);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = authSessionStore.subscribe((nextSession) => {
      if (isMounted) {
        setSessionState(nextSession);
      }
    });

    authSessionStore.hydrate().finally(() => {
      if (isMounted) {
        setIsHydrating(false);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const value = useMemo<AuthSessionContextValue>(
    () => ({
      session,
      isAuthenticated: Boolean(session?.accessToken),
      isHydrating,
      setSession: authSessionStore.setSession.bind(authSessionStore),
      clearSession: authSessionStore.clearSession.bind(authSessionStore),
    }),
    [isHydrating, session],
  );

  return <AuthSessionContext.Provider value={value}>{children}</AuthSessionContext.Provider>;
}
