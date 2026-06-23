import { useApiQuery, useApiMutation, useApiUpdateMutation, useApiDeleteMutation } from './useApi';
import type { Candidate, PaginatedResponse } from '../types';

/**
 * Candidates API Hooks
 * Dynamically generated hooks for all candidate operations
 */

export function useCandidates(params?: {
  skip?: number;
  limit?: number;
  status?: string;
  job_id?: number;
  search?: string;
}) {
  return useApiQuery<PaginatedResponse<Candidate>>('/candidates/', params);
}

export function useCandidate(id?: number, options?: { enabled?: boolean }) {
  return useApiQuery<Candidate>(`/candidates/${id}`, undefined, {
    enabled: id !== undefined && (options?.enabled !== false),
  });
}

export function useCreateCandidate(options?: { onSuccess?: (data: Candidate) => void }) {
  return useApiMutation<Candidate>('/candidates/', options);
}

export function useUpdateCandidate(id: number, options?: { onSuccess?: (data: Candidate) => void }) {
  return useApiUpdateMutation<Candidate>(`/candidates/${id}`, options);
}

export function useDeleteCandidate(id: number, options?: { onSuccess?: () => void }) {
  return useApiDeleteMutation(`/candidates/${id}`, options);
}

export function useCandidateStats() {
  return useApiQuery<{
    total: number;
    by_status: Record<string, number>;
  }>('/candidates/stats');
}

export function useUploadResume(candidateId: number, options?: { onSuccess?: (data: any) => void }) {
  const { mutate, ...rest } = useApiMutation(`/candidates/${candidateId}/resume`, options);

  return {
    mutate: (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      mutate(formData as any);
    },
    ...rest,
  };
}
