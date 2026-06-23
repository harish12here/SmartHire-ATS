import apiClient from './client';
import type { DashboardStats } from '../types';

export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    const { data } = await apiClient.get<DashboardStats>('/dashboard/stats');
    return data;
  },

  getRecentActivity: async (): Promise<any[]> => {
    const { data } = await apiClient.get('/dashboard/activity');
    return data;
  },

  getHiringTrends: async (period: 'week' | 'month' | 'year' = 'month'): Promise<any[]> => {
    const { data } = await apiClient.get('/dashboard/trends', { params: { period } });
    return data;
  },

  getCandidatePipeline: async (): Promise<any[]> => {
    const { data } = await apiClient.get('/dashboard/pipeline');
    return data;
  },
};
