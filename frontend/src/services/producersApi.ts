import { api } from './api';
import { Producer, CreateProducerDto, UpdateProducerDto, ApiResponse, FilterParams } from '../types';

export const getProducers = async (params: FilterParams = {}): Promise<ApiResponse<Producer[]>> => {
  const response = await api.get('/producers', { params });
  return response.data;
};

export const getProducerById = async (id: string): Promise<Producer> => {
  const response = await api.get(`/producers/${id}`);
  return response.data;
};

export const createProducer = async (data: CreateProducerDto): Promise<Producer> => {
  const response = await api.post('/producers', data);
  return response.data;
};

export const updateProducer = async (id: string, data: UpdateProducerDto): Promise<Producer> => {
  const response = await api.patch(`/producers/${id}`, data);
  return response.data;
};

export const deleteProducer = async (id: string): Promise<void> => {
  await api.delete(`/producers/${id}`);
};
