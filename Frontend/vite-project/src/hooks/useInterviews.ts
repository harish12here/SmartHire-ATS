import { useApiQuery, useApiMutation, useApiUpdateMutation, useApiDeleteMutation } from './useApi';
import type { Interview, Feedback, PaginatedResponse } from '../types';

/**
 * Interviews API Hooks
 * Dynamically generated hooks for all interview operations
 */

export function useInterviews(params?: {
  skip?: number;
  limit?: number;
  status?: string;
  candidate_id?: number;
  job_id?: number;
}) {
  return useApiQuery<PaginatedResponse<Interview>>('/interviews/', params);
}

export function useInterview(id?: number, options?: { enabled?: boolean }) {
  return useApiQuery<Interview>(`/interviews/${id}`, undefined, {
    enabled: id !== undefined && (options?.enabled !== false),
  });
}

export function useCreateInterview(options?: { onSuccess?: (data: Interview) => void }) {
  return useApiMutation<Interview>('/interviews/', options);
}

export function useUpdateInterview(id: number, options?: { onSuccess?: (data: Interview) => void }) {
  return useApiUpdateMutation<Interview>(`/interviews/${id}`, options);
}

export function useDeleteInterview(id: number, options?: { onSuccess?: () => void }) {
  return useApiDeleteMutation(`/interviews/${id}`, options);
}

export function useInterviewFeedback(interviewId?: number, options?: { enabled?: boolean }) {
  return useApiQuery<Feedback[]>(`/interviews/${interviewId}/feedback`, undefined, {
    enabled: interviewId !== undefined && (options?.enabled !== false),
  });
}

export function useCreateFeedback(options?: { onSuccess?: (data: Feedback) => void }) {
  return useApiMutation<Feedback>('/feedback/', options);
}

export function useUpdateFeedback(id: number, options?: { onSuccess?: (data: Feedback) => void }) {
  return useApiUpdateMutation<Feedback>(`/feedback/${id}`, options);
}

export function useDeleteFeedback(id: number, options?: { onSuccess?: () => void }) {
  return useApiDeleteMutation(`/feedback/${id}`, options);
}
