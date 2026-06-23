import { useApiQuery, useApiMutation, useApiUpdateMutation, useApiDeleteMutation } from './useApi';
import type { Job, PaginatedResponse } from '../types';

/**
 * Jobs API Hooks
 * Dynamically generated hooks for all job operations
 */

export function useJobs(params?: {
  skip?: number;
  limit?: number;
  status?: string;
  department?: string;
  search?: string;
}) {
  return useApiQuery<PaginatedResponse<Job>>('/jobs/', params);
}

export function useJob(id?: number, options?: { enabled?: boolean }) {
  return useApiQuery<Job>(`/jobs/${id}`, undefined, {
    enabled: id !== undefined && (options?.enabled !== false),
  });
}

export function useCreateJob(options?: { onSuccess?: (data: Job) => void }) {
  return useApiMutation<Job>('/jobs/', options);
}

export function useUpdateJob(id: number, options?: { onSuccess?: (data: Job) => void }) {
  return useApiUpdateMutation<Job>(`/jobs/${id}`, options);
}

export function useDeleteJob(id: number, options?: { onSuccess?: () => void }) {
  return useApiDeleteMutation(`/jobs/${id}`, options);
}

export function useJobStats() {
  return useApiQuery<{
    total: number;
    open: number;
    closed: number;
    draft: number;
  }>('/jobs/stats');
}
