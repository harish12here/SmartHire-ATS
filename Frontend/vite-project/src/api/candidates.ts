import apiClient from './client';
import type { Candidate, PaginatedResponse } from '../types';

export const candidatesApi = {
  getCandidates: async (params?: {
    skip?: number;
    limit?: number;
    status?: string;
    job_id?: number;
    search?: string;
  }): Promise<PaginatedResponse<Candidate>> => {
    const { data } = await apiClient.get<PaginatedResponse<Candidate>>('/candidates/', {
      params,
    });
    return data;
  },

  getCandidate: async (id: number): Promise<Candidate> => {
    const { data } = await apiClient.get<Candidate>(`/candidates/${id}`);
    return data;
  },

  createCandidate: async (candidateData: Partial<Candidate>): Promise<Candidate> => {
    const { data } = await apiClient.post<Candidate>('/candidates/', candidateData);
    return data;
  },

  updateCandidate: async (id: number, candidateData: Partial<Candidate>): Promise<Candidate> => {
    const { data } = await apiClient.put<Candidate>(`/candidates/${id}`, candidateData);
    return data;
  },

  deleteCandidate: async (id: number): Promise<void> => {
    await apiClient.delete(`/candidates/${id}`);
  },

  uploadResume: async (candidateId: number, file: File): Promise<{ resume_url: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await apiClient.post(`/candidates/${candidateId}/resume`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  getCandidateStats: async (): Promise<{
    total: number;
    by_status: Record<string, number>;
  }> => {
    const { data } = await apiClient.get('/candidates/stats');
    return data;
  },
};
