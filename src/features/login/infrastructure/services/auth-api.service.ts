import { AxiosError } from 'axios';

import { publicHttpClient } from '../../../../shared/services/http/http-client';
import type { AuthSession, AuthUser, SocioInfo } from '../../../../shared/types/auth.types';
import type { LoginCredentials } from '../../domain/entities/login-credentials';

const LOGIN_ENDPOINT = '/login';

type LoginResponse = {
  status?: string;
  message?: string;
  accessToken?: string;
  access_token?: string;
  token?: string;
  token_type?: string;
  refreshToken?: string | null;
  refresh_token?: string | null;
  user?: AuthUser | null;
  socio_info?: SocioInfo | null;
};

function mapResponseToSession(data: LoginResponse): AuthSession {
  const accessToken = data.accessToken ?? data.access_token ?? data.token;

  if (!accessToken) {
    throw new Error('La respuesta del login no contiene access token.');
  }

  return {
    accessToken,
    refreshToken: data.refreshToken ?? data.refresh_token ?? null,
    tokenType: data.token_type ?? 'Bearer',
    user: data.user ?? null,
    socioInfo: data.socio_info ?? null,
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
