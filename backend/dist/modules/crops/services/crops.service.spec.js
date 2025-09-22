"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("@nestjs/common");
const crops_service_1 = require("./crops.service");
const crop_entity_1 = require("../entities/crop.entity");
const farm_entity_1 = require("../../farms/entities/farm.entity");
const test_data_1 = require("../../../test/mocks/test-data");
describe('CropsService', () => {
    let service;
    let cropRepository;
    let farmRepository;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                crops_service_1.CropsService,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(crop_entity_1.Crop),
                    useValue: (0, test_data_1.createMockRepository)(test_data_1.mockCrops),
                },
                {
                    provide: (0, typeorm_1.getRepositoryToken)(farm_entity_1.Farm),
                    useValue: (0, test_data_1.createMockRepository)(test_data_1.mockFarms),
                },
            ],
        }).compile();
        service = module.get(crops_service_1.CropsService);
        cropRepository = module.get((0, typeorm_1.getRepositoryToken)(crop_entity_1.Crop));
        farmRepository = module.get((0, typeorm_1.getRepositoryToken)(farm_entity_1.Farm));
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('findAll', () => {
        it('should return paginated crops', async () => {
            const result = await service.findAll();
            (0, test_data_1.expectSuccessResponse)(result);
            expect(result.data).toEqual(test_data_1.mockCrops);
            expect(result.total).toBe(test_data_1.mockCrops.length);
            expect(cropRepository.createQueryBuilder).toHaveBeenCalled();
        });
        it('should filter crops by culture type', async () => {
            const cultureType = 'Soja';
            await service.findAll({ cultureType });
            const queryBuilder = cropRepository.createQueryBuilder();
            expect(queryBuilder.andWhere).toHaveBeenCalledWith('crop.cultureType ILIKE :cultureType', { cultureType: `%${cultureType}%` });
        });
        it('should filter crops by harvest year', async () => {
            const harvestYear = 2024;
            await service.findAll({ harvestYear });
            const queryBuilder = cropRepository.createQueryBuilder();
            expect(queryBuilder.andWhere).toHaveBeenCalledWith('crop.harvestYear = :harvestYear', { harvestYear });
        });
        it('should filter crops by farm', async () => {
            const farmId = 'farm-1';
            await service.findAll({ farmId });
            const queryBuilder = cropRepository.createQueryBuilder();
            expect(queryBuilder.andWhere).toHaveBeenCalledWith('crop.farmId = :farmId', { farmId });
        });
    });
    describe('findOne', () => {
        it('should return a crop by id', async () => {
            const result = await service.findOne('crop-1');
            (0, test_data_1.expectSuccessResponse)(result, test_data_1.mockCrop);
            expect(cropRepository.findOne).toHaveBeenCalledWith({
                where: { id: 'crop-1' },
                relations: ['farm', 'farm.producer'],
            });
        });
        it('should throw NotFoundException when crop not found', async () => {
            cropRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.findOne('non-existent')).rejects.toThrow(common_1.NotFoundException);
        });
    });
    describe('create', () => {
        beforeEach(() => {
            farmRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockFarms[0]);
            cropRepository.find = jest.fn().mockResolvedValue([]);
        });
        it('should create a new crop', async () => {
            const result = await service.create(test_data_1.mockCreateCropDto);
            expect(cropRepository.create).toHaveBeenCalledWith(test_data_1.mockCreateCropDto);
            expect(cropRepository.save).toHaveBeenCalled();
            (0, test_data_1.expectSuccessResponse)(result);
        });
        it('should validate farm exists', async () => {
            farmRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.create(test_data_1.mockCreateCropDto))
                .rejects.toThrow(common_1.NotFoundException);
            expect(farmRepository.findOne).toHaveBeenCalledWith({
                where: { id: test_data_1.mockCreateCropDto.farmId },
            });
        });
        it('should validate planted area constraints', async () => {
            await expect(service.create(test_data_1.mockCreateCropInvalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate harvest year is valid', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateCropDto,
                harvestYear: 1800,
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate planted area is positive', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateCropDto,
                plantedArea: -10,
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate culture type is not empty', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateCropDto,
                cultureType: '',
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate total planted area for farm and year', async () => {
            const existingCrops = [
                { plantedArea: 200 },
                { plantedArea: 100 },
            ];
            cropRepository.find = jest.fn().mockResolvedValue(existingCrops);
            await expect(service.create(test_data_1.mockCreateCropDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
    });
    describe('update', () => {
        beforeEach(() => {
            cropRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockCrop);
            farmRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockFarms[0]);
            cropRepository.find = jest.fn().mockResolvedValue([]);
        });
        it('should update an existing crop', async () => {
            const updateDto = { cultureType: 'Milho Safrinha' };
            const result = await service.update('crop-1', updateDto);
            expect(cropRepository.save).toHaveBeenCalled();
            (0, test_data_1.expectSuccessResponse)(result);
        });
        it('should throw NotFoundException when crop not found', async () => {
            cropRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.update('non-existent', { cultureType: 'Test' }))
                .rejects.toThrow(common_1.NotFoundException);
        });
        it('should validate area constraints on update', async () => {
            const invalidUpdate = {
                plantedArea: 600,
            };
            await expect(service.update('crop-1', invalidUpdate))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate farm exists on update', async () => {
            farmRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.update('crop-1', { farmId: 'non-existent' }))
                .rejects.toThrow(common_1.NotFoundException);
        });
    });
    describe('remove', () => {
        it('should remove an existing crop', async () => {
            cropRepository.findOne = jest.fn().mockResolvedValue(test_data_1.mockCrop);
            await service.remove('crop-1');
            expect(cropRepository.remove).toHaveBeenCalled();
        });
        it('should throw NotFoundException when crop not found', async () => {
            cropRepository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.remove('non-existent'))
                .rejects.toThrow(common_1.NotFoundException);
        });
    });
    describe('findByFarm', () => {
        it('should return crops by farm id', async () => {
            const result = await service.findByFarm('farm-1');
            expect(cropRepository.find).toHaveBeenCalledWith({
                where: { farmId: 'farm-1' },
                order: { createdAt: 'DESC', harvestYear: 'DESC' },
            });
            (0, test_data_1.expectSuccessResponse)(result);
        });
    });
    describe('validatePlantedArea', () => {
        beforeEach(() => {
            cropRepository.createQueryBuilder = jest.fn().mockReturnValue({
                where: jest.fn().mockReturnThis(),
                andWhere: jest.fn().mockReturnThis(),
                getMany: jest.fn().mockResolvedValue([]),
            });
        });
        it('should pass for valid planted area', () => {
            const farmId = 'farm-1';
            const newArea = 100;
            const harvestYear = 2024;
            const result = service['validatePlantedArea'](farmId, harvestYear, newArea);
            expect(result).toBe(true);
        });
        it('should fail when total area exceeds cultivable area', () => {
            const farmId = 'farm-1';
            const largeArea = 500;
            const harvestYear = 2024;
            const result = service['validatePlantedArea'](farmId, harvestYear, largeArea);
            expect(result).toBe(false);
        });
    });
});
//# sourceMappingURL=crops.service.spec.js.map