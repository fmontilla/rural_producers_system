"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const dashboard_service_1 = require("./dashboard.service");
const producers_service_1 = require("../../producers/services/producers.service");
const farms_service_1 = require("../../farms/services/farms.service");
const crops_service_1 = require("../../crops/services/crops.service");
const test_data_1 = require("../../../test/mocks/test-data");
describe('DashboardService', () => {
    let service;
    let producersService;
    let farmsService;
    let cropsService;
    const mockProducersService = {
        findAll: jest.fn().mockResolvedValue({
            data: test_data_1.mockProducers,
            total: test_data_1.mockProducers.length,
            page: 1,
            limit: 10
        })
    };
    const mockFarmsService = {
        getTotalFarmsCount: jest.fn().mockResolvedValue(7),
        getTotalHectares: jest.fn().mockResolvedValue(25000),
        getAreaStatistics: jest.fn().mockResolvedValue({
            totalArea: 25000,
            cultivableArea: 16250,
            vegetationArea: 6250
        }),
        getFarmsByState: jest.fn().mockResolvedValue([
            { state: 'SP', count: 2 },
            { state: 'MG', count: 1 }
        ]),
        findAll: jest.fn().mockResolvedValue({
            data: test_data_1.mockFarms,
            total: test_data_1.mockFarms.length
        })
    };
    const mockCropsService = {
        getTotalProductivity: jest.fn().mockResolvedValue(8500),
        getCultureStatistics: jest.fn().mockResolvedValue([
            { culture: 'Soja', count: 2, totalArea: 800 },
            { culture: 'Milho', count: 2, totalArea: 600 }
        ]),
        getHarvestYearStatistics: jest.fn().mockResolvedValue([
            { year: 2024, count: 3, totalArea: 1200 }
        ]),
        findAll: jest.fn().mockResolvedValue({
            data: test_data_1.mockCrops,
            total: test_data_1.mockCrops.length
        })
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                dashboard_service_1.DashboardService,
                {
                    provide: producers_service_1.ProducersService,
                    useValue: mockProducersService,
                },
                {
                    provide: farms_service_1.FarmsService,
                    useValue: mockFarmsService,
                },
                {
                    provide: crops_service_1.CropsService,
                    useValue: mockCropsService,
                },
            ],
        }).compile();
        service = module.get(dashboard_service_1.DashboardService);
        producersService = module.get(producers_service_1.ProducersService);
        farmsService = module.get(farms_service_1.FarmsService);
        cropsService = module.get(crops_service_1.CropsService);
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('getDashboardStatistics', () => {
        it('should return comprehensive dashboard statistics', async () => {
            const result = await service.getDashboardStatistics();
            (0, test_data_1.expectSuccessResponse)(result);
            expect(result).toHaveProperty('summary');
            expect(result).toHaveProperty('landUse');
            expect(result).toHaveProperty('distributions');
            expect(result).toHaveProperty('metrics');
            expect(result.summary).toHaveProperty('totalProducers');
            expect(result.summary).toHaveProperty('totalFarms');
            expect(result.summary).toHaveProperty('totalHectares');
        });
        it('should calculate land use percentages correctly', async () => {
            const result = await service.getDashboardStatistics();
            expect(result.landUse).toHaveProperty('cultivablePercentage');
            expect(result.landUse).toHaveProperty('vegetationPercentage');
            expect(result.landUse).toHaveProperty('cultivableArea');
            expect(result.landUse).toHaveProperty('vegetationArea');
        });
        it('should include distribution charts data', async () => {
            const result = await service.getDashboardStatistics();
            expect(result.distributions).toHaveProperty('farmsByState');
            expect(result.distributions).toHaveProperty('cultureTypes');
            expect(result.distributions).toHaveProperty('landUseChart');
            expect(Array.isArray(result.distributions.farmsByState)).toBe(true);
            expect(Array.isArray(result.distributions.cultureTypes)).toBe(true);
            expect(Array.isArray(result.distributions.landUseChart)).toBe(true);
        });
        it('should calculate metrics correctly', async () => {
            const result = await service.getDashboardStatistics();
            expect(result.metrics).toHaveProperty('averageFarmSize');
            expect(result.metrics).toHaveProperty('farmsPerProducer');
            expect(result.metrics).toHaveProperty('averageProductivityPerHectare');
        });
    });
    describe('getRecentActivity', () => {
        it('should return recent activity data', async () => {
            const result = await service.getRecentActivity();
            expect(result).toHaveProperty('recentProducers');
            expect(result).toHaveProperty('recentFarms');
            expect(result).toHaveProperty('recentCrops');
            expect(Array.isArray(result.recentProducers)).toBe(true);
            expect(Array.isArray(result.recentFarms)).toBe(true);
            expect(Array.isArray(result.recentCrops)).toBe(true);
        });
        it('should include different types of recent data', async () => {
            const result = await service.getRecentActivity();
            expect(result.recentProducers).toBeDefined();
            expect(result.recentFarms).toBeDefined();
            expect(result.recentCrops).toBeDefined();
        });
    });
});
//# sourceMappingURL=dashboard.service.spec.js.map