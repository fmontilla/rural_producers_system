import { api } from './api';
import { DashboardStatistics, RecentActivity } from '../types';

export const getDashboardStatistics = async (): Promise<DashboardStatistics> => {
  const response = await api.get('/dashboard');
  return response.data;
};

export const getRecentActivity = async (): Promise<RecentActivity> => {
  const response = await api.get('/dashboard/activity');
  return response.data;
};
