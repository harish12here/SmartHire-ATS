import { useApiQuery } from './useApi';
import type { DashboardStats } from '../types';

/**
 * Dashboard API Hooks
 * Dynamically generated hooks for dashboard operations
 */

export function useDashboardStats() {
  return useApiQuery<DashboardStats>('/dashboard/stats');
}

export function useDashboardActivity() {
  return useApiQuery<any[]>('/dashboard/activity');
}

export function useDashboardTrends(period: 'week' | 'month' | 'year' = 'month') {
  return useApiQuery<any[]>('/dashboard/trends', { period });
}

export function useDashboardPipeline() {
  return useApiQuery<any[]>('/dashboard/pipeline');
}
