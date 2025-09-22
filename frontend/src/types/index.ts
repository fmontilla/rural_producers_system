// API Response Types
export interface ApiResponse<T> {
  data: T;
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
}

// Producer Types
export interface Producer {
  id: string;
  cpfCnpj: string;
  name: string;
  email?: string;
  phone?: string;
  type: 'INDIVIDUAL' | 'COMPANY';
  farms?: Farm[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateProducerDto {
  cpfCnpj: string;
  name: string;
  email?: string;
  phone?: string;
  type?: 'INDIVIDUAL' | 'COMPANY';
}

export interface UpdateProducerDto extends Partial<CreateProducerDto> {}

// Farm Types
export interface Farm {
  id: string;
  name: string;
  city: string;
  state: string;
  totalArea: number;
  cultivableArea: number;
  vegetationArea: number;
  producerId: string;
  producer?: Producer;
  crops?: Crop[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateFarmDto {
  name: string;
  city: string;
  state: string;
  totalArea: number;
  cultivableArea: number;
  vegetationArea: number;
  producerId: string;
}

export interface UpdateFarmDto extends Partial<CreateFarmDto> {}

// Crop Types
export interface Crop {
  id: string;
  harvestYear: number;
  cultureType: string;
  plantedArea: number;
  plantedDate?: string;
  harvestDate?: string;
  productivity?: number;
  farmId: string;
  farm?: Farm;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCropDto {
  harvestYear: number;
  cultureType: string;
  plantedArea: number;
  plantedDate?: string;
  harvestDate?: string;
  productivity?: number;
  farmId: string;
}

export interface UpdateCropDto extends Partial<CreateCropDto> {}

// Dashboard Types
export interface DashboardStatistics {
  summary: {
    totalProducers: number;
    totalFarms: number;
    totalHectares: number;
    totalProductivity: number;
  };
  landUse: {
    totalArea: number;
    cultivableArea: number;
    vegetationArea: number;
    cultivablePercentage: number;
    vegetationPercentage: number;
  };
  distributions: {
    farmsByState: Array<{
      label: string;
      value: number;
      percentage: number;
    }>;
    cultureTypes: Array<{
      label: string;
      value: number;
      totalArea: number;
      percentage: number;
    }>;
    landUseChart: Array<{
      label: string;
      value: number;
      percentage: number;
    }>;
  };
  harvestYears: Array<{
    year: number;
    count: number;
    totalArea: number;
  }>;
  metrics: {
    averageFarmSize: number;
    averageProductivityPerHectare: number;
    farmsPerProducer: number;
  };
}

export interface RecentActivity {
  recentProducers: Array<{
    id: string;
    name: string;
    type: string;
    createdAt: string;
  }>;
  recentFarms: Array<{
    id: string;
    name: string;
    city: string;
    state: string;
    totalArea: string;
    producerName: string;
    createdAt: string;
  }>;
  recentCrops: Array<{
    id: string;
    cultureType: string;
    harvestYear: number;
    plantedArea: string;
    farmName: string;
    producerName: string;
    createdAt: string;
  }>;
}

// UI Types
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface FilterParams extends PaginationParams {
  [key: string]: any;
}

// Form Types
export interface FormError {
  field: string;
  message: string;
}

// Brazilian States
export const BRAZILIAN_STATES = [
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
] as const;

// Culture Types
export const CULTURE_TYPES = [
  'Soja',
  'Milho',
  'Café',
  'Algodão',
  'Cana-de-açúcar',
  'Feijão',
  'Arroz',
  'Trigo',
  'Outros',
] as const;
