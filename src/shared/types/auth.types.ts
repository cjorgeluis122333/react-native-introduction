export type AuthUser = {
  id: number | string;
  acc?: number | string;
  cedula?: number | string;
  correo?: string;
  role?: string;
  created_at?: string;
  updated_at?: string;
};

export type SocioInfo = {
  ind?: number;
  acc?: number | string;
  sincro?: number;
  cedula?: number | string;
  carnet?: string;
  nombre?: string;
  celular?: string;
  telefono?: string;
  correo?: string;
  direccion?: string;
  nacimiento?: string;
  ingreso?: string;
  ocupacion?: string;
  categoria?: string;
  cobrador?: number;
};

export type AuthSession = {
  accessToken: string;
  refreshToken?: string | null;
  tokenType?: string;
  user?: AuthUser | null;
  socioInfo?: SocioInfo | null;
};
