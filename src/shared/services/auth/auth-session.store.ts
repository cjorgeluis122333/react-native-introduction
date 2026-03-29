import AsyncStorage from '@react-native-async-storage/async-storage';

import { AUTH_SESSION_STORAGE_KEY } from '../../constants/storage.constants';
import type { AuthSession } from '../../types/auth.types';

type SessionListener = (session: AuthSession | null) => void;

let currentSession: AuthSession | null = null;
let hydrated = false;
const listeners = new Set<SessionListener>();

function notify() {
  listeners.forEach((listener) => listener(currentSession));
}

async function persist(session: AuthSession | null) {
  if (session) {
    await AsyncStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session));
    return;
  }

  await AsyncStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
}

export const authSessionStore = {
  async hydrate() {
    if (hydrated) {
      return currentSession;
    }

    const rawSession = await AsyncStorage.getItem(AUTH_SESSION_STORAGE_KEY);
    currentSession = rawSession ? (JSON.parse(rawSession) as AuthSession) : null;
    hydrated = true;
    notify();

    return currentSession;
  },
  async getSession() {
    if (!hydrated) {
      await this.hydrate();
    }

    return currentSession;
  },
  async getAccessToken() {
    const session = await this.getSession();
    return session?.accessToken ?? null;
  },
  async setSession(session: AuthSession) {
    currentSession = session;
    hydrated = true;
    await persist(session);
    notify();
  },
  async clearSession() {
    currentSession = null;
    hydrated = true;
    await persist(null);
    notify();
  },
  subscribe(listener: SessionListener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
