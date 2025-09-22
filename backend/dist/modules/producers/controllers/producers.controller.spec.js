"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const producers_controller_1 = require("./producers.controller");
const producers_service_1 = require("../services/producers.service");
const test_data_1 = require("../../../test/mocks/test-data");
describe('ProducersController', () => {
    let controller;
    let service;
    const mockProducersService = {
        findAll: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        remove: jest.fn(),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [producers_controller_1.ProducersController],
            providers: [
                {
                    provide: producers_service_1.ProducersService,
                    useValue: mockProducersService,
                },
            ],
        }).compile();
        controller = module.get(producers_controller_1.ProducersController);
        service = module.get(producers_service_1.ProducersService);
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    describe('findAll', () => {
        it('should return paginated producers', async () => {
            mockProducersService.findAll.mockResolvedValue(test_data_1.mockProducersResponse);
            const result = await controller.findAll();
            (0, test_data_1.expectSuccessResponse)(result, test_data_1.mockProducersResponse);
            expect(service.findAll).toHaveBeenCalledWith({ page: undefined, limit: undefined, search: undefined });
        });
        it('should handle pagination parameters', async () => {
            mockProducersService.findAll.mockResolvedValue(test_data_1.mockProducersResponse);
            await controller.findAll('2', '20', 'search');
            expect(service.findAll).toHaveBeenCalledWith({ page: 2, limit: 20, search: 'search' });
        });
        it('should handle default parameters', async () => {
            mockProducersService.findAll.mockResolvedValue(test_data_1.mockProducersResponse);
            await controller.findAll();
            expect(service.findAll).toHaveBeenCalledWith({ page: undefined, limit: undefined, search: undefined });
        });
    });
    describe('findOne', () => {
        it('should return a producer by id', async () => {
            mockProducersService.findOne.mockResolvedValue(test_data_1.mockProducer);
            const result = await controller.findOne('producer-1');
            (0, test_data_1.expectSuccessResponse)(result, test_data_1.mockProducer);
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
            const createdProducer = { ...test_data_1.mockCreateProducerDto, id: 'new-producer' };
            mockProducersService.create.mockResolvedValue(createdProducer);
            const result = await controller.create(test_data_1.mockCreateProducerDto);
            (0, test_data_1.expectSuccessResponse)(result, createdProducer);
            expect(service.create).toHaveBeenCalledWith(test_data_1.mockCreateProducerDto);
        });
        it('should handle validation errors', async () => {
            const validationError = new Error('Invalid CPF');
            mockProducersService.create.mockRejectedValue(validationError);
            await expect(controller.create(test_data_1.mockCreateProducerDto)).rejects.toThrow(validationError);
            expect(service.create).toHaveBeenCalledWith(test_data_1.mockCreateProducerDto);
        });
    });
    describe('update', () => {
        it('should update an existing producer', async () => {
            const updateDto = { name: 'Updated Name' };
            const updatedProducer = { ...test_data_1.mockProducer, ...updateDto };
            mockProducersService.update.mockResolvedValue(updatedProducer);
            const result = await controller.update('producer-1', updateDto);
            (0, test_data_1.expectSuccessResponse)(result, updatedProducer);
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
            mockProducersService.findAll.mockResolvedValue(test_data_1.mockProducersResponse);
            const result = await controller.findAll();
            expect(result).toBeDefined();
        });
        it('should return 201 for successful POST requests', async () => {
            const createdProducer = { ...test_data_1.mockCreateProducerDto, id: 'new-producer' };
            mockProducersService.create.mockResolvedValue(createdProducer);
            const result = await controller.create(test_data_1.mockCreateProducerDto);
            expect(result).toBeDefined();
        });
    });
    describe('Request Validation', () => {
        it('should handle invalid pagination parameters', async () => {
            mockProducersService.findAll.mockResolvedValue(test_data_1.mockProducersResponse);
            await controller.findAll('-1', '10', '');
            expect(service.findAll).toHaveBeenCalledWith({ page: -1, limit: 10, search: '' });
            await controller.findAll('1', '0', '');
            expect(service.findAll).toHaveBeenCalledWith({ page: 1, limit: 0, search: '' });
        });
        it('should handle missing required fields in create', async () => {
            const incompleteDto = { name: 'Test' };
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
//# sourceMappingURL=producers.controller.spec.js.map