import { api } from './api';
import { Farm, CreateFarmDto, UpdateFarmDto } from '../types';

interface FarmsListResponse {
  data: Farm[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface FarmFilterParams {
  search?: string;
  state?: string;
  producerId?: string;
  page?: number;
  limit?: number;
}

export const getFarms = async (params: FarmFilterParams = {}): Promise<FarmsListResponse> => {
  const { data } = await api.get('/farms', { params });
  return data;
};

export const getFarmById = async (id: string): Promise<Farm> => {
  const { data } = await api.get(`/farms/${id}`);
  return data;
};

export const createFarm = async (farmData: CreateFarmDto): Promise<Farm> => {
  const { data } = await api.post('/farms', farmData);
  return data;
};

export const updateFarm = async (id: string, farmData: UpdateFarmDto): Promise<Farm> => {
  const { data } = await api.patch(`/farms/${id}`, farmData);
  return data;
};

export const deleteFarm = async (id: string): Promise<void> => {
  await api.delete(`/farms/${id}`);
};

export const getFarmsByProducer = async (producerId: string): Promise<Farm[]> => {
  const { data } = await api.get(`/farms/by-producer/${producerId}`);
  return data;
};

export const getFarmsStatistics = async () => {
  const { data } = await api.get('/farms/statistics');
  return data;
};