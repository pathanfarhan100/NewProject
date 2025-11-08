import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, AuthState, RegisterFormData } from 'models/auth.types';
import { authService } from '@services/authService';
import { storageService } from '@services/storageService';
import { formatError } from '@utils/helpers';

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, setState] = useState<AuthState>(initialState);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async (): Promise<void> => {
    try {
      const token = await storageService.getToken();
      const user = await storageService.getUser();

      if (token && user) {
        setState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        setState({
          ...initialState,
          isLoading: false,
        });
      }
    } catch (error) {
      setState({
        ...initialState,
        isLoading: false,
      });
    }
  };

  const login = async (email: string, password: string): Promise<void> => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));
      const response = await authService.login({ email, password });
      
      await storageService.setToken(response.token);
      if (response.refresh_token) {
        await storageService.setRefreshToken(response.refresh_token);
      }
      await storageService.setUser(response.user);

      setState({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      setState((prev) => ({ ...prev, isLoading: false }));
      throw new Error(formatError(error));
    }
  };

  const register = async (data: RegisterFormData): Promise<void> => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));
      
      const registerData = {
        email: data.email,
        username: data.username,
        first_name: data.firstName,
        last_name: data.lastName,
        password: data.password,
        tos_accept: data.tosAccept,
        privacy_policy_accept: data.privacyPolicyAccept,
      };

      await authService.register(registerData);
      setState((prev) => ({ ...prev, isLoading: false }));
    } catch (error) {
      setState((prev) => ({ ...prev, isLoading: false }));
      throw new Error(formatError(error));
    }
  };

  const verifyOTP = async (
    email: string,
    code: string,
    action: 'login' | 'register' | 'passwordReset'
  ): Promise<void> => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));
      const response = await authService.verifyOTP({ email, code, action });

      await storageService.setToken(response.token);
      if (response.refresh_token) {
        await storageService.setRefreshToken(response.refresh_token);
      }
      await storageService.setUser(response.user);

      setState({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      setState((prev) => ({ ...prev, isLoading: false }));
      throw new Error(formatError(error));
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await storageService.clearAuth();
      setState({
        ...initialState,
        isLoading: false,
      });
    }
  };

  const setLoading = (loading: boolean): void => {
    setState((prev) => ({ ...prev, isLoading: loading }));
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        verifyOTP,
        logout,
        setLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
