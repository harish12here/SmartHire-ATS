import apiClient from './client';
import type { Interview, Feedback, PaginatedResponse } from '../types';

export const interviewsApi = {
  getInterviews: async (params?: {
    skip?: number;
    limit?: number;
    status?: string;
    candidate_id?: number;
    job_id?: number;
  }): Promise<PaginatedResponse<Interview>> => {
    const { data } = await apiClient.get<PaginatedResponse<Interview>>('/interviews/', {
      params,
    });
    return data;
  },

  getInterview: async (id: number): Promise<Interview> => {
    const { data } = await apiClient.get<Interview>(`/interviews/${id}`);
    return data;
  },

  createInterview: async (interviewData: Partial<Interview>): Promise<Interview> => {
    const { data } = await apiClient.post<Interview>('/interviews/', interviewData);
    return data;
  },

  updateInterview: async (id: number, interviewData: Partial<Interview>): Promise<Interview> => {
    const { data } = await apiClient.put<Interview>(`/interviews/${id}`, interviewData);
    return data;
  },

  deleteInterview: async (id: number): Promise<void> => {
    await apiClient.delete(`/interviews/${id}`);
  },

  getInterviewFeedback: async (interviewId: number): Promise<Feedback[]> => {
    const { data } = await apiClient.get<Feedback[]>(`/interviews/${interviewId}/feedback`);
    return data;
  },

  createFeedback: async (feedbackData: Partial<Feedback>): Promise<Feedback> => {
    const { data } = await apiClient.post<Feedback>('/feedback/', feedbackData);
    return data;
  },

  updateFeedback: async (id: number, feedbackData: Partial<Feedback>): Promise<Feedback> => {
    const { data } = await apiClient.put<Feedback>(`/feedback/${id}`, feedbackData);
    return data;
  },
};
