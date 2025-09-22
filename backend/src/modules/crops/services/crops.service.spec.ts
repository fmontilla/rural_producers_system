import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CropsService } from './crops.service';
import { Crop } from '../entities/crop.entity';
import { Farm } from '../../farms/entities/farm.entity';
import { 
  mockCrops, 
  mockCrop, 
  mockFarms,
  mockCreateCropDto,
  mockCreateCropInvalidDto,
  createMockRepository,
  expectValidationError,
  expectSuccessResponse
} from '../../../test/mocks/test-data';

describe('CropsService', () => {
  let service: CropsService;
  let cropRepository: Repository<Crop>;
  let farmRepository: Repository<Farm>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CropsService,
        {
          provide: getRepositoryToken(Crop),
          useValue: createMockRepository(mockCrops),
        },
        {
          provide: getRepositoryToken(Farm),
          useValue: createMockRepository(mockFarms),
        },
      ],
    }).compile();

    service = module.get<CropsService>(CropsService);
    cropRepository = module.get<Repository<Crop>>(getRepositoryToken(Crop));
    farmRepository = module.get<Repository<Farm>>(getRepositoryToken(Farm));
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
      
      expectSuccessResponse(result);
      expect(result.data).toEqual(mockCrops);
      expect(result.total).toBe(mockCrops.length);
      expect(cropRepository.createQueryBuilder).toHaveBeenCalled();
    });

    it('should filter crops by culture type', async () => {
      const cultureType = 'Soja';
      await service.findAll({ cultureType });

      const queryBuilder = cropRepository.createQueryBuilder();
      expect(queryBuilder.andWhere).toHaveBeenCalledWith(
        'crop.cultureType ILIKE :cultureType',
        { cultureType: `%${cultureType}%` }
      );
    });

    it('should filter crops by harvest year', async () => {
      const harvestYear = 2024;
      await service.findAll({ harvestYear });

      const queryBuilder = cropRepository.createQueryBuilder();
      expect(queryBuilder.andWhere).toHaveBeenCalledWith(
        'crop.harvestYear = :harvestYear',
        { harvestYear }
      );
    });

    it('should filter crops by farm', async () => {
      const farmId = 'farm-1';
      await service.findAll({ farmId });

      const queryBuilder = cropRepository.createQueryBuilder();
      expect(queryBuilder.andWhere).toHaveBeenCalledWith(
        'crop.farmId = :farmId',
        { farmId }
      );
    });
  });

  describe('findOne', () => {
    it('should return a crop by id', async () => {
      const result = await service.findOne('crop-1');
      
      expectSuccessResponse(result, mockCrop);
      expect(cropRepository.findOne).toHaveBeenCalledWith({
        where: { id: 'crop-1' },
        relations: ['farm', 'farm.producer'],
      });
    });

    it('should throw NotFoundException when crop not found', async () => {
      cropRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.findOne('non-existent')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    beforeEach(() => {
      farmRepository.findOne = jest.fn().mockResolvedValue(mockFarms[0]);
      cropRepository.find = jest.fn().mockResolvedValue([]);
    });

    it('should create a new crop', async () => {
      const result = await service.create(mockCreateCropDto);
      
      expect(cropRepository.create).toHaveBeenCalledWith(mockCreateCropDto);
      expect(cropRepository.save).toHaveBeenCalled();
      expectSuccessResponse(result);
    });

    it('should validate farm exists', async () => {
      farmRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.create(mockCreateCropDto))
        .rejects.toThrow(NotFoundException);

      expect(farmRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockCreateCropDto.farmId },
      });
    });

    it('should validate planted area constraints', async () => {
      await expect(service.create(mockCreateCropInvalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate harvest year is valid', async () => {
      const invalidDto = {
        ...mockCreateCropDto,
        harvestYear: 1800,
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate planted area is positive', async () => {
      const invalidDto = {
        ...mockCreateCropDto,
        plantedArea: -10,
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate culture type is not empty', async () => {
      const invalidDto = {
        ...mockCreateCropDto,
        cultureType: '',
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate total planted area for farm and year', async () => {
      const existingCrops = [
        { plantedArea: 200 },
        { plantedArea: 100 },
      ];

      cropRepository.find = jest.fn().mockResolvedValue(existingCrops);

      await expect(service.create(mockCreateCropDto))
        .rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    beforeEach(() => {
      cropRepository.findOne = jest.fn().mockResolvedValue(mockCrop);
      farmRepository.findOne = jest.fn().mockResolvedValue(mockFarms[0]);
      cropRepository.find = jest.fn().mockResolvedValue([]);
    });

    it('should update an existing crop', async () => {
      const updateDto = { cultureType: 'Milho Safrinha' };
      const result = await service.update('crop-1', updateDto);

      expect(cropRepository.save).toHaveBeenCalled();
      expectSuccessResponse(result);
    });

    it('should throw NotFoundException when crop not found', async () => {
      cropRepository.findOne = jest.fn().mockResolvedValue(null);
      
      await expect(service.update('non-existent', { cultureType: 'Test' }))
        .rejects.toThrow(NotFoundException);
    });

    it('should validate area constraints on update', async () => {
      const invalidUpdate = {
        plantedArea: 600,
      };

      await expect(service.update('crop-1', invalidUpdate))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate farm exists on update', async () => {
      farmRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.update('crop-1', { farmId: 'non-existent' }))
        .rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove an existing crop', async () => {
      cropRepository.findOne = jest.fn().mockResolvedValue(mockCrop);

      await service.remove('crop-1');

      expect(cropRepository.remove).toHaveBeenCalled();
    });

    it('should throw NotFoundException when crop not found', async () => {
      cropRepository.findOne = jest.fn().mockResolvedValue(null);
      
      await expect(service.remove('non-existent'))
        .rejects.toThrow(NotFoundException);
    });
  });

  describe('findByFarm', () => {
    it('should return crops by farm id', async () => {
      const result = await service.findByFarm('farm-1');
      
      expect(cropRepository.find).toHaveBeenCalledWith({
        where: { farmId: 'farm-1' },
        order: { createdAt: 'DESC', harvestYear: 'DESC' },
      });
      expectSuccessResponse(result);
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
