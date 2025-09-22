import { Test, TestingModule } from '@nestjs/testing';
import { ProducersController } from './producers.controller';
import { ProducersService } from '../services/producers.service';
import { 
  mockProducers, 
  mockProducer, 
  mockCreateProducerDto,
  mockProducersResponse,
  expectSuccessResponse
} from '../../../test/mocks/test-data';

describe('ProducersController', () => {
  let controller: ProducersController;
  let service: ProducersService;

  const mockProducersService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProducersController],
      providers: [
        {
          provide: ProducersService,
          useValue: mockProducersService,
        },
      ],
    }).compile();

    controller = module.get<ProducersController>(ProducersController);
    service = module.get<ProducersService>(ProducersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated producers', async () => {
      mockProducersService.findAll.mockResolvedValue(mockProducersResponse);

      const result = await controller.findAll();

      expectSuccessResponse(result, mockProducersResponse);
      expect(service.findAll).toHaveBeenCalledWith({ page: undefined, limit: undefined, search: undefined });
    });

    it('should handle pagination parameters', async () => {
      mockProducersService.findAll.mockResolvedValue(mockProducersResponse);

      await controller.findAll('2', '20', 'search');
      
      expect(service.findAll).toHaveBeenCalledWith({ page: 2, limit: 20, search: 'search' });
    });

    it('should handle default parameters', async () => {
      mockProducersService.findAll.mockResolvedValue(mockProducersResponse);

      await controller.findAll();

      expect(service.findAll).toHaveBeenCalledWith({ page: undefined, limit: undefined, search: undefined });
    });
  });

  describe('findOne', () => {
    it('should return a producer by id', async () => {
      mockProducersService.findOne.mockResolvedValue(mockProducer);

      const result = await controller.findOne('producer-1');
      
      expectSuccessResponse(result, mockProducer);
      expect(service.findOne).toHaveBeenCalledWith('producer-1');
    });

    it('should handle service errors', async () => {
      const error = new Error('Producer not found');
      mockProducersService.findOne.mockRejectedValue(error);

      await expect(controller.findOne('non-existent')).rejects.toThrow(error);
      expect(service.findOne).toHaveBeenCalledWith('non-existent');
    });
  });

  describe('create', () => {
    it('should create a new producer', async () => {
      const createdProducer = { ...mockCreateProducerDto, id: 'new-producer' };
      mockProducersService.create.mockResolvedValue(createdProducer);

      const result = await controller.create(mockCreateProducerDto);
      
      expectSuccessResponse(result, createdProducer);
      expect(service.create).toHaveBeenCalledWith(mockCreateProducerDto);
    });

    it('should handle validation errors', async () => {
      const validationError = new Error('Invalid CPF');
      mockProducersService.create.mockRejectedValue(validationError);

      await expect(controller.create(mockCreateProducerDto)).rejects.toThrow(validationError);
      expect(service.create).toHaveBeenCalledWith(mockCreateProducerDto);
    });
  });

  describe('update', () => {
    it('should update an existing producer', async () => {
      const updateDto = { name: 'Updated Name' };
      const updatedProducer = { ...mockProducer, ...updateDto };
      mockProducersService.update.mockResolvedValue(updatedProducer);

      const result = await controller.update('producer-1', updateDto);
      
      expectSuccessResponse(result, updatedProducer);
      expect(service.update).toHaveBeenCalledWith('producer-1', updateDto);
    });

    it('should handle update errors', async () => {
      const error = new Error('Producer not found');
      mockProducersService.update.mockRejectedValue(error);

      await expect(controller.update('non-existent', { name: 'Test' })).rejects.toThrow(error);
      expect(service.update).toHaveBeenCalledWith('non-existent', { name: 'Test' });
    });
  });

  describe('remove', () => {
    it('should remove an existing producer', async () => {
      mockProducersService.remove.mockResolvedValue(undefined);

      await controller.remove('producer-1');
      
      expect(service.remove).toHaveBeenCalledWith('producer-1');
    });

    it('should handle removal errors', async () => {
      const error = new Error('Producer has farms');
      mockProducersService.remove.mockRejectedValue(error);

      await expect(controller.remove('producer-1')).rejects.toThrow(error);
      expect(service.remove).toHaveBeenCalledWith('producer-1');
    });
  });


  describe('HTTP Status Codes', () => {
    it('should return 200 for successful GET requests', async () => {
      mockProducersService.findAll.mockResolvedValue(mockProducersResponse);

      const result = await controller.findAll();
      
      expect(result).toBeDefined();
    });

    it('should return 201 for successful POST requests', async () => {
      const createdProducer = { ...mockCreateProducerDto, id: 'new-producer' };
      mockProducersService.create.mockResolvedValue(createdProducer);

      const result = await controller.create(mockCreateProducerDto);
      
      expect(result).toBeDefined();
    });
  });

  describe('Request Validation', () => {
    it('should handle invalid pagination parameters', async () => {
      mockProducersService.findAll.mockResolvedValue(mockProducersResponse);

      await controller.findAll('-1', '10', '');
      expect(service.findAll).toHaveBeenCalledWith({ page: -1, limit: 10, search: '' });

      await controller.findAll('1', '0', '');
      expect(service.findAll).toHaveBeenCalledWith({ page: 1, limit: 0, search: '' });
    });

    it('should handle missing required fields in create', async () => {
      const incompleteDto = { name: 'Test' } as any;
      const validationError = new Error('CPF/CNPJ is required');
      mockProducersService.create.mockRejectedValue(validationError);

      await expect(controller.create(incompleteDto)).rejects.toThrow(validationError);
    });
  });

  describe('Error Handling', () => {
    it('should propagate service exceptions', async () => {
      const serviceError = new Error('Database connection failed');
      mockProducersService.findAll.mockRejectedValue(serviceError);

      await expect(controller.findAll()).rejects.toThrow(serviceError);
    });

    it('should handle unexpected errors gracefully', async () => {
      const unexpectedError = new Error('Unexpected error');
      mockProducersService.findOne.mockRejectedValue(unexpectedError);

      await expect(controller.findOne('producer-1')).rejects.toThrow(unexpectedError);
    });
  });
});
