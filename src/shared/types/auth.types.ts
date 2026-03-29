export type AuthUser = {
  id?: number | string;
  name?: string;
  email?: string;
};

export type AuthSession = {
  accessToken: string;
  refreshToken?: string | null;
  user?: AuthUser | null;
};
