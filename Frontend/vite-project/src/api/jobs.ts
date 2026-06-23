import apiClient from './client';
import type { Job, PaginatedResponse } from '../types';

export const jobsApi = {
  getJobs: async (params?: {
    skip?: number;
    limit?: number;
    status?: string;
    department?: string;
    search?: string;
  }): Promise<PaginatedResponse<Job>> => {
    const { data } = await apiClient.get<PaginatedResponse<Job>>('/jobs/', { params });
    return data;
  },

  getJob: async (id: number): Promise<Job> => {
    const { data } = await apiClient.get<Job>(`/jobs/${id}`);
    return data;
  },

  createJob: async (jobData: Partial<Job>): Promise<Job> => {
    const { data } = await apiClient.post<Job>('/jobs/', jobData);
    return data;
  },

  updateJob: async (id: number, jobData: Partial<Job>): Promise<Job> => {
    const { data } = await apiClient.put<Job>(`/jobs/${id}`, jobData);
    return data;
  },

  deleteJob: async (id: number): Promise<void> => {
    await apiClient.delete(`/jobs/${id}`);
  },

  getJobStats: async (): Promise<{
    total: number;
    open: number;
    closed: number;
    draft: number;
  }> => {
    const { data } = await apiClient.get('/jobs/stats');
    return data;
  },
};
