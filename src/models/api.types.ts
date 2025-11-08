export interface ApiResponse<T = any> {
  data: T;
  message: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

export interface RegisterRequest {
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  password: string;
  tos_accept: boolean;
  privacy_policy_accept: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface VerifyOTPRequest {
  email: string;
  action: 'login' | 'register' | 'passwordReset';
  code: string;
}

export interface AuthResponse {
  token: string;
  refresh_token?: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
}
