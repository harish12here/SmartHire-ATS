import { useApiMutation, useApiQuery } from './useApi';
import type { AuthResponse, LoginCredentials, RegisterData, User } from '../types';

/**
 * Auth API Hooks
 * Dynamically generated hooks for authentication operations
 */

export function useLogin(options?: { onSuccess?: (data: AuthResponse) => void }) {
  return useApiMutation<AuthResponse>('/auth/login', options);
}

export function useRegister(options?: { onSuccess?: (data: AuthResponse) => void }) {
  return useApiMutation<AuthResponse>('/auth/register', options);
}

export function useCurrentUser(options?: { enabled?: boolean }) {
  return useApiQuery<User>('/auth/me', undefined, {
    enabled: options?.enabled !== false,
  });
}

export function useChangePassword(options?: { onSuccess?: () => void }) {
  return useApiMutation('/auth/change-password', options);
}
