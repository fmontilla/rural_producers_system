"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("@nestjs/common");
const farms_service_1 = require("./farms.service");
const farm_entity_1 = require("../entities/farm.entity");
const producer_entity_1 = require("../../producers/entities/producer.entity");
const test_data_1 = require("../../../test/mocks/test-data");
describe('FarmsService', () => {
    let service;
    let farmRepository;
    let producerRepository;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                farms_service_1.FarmsService,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(farm_entity_1.Farm),
                    useValue: (0, test_data_1.createMockRepository)(test_data_1.mockFarms),
                },
                {
                    provide: (0, typeorm_1.getRepositoryToken)(producer_entity_1.Producer),
                    useValue: (0, test_data_1.createMockRepository)(test_data_1.mockProducers),
                },
            ],
        }).compile();
        service = module.get(farms_service_1.FarmsService);
        farmRepository = module.get((0, typeorm_1.getRepositoryToken)(farm_entity_1.Farm));
        producerRepository = module.get((0, typeorm_1.getRepositoryToken)(producer_entity_1.Producer));
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('findAll', () => {
        it('should return paginated farms', async () => {
            const result = await service.findAll();
            (0, test_data_1.expectSuccessResponse)(result);
            expect(result.data).toEqual(test_data_1.mockFarms);
            expect(result.total).toBe(test_data_1.mockFarms.length);
            expect(farmRepository.createQueryBuilder).toHaveBeenCalled();
        });
        it('should filter farms by search term', async () => {
            const searchTerm = 'Santa Rita';
            await service.findAll({ search: searchTerm });
            const queryBuilder = farmRepository.createQueryBuilder();
            expect(queryBuilder.where).toHaveBeenCalledWith(expect.stringContaining('ILIKE'), expect.objectContaining({ search: `%${searchTerm}%` }));
        });
        it('should filter farms by producer', async () => {
            const producerId = 'producer-1';
            await service.findAll({ producerId });
            const queryBuilder = farmRepository.createQueryBuilder();
            expect(queryBuilder.andWhere).toHaveBeenCalledWith('farm.producerId = :producerId', { producerId });
        });
    });
    describe('findOne', () => {
        it('should return a farm by id', async () => {
            const result = await service.findOne('farm-1');
            (0, test_data_1.expectSuccessResponse)(result, test_data_1.mockFarm);
            expect(farmRepository.findOne).toHaveBeenCalledWith({
                where: { id: 'farm-1' },
                relations: ['producer', 'crops'],
            });
        });
        it('should throw NotFoundException when farm not found', async () => {
            farmRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.findOne('non-existent')).rejects.toThrow(common_1.NotFoundException);
        });
    });
    describe('create', () => {
        beforeEach(() => {
            producerRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockProducers[0]);
        });
        it('should create a new farm', async () => {
            const result = await service.create(test_data_1.mockCreateFarmDto);
            expect(farmRepository.create).toHaveBeenCalledWith(test_data_1.mockCreateFarmDto);
            expect(farmRepository.save).toHaveBeenCalled();
            (0, test_data_1.expectSuccessResponse)(result);
        });
        it('should validate producer exists', async () => {
            producerRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.create(test_data_1.mockCreateFarmDto))
                .rejects.toThrow(common_1.NotFoundException);
            expect(producerRepository.findOne).toHaveBeenCalledWith({
                where: { id: test_data_1.mockCreateFarmDto.producerId },
            });
        });
        it('should validate area constraints', async () => {
            await expect(service.create(test_data_1.mockCreateFarmInvalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate required fields', async () => {
            const invalidDto = { ...test_data_1.mockCreateFarmDto };
            delete invalidDto.name;
            await expect(service.create(invalidDto))
                .rejects.toThrow();
        });
        it('should validate positive areas', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateFarmDto,
                totalArea: -100,
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate state format', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateFarmDto,
                state: 'INVALID',
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
    });
    describe('update', () => {
        beforeEach(() => {
            farmRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockFarm);
            producerRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockProducers[0]);
        });
        it('should update an existing farm', async () => {
            const updateDto = { name: 'Updated Farm Name' };
            const result = await service.update('farm-1', updateDto);
            expect(farmRepository.save).toHaveBeenCalled();
            (0, test_data_1.expectSuccessResponse)(result);
        });
        it('should throw NotFoundException when farm not found', async () => {
            farmRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.update('non-existent', { name: 'Test' }))
                .rejects.toThrow(common_1.NotFoundException);
        });
        it('should validate area constraints on update', async () => {
            const invalidUpdate = {
                totalArea: 100,
                cultivableArea: 80,
                vegetationArea: 30,
            };
            await expect(service.update('farm-1', invalidUpdate))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate producer exists on update', async () => {
            producerRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.update('farm-1', { producerId: 'non-existent' }))
                .rejects.toThrow(common_1.NotFoundException);
        });
    });
    describe('remove', () => {
        it('should remove an existing farm', async () => {
            farmRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockFarm);
            await service.remove('farm-1');
            expect(farmRepository.remove).toHaveBeenCalled();
        });
        it('should throw NotFoundException when farm not found', async () => {
            farmRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.remove('non-existent'))
                .rejects.toThrow(common_1.NotFoundException);
        });
        it('should prevent deletion of farm with crops', async () => {
            const farmWithCrops = { ...test_data_1.mockFarm, crops: [{ id: 'crop-1' }] };
            farmRepository.findOne = jest.fn().mockResolvedValue(farmWithCrops);
            await expect(service.remove('farm-1'))
                .rejects.toThrow(common_1.BadRequestException);
        });
    });
    describe('findByProducer', () => {
        it('should return farms by producer id', async () => {
            const result = await service.findByProducer('producer-1');
            expect(farmRepository.find).toHaveBeenCalledWith({
                where: { producerId: 'producer-1' },
                relations: ['crops'],
                order: { createdAt: 'DESC' },
            });
            (0, test_data_1.expectSuccessResponse)(result);
        });
    });
    describe('getAreaStatistics', () => {
        it('should return area statistics', async () => {
            farmRepository.createQueryBuilder = jest.fn().mockReturnValue({
                select: jest.fn().mockReturnThis(),
                getRawOne: jest.fn().mockResolvedValue({
                    totalCultivableArea: '1000',
                    totalVegetationArea: '500',
                    totalArea: '1500',
                }),
            });
            const result = await service.getAreaStatistics();
            expect(result).toHaveProperty('cultivableArea');
            expect(result).toHaveProperty('vegetationArea');
            expect(result).toHaveProperty('totalArea');
            expect(farmRepository.createQueryBuilder).toHaveBeenCalled();
        });
    });
    describe('validateAreaConstraints', () => {
        it('should pass for valid areas', () => {
            const validFarm = {
                totalArea: 1000,
                cultivableArea: 600,
                vegetationArea: 300,
            };
            expect(() => service['validateAreaConstraints'](validFarm))
                .not.toThrow();
        });
        it('should fail when sum exceeds total', () => {
            const invalidFarm = {
                totalArea: 100,
                cultivableArea: 80,
                vegetationArea: 30,
            };
            expect(() => service['validateAreaConstraints'](invalidFarm))
                .toThrow(common_1.BadRequestException);
        });
        it('should fail for negative areas', () => {
            const invalidFarm = {
                totalArea: -100,
                cultivableArea: 50,
                vegetationArea: 30,
            };
            expect(() => service['validateAreaConstraints'](invalidFarm))
                .toThrow(common_1.BadRequestException);
        });
    });
});
//# sourceMappingURL=farms.service.spec.js.map