import { User } from './api.types';

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  verifyOTP: (email: string, code: string, action: 'login' | 'register' | 'passwordReset') => Promise<void>;
  logout: () => Promise<void>;
  setLoading: (loading: boolean) => void;
}

export interface RegisterFormData {
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  tosAccept: boolean;
  privacyPolicyAccept: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
}
