import { AxiosError } from 'axios';

import { publicHttpClient } from '../../../../shared/services/http/http-client';
import type { AuthSession, AuthUser } from '../../../../shared/types/auth.types';
import type { LoginCredentials } from '../../domain/entities/login-credentials';

const LOGIN_ENDPOINT = '/login';

type LoginResponse = {
  accessToken?: string;
  access_token?: string;
  token?: string;
  refreshToken?: string | null;
  refresh_token?: string | null;
  user?: AuthUser | null;
};

function mapResponseToSession(data: LoginResponse): AuthSession {
  const accessToken = data.accessToken ?? data.access_token ?? data.token;

  if (!accessToken) {
    throw new Error('La respuesta del login no contiene access token.');
  }

  return {
    accessToken,
    refreshToken: data.refreshToken ?? data.refresh_token ?? null,
    user: data.user ?? null,
  };
}

export async function loginRequest(credentials: LoginCredentials): Promise<AuthSession> {
  try {
    const response = await publicHttpClient.post<LoginResponse>(LOGIN_ENDPOINT, credentials);
    return mapResponseToSession(response.data);
  } catch (error) {
    if (error instanceof AxiosError) {
      const message =
        typeof error.response?.data?.message === 'string'
          ? error.response.data.message
          : 'No se pudo iniciar sesion.';

      throw new Error(message);
    }

    throw error;
  }
}
