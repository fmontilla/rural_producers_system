import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ProducersService } from './producers.service';
import { Producer } from '../entities/producer.entity';
import {
  mockProducers,
  mockProducer,
  mockCreateProducerDto,
  createMockRepository,
  expectSuccessResponse
} from '../../../test/mocks/test-data';

describe('ProducersService', () => {
  let service: ProducersService;
  let repository: Repository<Producer>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProducersService,
        {
          provide: getRepositoryToken(Producer),
          useValue: createMockRepository(mockProducers),
        },
      ],
    }).compile();

    service = module.get<ProducersService>(ProducersService);
    repository = module.get<Repository<Producer>>(getRepositoryToken(Producer));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated producers', async () => {
      repository.findAndCount = jest.fn().mockResolvedValue([mockProducers, mockProducers.length]);
      
      const result = await service.findAll();
      
      expectSuccessResponse(result);
      expect(result.data).toEqual(mockProducers);
      expect(result.total).toBe(mockProducers.length);
      expect(repository.findAndCount).toHaveBeenCalled();
    });

    it('should filter producers by search term', async () => {
      repository.findAndCount = jest.fn().mockResolvedValue([mockProducers, mockProducers.length]);

      const searchTerm = 'João';
      await service.findAll({ search: searchTerm });

      expect(repository.findAndCount).toHaveBeenCalledWith({
        where: expect.arrayContaining([
          expect.objectContaining({ name: expect.anything() }),
          expect.objectContaining({ cpfCnpj: expect.anything() })
        ]),
        take: 10,
        skip: 0,
        relations: ['farms'],
        order: { createdAt: 'DESC' },
      });
    });

    it('should apply pagination correctly', async () => {
      repository.findAndCount = jest.fn().mockResolvedValue([mockProducers, mockProducers.length]);

      const page = 2;
      const limit = 5;
      await service.findAll({ page, limit });

      expect(repository.findAndCount).toHaveBeenCalledWith({
        where: {},
        take: limit,
        skip: 5,
        relations: ['farms'],
        order: { createdAt: 'DESC' },
      });
    });
  });

  describe('findOne', () => {
    it('should return a producer by id', async () => {
      const result = await service.findOne('producer-1');
      
      expectSuccessResponse(result, mockProducer);
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: 'producer-1' },
        relations: ['farms', 'farms.crops'],
      });
    });

    it('should throw NotFoundException when producer not found', async () => {
      repository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.findOne('non-existent')).rejects.toThrow(NotFoundException);
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: 'non-existent' },
        relations: ['farms', 'farms.crops'],
      });
    });
  });

  describe('create', () => {
    beforeEach(() => {
      repository.findOne = jest.fn().mockResolvedValue(null);
    });

    it('should create a new producer', async () => {
      const result = await service.create(mockCreateProducerDto);

      expect(repository.create).toHaveBeenCalledWith(mockCreateProducerDto);
      expect(repository.save).toHaveBeenCalled();
      expectSuccessResponse(result);
    });

    it('should validate CPF/CNPJ uniqueness', async () => {
      repository.findOne = jest.fn().mockResolvedValue(mockProducer);

      await expect(service.create(mockCreateProducerDto))
        .rejects.toThrow(BadRequestException);
      
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { cpfCnpj: mockCreateProducerDto.cpfCnpj },
      });
    });

    it('should validate CPF format for individual producer', async () => {
      const invalidDto = {
        ...mockCreateProducerDto,
        cpfCnpj: '123',
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });

    it('should validate CNPJ format for company producer', async () => {
      const invalidDto = {
        ...mockCreateProducerDto,
        type: 'COMPANY' as any,
        cpfCnpj: '123',
      };

      await expect(service.create(invalidDto))
        .rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    beforeEach(() => {
      repository.findOne = jest.fn().mockResolvedValue(mockProducer);
    });

    it('should update an existing producer', async () => {
      const updateDto = { name: 'Updated Name' };
      const result = await service.update('producer-1', updateDto);

      expect(repository.save).toHaveBeenCalled();
      expectSuccessResponse(result);
    });

    it('should throw NotFoundException when producer not found', async () => {
      repository.findOne = jest.fn().mockResolvedValue(null);
      
      await expect(service.update('non-existent', { name: 'Test' }))
        .rejects.toThrow(NotFoundException);
    });

    it('should validate CPF/CNPJ uniqueness on update', async () => {
      const anotherProducer = { ...mockProducer, id: 'producer-2' };
      repository.findOne = jest.fn()
        .mockResolvedValueOnce(mockProducer)
        .mockResolvedValueOnce(anotherProducer);

      await expect(service.update('producer-1', { cpfCnpj: '98765432109' }))
        .rejects.toThrow(BadRequestException);
    });
  });

  describe('remove', () => {
    it('should remove an existing producer', async () => {
      repository.findOne = jest.fn().mockResolvedValue(mockProducer);

      await service.remove('producer-1');

      expect(repository.remove).toHaveBeenCalled();
    });

    it('should throw NotFoundException when producer not found', async () => {
      repository.findOne = jest.fn().mockResolvedValue(null);
      
      await expect(service.remove('non-existent'))
        .rejects.toThrow(NotFoundException);
    });

    it('should prevent deletion of producer with farms', async () => {
      const producerWithFarms = { ...mockProducer, farms: [{ id: 'farm-1' }] };
      repository.findOne = jest.fn().mockResolvedValue(producerWithFarms);
      
      await expect(service.remove('producer-1'))
        .rejects.toThrow(BadRequestException);
    });
  });


  describe('validateCpfCnpj', () => {
    it('should validate CPF correctly', () => {
      expect(() => service['validateCpfCnpj']('11144477735', 'INDIVIDUAL'))
        .not.toThrow();
      
      expect(() => service['validateCpfCnpj']('12345678901', 'INDIVIDUAL'))
        .toThrow(BadRequestException);
    });

    it('should validate CNPJ correctly', () => {
      expect(() => service['validateCpfCnpj']('11222333000181', 'COMPANY'))
        .not.toThrow();
      
      expect(() => service['validateCpfCnpj']('12345678000199', 'COMPANY'))
        .toThrow(BadRequestException);
    });

    it('should validate CPF length', () => {
      expect(() => service['validateCpfCnpj']('123', 'INDIVIDUAL'))
        .toThrow(BadRequestException);
    });

    it('should validate CNPJ length', () => {
      expect(() => service['validateCpfCnpj']('123', 'COMPANY'))
        .toThrow(BadRequestException);
    });
  });
});
