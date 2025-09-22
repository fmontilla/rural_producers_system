"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.expectSuccessResponse = exports.expectValidationError = exports.createTestingModule = exports.mockHttpService = exports.createMockRepository = exports.mockInvalidCnpjResponse = exports.mockInvalidCpfResponse = exports.mockCnpjValidationResponse = exports.mockCpfValidationResponse = exports.mockDashboardStatistics = exports.mockCropsResponse = exports.mockFarmsResponse = exports.mockProducersResponse = exports.mockPaginatedResponse = exports.mockCreateCropInvalidDto = exports.mockCreateCropDto = exports.mockCrop = exports.mockCrops = exports.mockCreateFarmInvalidDto = exports.mockCreateFarmDto = exports.mockFarm = exports.mockFarms = exports.mockCreateProducerCompanyDto = exports.mockCreateProducerDto = exports.mockProducer = exports.mockProducers = void 0;
exports.mockProducers = [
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
exports.mockProducer = exports.mockProducers[0];
exports.mockCreateProducerDto = {
    cpfCnpj: '11144477735',
    name: 'Maria Oliveira Costa',
    email: 'maria.oliveira@test.com',
    phone: '11765432109',
    type: 'INDIVIDUAL',
};
exports.mockCreateProducerCompanyDto = {
    cpfCnpj: '11222333000181',
    name: 'Fazendas Reunidas Teste S.A.',
    email: 'admin@fazendasteste.com',
    phone: '11654321098',
    type: 'COMPANY',
};
exports.mockFarms = [
    {
        id: 'farm-1',
        name: 'Fazenda Santa Rita',
        city: 'Uberlândia',
        state: 'MG',
        totalArea: 500,
        cultivableArea: 350,
        vegetationArea: 100,
        producerId: 'producer-1',
        producer: exports.mockProducers[0],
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
        producer: exports.mockProducers[0],
        crops: [],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
    },
];
exports.mockFarm = exports.mockFarms[0];
exports.mockCreateFarmDto = {
    name: 'Fazenda Esperança',
    city: 'Campo Grande',
    state: 'MS',
    totalArea: 1200,
    cultivableArea: 900,
    vegetationArea: 200,
    producerId: 'producer-1',
};
exports.mockCreateFarmInvalidDto = {
    name: 'Fazenda Inválida',
    city: 'São Paulo',
    state: 'SP',
    totalArea: 100,
    cultivableArea: 80,
    vegetationArea: 30,
    producerId: 'producer-1',
};
exports.mockCrops = [
    {
        id: 'crop-1',
        harvestYear: 2024,
        cultureType: 'Soja',
        plantedArea: 200,
        plantedDate: new Date('2024-09-15'),
        harvestDate: new Date('2025-02-15'),
        productivity: 3.2,
        farmId: 'farm-1',
        farm: exports.mockFarms[0],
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
        farm: exports.mockFarms[0],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
    },
];
exports.mockCrop = exports.mockCrops[0];
exports.mockCreateCropDto = {
    harvestYear: 2025,
    cultureType: 'Algodão',
    plantedArea: 100,
    plantedDate: '2024-11-01',
    harvestDate: '2025-07-01',
    productivity: 4.2,
    farmId: 'farm-1',
};
exports.mockCreateCropInvalidDto = {
    harvestYear: 2024,
    cultureType: 'Cana-de-açúcar',
    plantedArea: 600,
    plantedDate: '2024-08-01',
    harvestDate: '2025-06-01',
    productivity: 80.0,
    farmId: 'farm-1',
};
exports.mockPaginatedResponse = {
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
};
exports.mockProducersResponse = {
    ...exports.mockPaginatedResponse,
    data: exports.mockProducers,
    total: exports.mockProducers.length,
    totalPages: 1,
};
exports.mockFarmsResponse = {
    ...exports.mockPaginatedResponse,
    data: exports.mockFarms,
    total: exports.mockFarms.length,
    totalPages: 1,
};
exports.mockCropsResponse = {
    ...exports.mockPaginatedResponse,
    data: exports.mockCrops,
    total: exports.mockCrops.length,
    totalPages: 1,
};
exports.mockDashboardStatistics = {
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
exports.mockCpfValidationResponse = {
    valid: true,
    formatted: '111.444.777-35',
};
exports.mockCnpjValidationResponse = {
    valid: true,
    formatted: '11.222.333/0001-81',
    companyName: 'Empresa Teste LTDA',
    situation: 'ATIVA',
    type: 'Sociedade Limitada',
};
exports.mockInvalidCpfResponse = {
    valid: false,
    error: 'CPF inválido',
};
exports.mockInvalidCnpjResponse = {
    valid: false,
    error: 'CNPJ inválido',
};
const createMockRepository = (entities) => ({
    find: jest.fn().mockResolvedValue(entities),
    findOne: jest.fn().mockImplementation((options) => {
        if (options.where?.id) {
            return Promise.resolve(entities.find((entity) => entity.id === options.where.id));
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
exports.createMockRepository = createMockRepository;
exports.mockHttpService = {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
};
const createTestingModule = async (providers = []) => {
    const { Test } = await Promise.resolve().then(() => __importStar(require('@nestjs/testing')));
    return Test.createTestingModule({
        providers,
    }).compile();
};
exports.createTestingModule = createTestingModule;
const expectValidationError = (error, field) => {
    expect(error).toBeDefined();
    expect(error.message).toContain(field);
};
exports.expectValidationError = expectValidationError;
const expectSuccessResponse = (response, expectedData) => {
    expect(response).toBeDefined();
    if (expectedData) {
        expect(response).toMatchObject(expectedData);
    }
};
exports.expectSuccessResponse = expectSuccessResponse;
//# sourceMappingURL=test-data.js.map