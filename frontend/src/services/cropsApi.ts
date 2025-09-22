import { api } from './api';
import { Crop, CreateCropDto, UpdateCropDto } from '../types';

interface CropsListResponse {
  data: Crop[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface CropFilterParams {
  search?: string;
  cultureType?: string;
  harvestYear?: number;
  farmId?: string;
  page?: number;
  limit?: number;
}

interface CropStatistics {
  cultureStatistics: Array<{
    culture: string;
    count: number;
    totalArea: number;
  }>;
  harvestYearStatistics: Array<{
    year: number;
    count: number;
    totalArea: number;
  }>;
  totalProductivity: number;
}

export const getCrops = async (params: CropFilterParams = {}): Promise<CropsListResponse> => {
  const { data } = await api.get('/crops', { params });
  return data;
};

export const getCropById = async (id: string): Promise<Crop> => {
  const { data } = await api.get(`/crops/${id}`);
  return data;
};

export const createCrop = async (cropData: CreateCropDto): Promise<Crop> => {
  const { data } = await api.post('/crops', cropData);
  return data;
};

export const updateCrop = async (id: string, cropData: UpdateCropDto): Promise<Crop> => {
  const { data } = await api.patch(`/crops/${id}`, cropData);
  return data;
};

export const deleteCrop = async (id: string): Promise<void> => {
  await api.delete(`/crops/${id}`);
};

export const getCropsByFarm = async (farmId: string): Promise<Crop[]> => {
  const { data } = await api.get(`/crops/by-farm/${farmId}`);
  return data;
};

export const getCropsByYear = async (year: number): Promise<Crop[]> => {
  const { data } = await api.get(`/crops/by-year/${year}`);
  return data;
};

export const getCropsStatistics = async (): Promise<CropStatistics> => {
  const { data } = await api.get('/crops/statistics');
  return data;
};