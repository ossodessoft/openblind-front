// client/src/features/auth/types/auth.types.ts

// Usuario base del sistema (lo mínimo para empezar)
export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role?: "ADMIN" | "USER";
};

// Lo que enviamos al login (pantalla)
export type LoginPayload = {
  email: string;
  password: string;
};

// Lo que recibimos cuando el login es exitoso
export type LoginResponse = {
  token: string;
  user: AuthUser;
};

// Estado que vamos a manejar en el store
export type AuthState = {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
};
