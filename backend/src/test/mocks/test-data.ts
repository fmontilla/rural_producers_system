import { Producer } from '../../modules/producers/entities/producer.entity';
import { Farm } from '../../modules/farms/entities/farm.entity';
import { Crop } from '../../modules/crops/entities/crop.entity';
import { CreateProducerDto } from '../../modules/producers/dto/create-producer.dto';
import { CreateFarmDto } from '../../modules/farms/dto/create-farm.dto';
import { CreateCropDto } from '../../modules/crops/dto/create-crop.dto';

export const mockProducers: Partial<Producer>[] = [
  {
    id: 'producer-1',
    cpfCnpj: '12345678901',
    name: 'João Silva Santos',
    email: 'joao.silva@test.com',
    phone: '11987654321',
    type: 'INDIVIDUAL',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    farms: [],
  },
  {
    id: 'producer-2',
    cpfCnpj: '98765432000188',
    name: 'Agropecuária Teste Ltda',
    email: 'contato@agroteste.com',
    phone: '11876543210',
    type: 'COMPANY',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    farms: [],
  },
];

export const mockProducer = mockProducers[0] as Producer;

export const mockCreateProducerDto: CreateProducerDto = {
  cpfCnpj: '11144477735',
  name: 'Maria Oliveira Costa',
  email: 'maria.oliveira@test.com',
  phone: '11765432109',
  type: 'INDIVIDUAL',
};

export const mockCreateProducerCompanyDto: CreateProducerDto = {
  cpfCnpj: '11222333000181',
  name: 'Fazendas Reunidas Teste S.A.',
  email: 'admin@fazendasteste.com',
  phone: '11654321098',
  type: 'COMPANY',
};

export const mockFarms: Partial<Farm>[] = [
  {
    id: 'farm-1',
    name: 'Fazenda Santa Rita',
    city: 'Uberlândia',
    state: 'MG',
    totalArea: 500,
    cultivableArea: 350,
    vegetationArea: 100,
    producerId: 'producer-1',
    producer: mockProducers[0] as Producer,
    crops: [],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'farm-2',
    name: 'Sítio Boa Vista',
    city: 'Ribeirão Preto',
    state: 'SP',
    totalArea: 250,
    cultivableArea: 180,
    vegetationArea: 50,
    producerId: 'producer-1',
    producer: mockProducers[0] as Producer,
    crops: [],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export const mockFarm = mockFarms[0] as Farm;

export const mockCreateFarmDto: CreateFarmDto = {
  name: 'Fazenda Esperança',
  city: 'Campo Grande',
  state: 'MS',
  totalArea: 1200,
  cultivableArea: 900,
  vegetationArea: 200,
  producerId: 'producer-1',
};

export const mockCreateFarmInvalidDto: CreateFarmDto = {
  name: 'Fazenda Inválida',
  city: 'São Paulo',
  state: 'SP',
  totalArea: 100,
  cultivableArea: 80,
  vegetationArea: 30,
  producerId: 'producer-1',
};

export const mockCrops: Partial<Crop>[] = [
  {
    id: 'crop-1',
    harvestYear: 2024,
    cultureType: 'Soja',
    plantedArea: 200,
    plantedDate: new Date('2024-09-15'),
    harvestDate: new Date('2025-02-15'),
    productivity: 3.2,
    farmId: 'farm-1',
    farm: mockFarms[0] as Farm,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'crop-2',
    harvestYear: 2024,
    cultureType: 'Milho',
    plantedArea: 150,
    plantedDate: new Date('2024-10-01'),
    harvestDate: new Date('2025-03-01'),
    productivity: 8.5,
    farmId: 'farm-1',
    farm: mockFarms[0] as Farm,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export const mockCrop = mockCrops[0] as Crop;

export const mockCreateCropDto: CreateCropDto = {
  harvestYear: 2025,
  cultureType: 'Algodão',
  plantedArea: 100,
  plantedDate: '2024-11-01',
  harvestDate: '2025-07-01',
  productivity: 4.2,
  farmId: 'farm-1',
};

export const mockCreateCropInvalidDto: CreateCropDto = {
  harvestYear: 2024,
  cultureType: 'Cana-de-açúcar',
  plantedArea: 600,
  plantedDate: '2024-08-01',
  harvestDate: '2025-06-01',
  productivity: 80.0,
  farmId: 'farm-1',
};

export const mockPaginatedResponse = {
  data: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

export const mockProducersResponse = {
  ...mockPaginatedResponse,
  data: mockProducers,
  total: mockProducers.length,
  totalPages: 1,
};

export const mockFarmsResponse = {
  ...mockPaginatedResponse,
  data: mockFarms,
  total: mockFarms.length,
  totalPages: 1,
};

export const mockCropsResponse = {
  ...mockPaginatedResponse,
  data: mockCrops,
  total: mockCrops.length,
  totalPages: 1,
};

export const mockDashboardStatistics = {
  summary: {
    totalProducers: 5,
    totalFarms: 7,
    totalHectares: 25000,
    totalProductivity: 8500,
  },
  landUse: {
    cultivablePercentage: 65,
    vegetationPercentage: 25,
    totalCultivableArea: 16250,
    totalVegetationArea: 6250,
  },
  distributions: {
    farmsByState: [
      { label: 'SP', value: 2, percentage: 29 },
      { label: 'MG', value: 1, percentage: 14 },
      { label: 'MT', value: 1, percentage: 14 },
      { label: 'GO', value: 1, percentage: 14 },
      { label: 'PR', value: 1, percentage: 14 },
      { label: 'MS', value: 1, percentage: 14 },
    ],
    cultureTypes: [
      { label: 'Soja', value: 2, totalArea: 800, percentage: 33 },
      { label: 'Milho', value: 2, totalArea: 600, percentage: 33 },
      { label: 'Café', value: 1, totalArea: 200, percentage: 17 },
      { label: 'Algodão', value: 1, totalArea: 400, percentage: 17 },
    ],
    landUseChart: [
      { label: 'Área Agricultável', value: 16250, percentage: 65 },
      { label: 'Área de Vegetação', value: 6250, percentage: 25 },
    ],
  },
  metrics: {
    averageFarmSize: 3571,
    farmsPerProducer: 1.4,
    mostPlantedCulture: 'Soja',
    highestProductivity: 'Cana-de-açúcar',
  },
};

export const mockCpfValidationResponse = {
  valid: true,
  formatted: '111.444.777-35',
};

export const mockCnpjValidationResponse = {
  valid: true,
  formatted: '11.222.333/0001-81',
  companyName: 'Empresa Teste LTDA',
  situation: 'ATIVA',
  type: 'Sociedade Limitada',
};

export const mockInvalidCpfResponse = {
  valid: false,
  error: 'CPF inválido',
};

export const mockInvalidCnpjResponse = {
  valid: false,
  error: 'CNPJ inválido',
};

export const createMockRepository = <T>(entities: T[]) => ({
  find: jest.fn().mockResolvedValue(entities),
  findOne: jest.fn().mockImplementation((options) => {
    if (options.where?.id) {
      return Promise.resolve(entities.find((entity: any) => entity.id === options.where.id));
    }
    return Promise.resolve(entities[0]);
  }),
  findAndCount: jest.fn().mockResolvedValue([entities, entities.length]),
  save: jest.fn().mockImplementation((entity) => Promise.resolve({ ...entity, id: `new-${Date.now()}` })),
  update: jest.fn().mockResolvedValue({ affected: 1 }),
  delete: jest.fn().mockResolvedValue({ affected: 1 }),
  remove: jest.fn().mockResolvedValue(undefined),
  create: jest.fn().mockImplementation((dto) => ({ ...dto })),
  createQueryBuilder: jest.fn().mockReturnValue({
    leftJoinAndSelect: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    addOrderBy: jest.fn().mockReturnThis(),
    take: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    getManyAndCount: jest.fn().mockResolvedValue([entities, entities.length]),
    getOne: jest.fn().mockResolvedValue(entities[0]),
    getMany: jest.fn().mockResolvedValue(entities),
    select: jest.fn().mockReturnThis(),
    addSelect: jest.fn().mockReturnThis(),
    groupBy: jest.fn().mockReturnThis(),
    getRawOne: jest.fn().mockResolvedValue({}),
    getRawMany: jest.fn().mockResolvedValue([]),
  }),
});

export const mockHttpService = {
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
};

export const createTestingModule = async (providers: any[] = []) => {
  const { Test } = await import('@nestjs/testing');
  return Test.createTestingModule({
    providers,
  }).compile();
};

export const expectValidationError = (error: any, field: string) => {
  expect(error).toBeDefined();
  expect(error.message).toContain(field);
};

export const expectSuccessResponse = (response: any, expectedData?: any) => {
  expect(response).toBeDefined();
  if (expectedData) {
    expect(response).toMatchObject(expectedData);
  }
};
