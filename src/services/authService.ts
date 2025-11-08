import { apiClient } from '@api/client';
import { endpoints } from '@api/endpoints';
import {
  RegisterRequest,
  LoginRequest,
  VerifyOTPRequest,
  AuthResponse,
} from 'models/api.types';

class AuthService {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    return await apiClient.post<AuthResponse>(endpoints.auth.register, data);
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    return await apiClient.post<AuthResponse>(endpoints.auth.login, data);
  }

  async verifyOTP(data: VerifyOTPRequest): Promise<AuthResponse> {
    return await apiClient.post<AuthResponse>(endpoints.auth.verifyOTP, data);
  }

  async logout(): Promise<void> {
    await apiClient.post(endpoints.auth.logout);
  }
}

export const authService = new AuthService();
