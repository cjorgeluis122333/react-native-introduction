import type { AuthSession } from '../../../../shared/types/auth.types';
import type { LoginCredentials } from '../../domain/entities/login-credentials';
import { loginRequest } from '../../infrastructure/services/auth-api.service';

export async function login(credentials: LoginCredentials): Promise<AuthSession> {
  return loginRequest(credentials);
}
