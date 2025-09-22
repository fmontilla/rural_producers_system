import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { FarmsService } from './farms.service';
import { Farm } from '../entities/farm.entity';
import { Producer } from '../../producers/entities/producer.entity';
import { 
  mockFarms, 
  mockFarm, 
  mockProducers,
  mockCreateFarmDto,
  mockCreateFarmInvalidDto,
  createMockRepository,
  expectValidationError,
  expectSuccessResponse
} from '../../../test/mocks/test-data';

describe('FarmsService', () => {
  let service: FarmsService;
  let farmRepository: Repository<Farm>;
  let producerRepository: Repository<Producer>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FarmsService,
        {
          provide: getRepositoryToken(Farm),
          useValue: createMockRepository(mockFarms),
        },
        {
          provide: getRepositoryToken(Producer),
          useValue: createMockRepository(mockProducers),
        },
      ],
    }).compile();

    service = module.get<FarmsService>(FarmsService);
    farmRepository = module.get<Repository<Farm>>(getRepositoryToken(Farm));
    producerRepository = module.get<Repository<Producer>>(getRepositoryToken(Producer));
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
      
      expectSuccessResponse(result);
      expect(result.data).toEqual(mockFarms);
      expect(result.total).toBe(mockFarms.length);
      expect(farmRepository.createQueryBuilder).toHaveBeenCalled();
    });

    it('should filter farms by search term', async () => {
      const searchTerm = 'Santa Rita';
      await service.findAll({ search: searchTerm });

      const queryBuilder = farmRepository.createQueryBuilder();
      expect(queryBuilder.where).toHaveBeenCalledWith(
        expect.stringContaining('ILIKE'),
        expect.objectContaining({ search: `%${searchTerm}%` })
      );
    });

    it('should filter farms by producer', async () => {
      const producerId = 'producer-1';
      await service.findAll({ producerId });

      const queryBuilder = farmRepository.createQueryBuilder();
      expect(queryBuilder.andWhere).toHaveBeenCalledWith(
        'farm.producerId = :producerId',
        { producerId }
      );
    });
  });

  describe('findOne', () => {
    it('should return a farm by id', async () => {
      const result = await service.findOne('farm-1');
      
      expectSuccessResponse(result, mockFarm);
      expect(farmRepository.findOne).toHaveBeenCalledWith({
        where: { id: 'farm-1' },
        relations: ['producer', 'crops'],
      });
    });

    it('should throw NotFoundException when farm not found', async () => {
      farmRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.findOne('non-existent')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    beforeEach(() => {
      producerRepository.findOne = jest.fn().mockResolvedValue(mockProducers[0]);
    });

    it('should create a new farm', async () => {
      const result = await service.create(mockCreateFarmDto);
      
      expect(farmRepository.create).toHaveBeenCalledWith(mockCreateFarmDto);
      expect(farmRepository.save).toHaveBeenCalled();
      expectSuccessResponse(result);
    });

    it('should validate producer exists', async () => {
      producerRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.create(mockCreateFarmDto))
        .rejects.toThrow(NotFoundException);
      
      expect(producerRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockCreateFarmDto.producerId },
      });
    });

    it('should validate area constraints', async () => {
      await expect(service.create(mockCreateFarmInvalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate required fields', async () => {
      const invalidDto = { ...mockCreateFarmDto };
      delete invalidDto.name;

      await expect(service.create(invalidDto as any))
        .rejects.toThrow();
    });

    it('should validate positive areas', async () => {
      const invalidDto = {
        ...mockCreateFarmDto,
        totalArea: -100,
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate state format', async () => {
      const invalidDto = {
        ...mockCreateFarmDto,
        state: 'INVALID',
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    beforeEach(() => {
      farmRepository.findOne = jest.fn().mockResolvedValue(mockFarm);
      producerRepository.findOne = jest.fn().mockResolvedValue(mockProducers[0]);
    });

    it('should update an existing farm', async () => {
      const updateDto = { name: 'Updated Farm Name' };
      const result = await service.update('farm-1', updateDto);

      expect(farmRepository.save).toHaveBeenCalled();
      expectSuccessResponse(result);
    });

    it('should throw NotFoundException when farm not found', async () => {
      farmRepository.findOne = jest.fn().mockResolvedValue(null);
      
      await expect(service.update('non-existent', { name: 'Test' }))
        .rejects.toThrow(NotFoundException);
    });

    it('should validate area constraints on update', async () => {
      const invalidUpdate = {
        totalArea: 100,
        cultivableArea: 80,
        vegetationArea: 30,
      };

      await expect(service.update('farm-1', invalidUpdate))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate producer exists on update', async () => {
      producerRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.update('farm-1', { producerId: 'non-existent' }))
        .rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove an existing farm', async () => {
      farmRepository.findOne = jest.fn().mockResolvedValue(mockFarm);

      await service.remove('farm-1');

      expect(farmRepository.remove).toHaveBeenCalled();
    });

    it('should throw NotFoundException when farm not found', async () => {
      farmRepository.findOne = jest.fn().mockResolvedValue(null);
      
      await expect(service.remove('non-existent'))
        .rejects.toThrow(NotFoundException);
    });

    it('should prevent deletion of farm with crops', async () => {
      const farmWithCrops = { ...mockFarm, crops: [{ id: 'crop-1' }] };
      farmRepository.findOne = jest.fn().mockResolvedValue(farmWithCrops);
      
      await expect(service.remove('farm-1'))
        .rejects.toThrow(BadRequestException);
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
      expectSuccessResponse(result);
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
        .toThrow(BadRequestException);
    });

    it('should fail for negative areas', () => {
      const invalidFarm = {
        totalArea: -100,
        cultivableArea: 50,
        vegetationArea: 30,
      };

      expect(() => service['validateAreaConstraints'](invalidFarm))
        .toThrow(BadRequestException);
    });
  });
});
