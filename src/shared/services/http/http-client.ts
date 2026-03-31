import axios, { AxiosHeaders, type AxiosInstance } from 'axios';

import { API_BASE_URL } from '../../config/api.config';
import { authSessionStore } from '../auth/auth-session.store';

type CreateHttpClientOptions = {
  requiresAuth?: boolean;
};

function createHttpClient({ requiresAuth = false }: CreateHttpClientOptions = {}): AxiosInstance {
  const client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use(async (config) => {
    if (!requiresAuth) {
      return config;
    }

    const session = await authSessionStore.getSession();
    const token = session?.accessToken;

    if (!token) {
      return config;
    }

    const headers = AxiosHeaders.from(config.headers);
    headers.set('Authorization', `${session?.tokenType ?? 'Bearer'} ${token}`);
    config.headers = headers;

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (requiresAuth && error?.response?.status === 401) {
        await authSessionStore.clearSession();
      }

      return Promise.reject(error);
    },
  );

  return client;
}

export const publicHttpClient = createHttpClient();
export const privateHttpClient = createHttpClient({ requiresAuth: true });
