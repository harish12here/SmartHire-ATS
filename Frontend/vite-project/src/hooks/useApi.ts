import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import { buildPath } from '../api/apiRegistry';
import type { AxiosError } from 'axios';

interface UseApiQueryOptions {
  enabled?: boolean;
  staleTime?: number;
  cacheTime?: number;
  retry?: boolean | number;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

interface UseApiMutationOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

/**
 * Dynamic hook factory for GET requests
 * Reduces boilerplate for query operations
 */
export function useApiQuery<T = any>(
  endpoint: string,
  params?: Record<string, any>,
  options?: UseApiQueryOptions
) {
  const path = buildPath(endpoint, params);

  return useQuery<T>({
    queryKey: [path, params],
    queryFn: async () => {
      const { data } = await apiClient.get<T>(path);
      return data;
    },
    enabled: options?.enabled !== false,
    staleTime: options?.staleTime ?? 5 * 60 * 1000, // 5 minutes default
    gcTime: options?.cacheTime ?? 10 * 60 * 1000, // 10 minutes default
    retry: options?.retry ?? 1,
    throwOnError: false,
  });
}

/**
 * Dynamic hook factory for POST requests
 * Reduces boilerplate for mutation operations
 */
export function useApiMutation<TData = any, TError = AxiosError>(
  endpoint: string,
  options?: UseApiMutationOptions
) {
  const queryClient = useQueryClient();

  return useMutation<TData, TError, Record<string, any>>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post(endpoint, payload);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(); // Invalidate all queries
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}

/**
 * Dynamic hook factory for PUT requests (updates)
 */
export function useApiUpdateMutation<TData = any, TError = AxiosError>(
  endpoint: string,
  options?: UseApiMutationOptions
) {
  const queryClient = useQueryClient();

  return useMutation<TData, TError, Record<string, any>>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.put(endpoint, payload);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(); // Invalidate all queries
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}

/**
 * Dynamic hook factory for DELETE requests
 */
export function useApiDeleteMutation<TData = any, TError = AxiosError>(
  endpoint: string,
  options?: UseApiMutationOptions
) {
  const queryClient = useQueryClient();

  return useMutation<TData, TError, Record<string, any>>({
    mutationFn: async () => {
      const { data } = await apiClient.delete(endpoint);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(); // Invalidate all queries
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}

/**
 * Generic hook for any API operation
 * Auto-determines method and behavior
 */
export function useApi<T = any>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  params?: Record<string, any>,
  options?: UseApiQueryOptions | UseApiMutationOptions
) {
  if (method === 'GET') {
    return useApiQuery<T>(endpoint, params, options as UseApiQueryOptions);
  }

  // For mutations, return the mutation hook with the method info
  switch (method) {
    case 'POST':
      return useApiMutation<T>(endpoint, options as UseApiMutationOptions);
    case 'PUT':
      return useApiUpdateMutation<T>(endpoint, options as UseApiMutationOptions);
    case 'DELETE':
      return useApiDeleteMutation<T>(endpoint, options as UseApiMutationOptions);
    default:
      throw new Error(`Unsupported HTTP method: ${method}`);
  }
}
