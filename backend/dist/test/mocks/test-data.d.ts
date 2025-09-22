import { Producer } from '../../modules/producers/entities/producer.entity';
import { Farm } from '../../modules/farms/entities/farm.entity';
import { Crop } from '../../modules/crops/entities/crop.entity';
import { CreateProducerDto } from '../../modules/producers/dto/create-producer.dto';
import { CreateFarmDto } from '../../modules/farms/dto/create-farm.dto';
import { CreateCropDto } from '../../modules/crops/dto/create-crop.dto';
export declare const mockProducers: Partial<Producer>[];
export declare const mockProducer: Producer;
export declare const mockCreateProducerDto: CreateProducerDto;
export declare const mockCreateProducerCompanyDto: CreateProducerDto;
export declare const mockFarms: Partial<Farm>[];
export declare const mockFarm: Farm;
export declare const mockCreateFarmDto: CreateFarmDto;
export declare const mockCreateFarmInvalidDto: CreateFarmDto;
export declare const mockCrops: Partial<Crop>[];
export declare const mockCrop: Crop;
export declare const mockCreateCropDto: CreateCropDto;
export declare const mockCreateCropInvalidDto: CreateCropDto;
export declare const mockPaginatedResponse: {
    data: any[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};
export declare const mockProducersResponse: {
    data: Partial<Producer>[];
    total: number;
    totalPages: number;
    page: number;
    limit: number;
};
export declare const mockFarmsResponse: {
    data: Partial<Farm>[];
    total: number;
    totalPages: number;
    page: number;
    limit: number;
};
export declare const mockCropsResponse: {
    data: Partial<Crop>[];
    total: number;
    totalPages: number;
    page: number;
    limit: number;
};
export declare const mockDashboardStatistics: {
    summary: {
        totalProducers: number;
        totalFarms: number;
        totalHectares: number;
        totalProductivity: number;
    };
    landUse: {
        cultivablePercentage: number;
        vegetationPercentage: number;
        totalCultivableArea: number;
        totalVegetationArea: number;
    };
    distributions: {
        farmsByState: {
            label: string;
            value: number;
            percentage: number;
        }[];
        cultureTypes: {
            label: string;
            value: number;
            totalArea: number;
            percentage: number;
        }[];
        landUseChart: {
            label: string;
            value: number;
            percentage: number;
        }[];
    };
    metrics: {
        averageFarmSize: number;
        farmsPerProducer: number;
        mostPlantedCulture: string;
        highestProductivity: string;
    };
};
export declare const mockCpfValidationResponse: {
    valid: boolean;
    formatted: string;
};
export declare const mockCnpjValidationResponse: {
    valid: boolean;
    formatted: string;
    companyName: string;
    situation: string;
    type: string;
};
export declare const mockInvalidCpfResponse: {
    valid: boolean;
    error: string;
};
export declare const mockInvalidCnpjResponse: {
    valid: boolean;
    error: string;
};
export declare const createMockRepository: <T>(entities: T[]) => {
    find: jest.Mock<any, any, any>;
    findOne: jest.Mock<any, any, any>;
    findAndCount: jest.Mock<any, any, any>;
    save: jest.Mock<any, any, any>;
    update: jest.Mock<any, any, any>;
    delete: jest.Mock<any, any, any>;
    remove: jest.Mock<any, any, any>;
    create: jest.Mock<any, any, any>;
    createQueryBuilder: jest.Mock<any, any, any>;
};
export declare const mockHttpService: {
    get: jest.Mock<any, any, any>;
    post: jest.Mock<any, any, any>;
    put: jest.Mock<any, any, any>;
    delete: jest.Mock<any, any, any>;
};
export declare const createTestingModule: (providers?: any[]) => Promise<import("@nestjs/testing").TestingModule>;
export declare const expectValidationError: (error: any, field: string) => void;
export declare const expectSuccessResponse: (response: any, expectedData?: any) => void;
