"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("@nestjs/common");
const producers_service_1 = require("./producers.service");
const producer_entity_1 = require("../entities/producer.entity");
const test_data_1 = require("../../../test/mocks/test-data");
describe('ProducersService', () => {
    let service;
    let repository;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                producers_service_1.ProducersService,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(producer_entity_1.Producer),
                    useValue: (0, test_data_1.createMockRepository)(test_data_1.mockProducers),
                },
            ],
        }).compile();
        service = module.get(producers_service_1.ProducersService);
        repository = module.get((0, typeorm_1.getRepositoryToken)(producer_entity_1.Producer));
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('findAll', () => {
        it('should return paginated producers', async () => {
            repository.findAndCount = jest.fn().mockResolvedValue([test_data_1.mockProducers, test_data_1.mockProducers.length]);
            const result = await service.findAll();
            (0, test_data_1.expectSuccessResponse)(result);
            expect(result.data).toEqual(test_data_1.mockProducers);
            expect(result.total).toBe(test_data_1.mockProducers.length);
            expect(repository.findAndCount).toHaveBeenCalled();
        });
        it('should filter producers by search term', async () => {
            repository.findAndCount = jest.fn().mockResolvedValue([test_data_1.mockProducers, test_data_1.mockProducers.length]);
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
            repository.findAndCount = jest.fn().mockResolvedValue([test_data_1.mockProducers, test_data_1.mockProducers.length]);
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
            (0, test_data_1.expectSuccessResponse)(result, test_data_1.mockProducer);
            expect(repository.findOne).toHaveBeenCalledWith({
                where: { id: 'producer-1' },
                relations: ['farms', 'farms.crops'],
            });
        });
        it('should throw NotFoundException when producer not found', async () => {
            repository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.findOne('non-existent')).rejects.toThrow(common_1.NotFoundException);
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
            const result = await service.create(test_data_1.mockCreateProducerDto);
            expect(repository.create).toHaveBeenCalledWith(test_data_1.mockCreateProducerDto);
            expect(repository.save).toHaveBeenCalled();
            (0, test_data_1.expectSuccessResponse)(result);
        });
        it('should validate CPF/CNPJ uniqueness', async () => {
            repository.findOne = jest.fn().mockResolvedValue(test_data_1.mockProducer);
            await expect(service.create(test_data_1.mockCreateProducerDto))
                .rejects.toThrow(common_1.BadRequestException);
            expect(repository.findOne).toHaveBeenCalledWith({
                where: { cpfCnpj: test_data_1.mockCreateProducerDto.cpfCnpj },
            });
        });
        it('should validate CPF format for individual producer', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateProducerDto,
                cpfCnpj: '123',
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
        it('should validate CNPJ format for company producer', async () => {
            const invalidDto = {
                ...test_data_1.mockCreateProducerDto,
                type: 'COMPANY',
                cpfCnpj: '123',
            };
            await expect(service.create(invalidDto))
                .rejects.toThrow(common_1.BadRequestException);
        });
    });
    describe('update', () => {
        beforeEach(() => {
            repository.findOne = jest.fn().mockResolvedValue(test_data_1.mockProducer);
        });
        it('should update an existing producer', async () => {
            const updateDto = { name: 'Updated Name' };
            const result = await service.update('producer-1', updateDto);
            expect(repository.save).toHaveBeenCalled();
            (0, test_data_1.expectSuccessResponse)(result);
        });
        it('should throw NotFoundException when producer not found', async () => {
            repository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.update('non-existent', { name: 'Test' }))
                .rejects.toThrow(common_1.NotFoundException);
        });
        it('should validate CPF/CNPJ uniqueness on update', async () => {
            const anotherProducer = { ...test_data_1.mockProducer, id: 'producer-2' };
            repository.findOne = jest.fn()
                .mockResolvedValueOnce(test_data_1.mockProducer)
                .mockResolvedValueOnce(anotherProducer);
            await expect(service.update('producer-1', { cpfCnpj: '98765432109' }))
                .rejects.toThrow(common_1.BadRequestException);
        });
    });
    describe('remove', () => {
        it('should remove an existing producer', async () => {
            repository.findOne = jest.fn().mockResolvedValue(test_data_1.mockProducer);
            await service.remove('producer-1');
            expect(repository.remove).toHaveBeenCalled();
        });
        it('should throw NotFoundException when producer not found', async () => {
            repository.findOne = jest.fn().mockResolvedValue(null);
            await expect(service.remove('non-existent'))
                .rejects.toThrow(common_1.NotFoundException);
        });
        it('should prevent deletion of producer with farms', async () => {
            const producerWithFarms = { ...test_data_1.mockProducer, farms: [{ id: 'farm-1' }] };
            repository.findOne = jest.fn().mockResolvedValue(producerWithFarms);
            await expect(service.remove('producer-1'))
                .rejects.toThrow(common_1.BadRequestException);
        });
    });
    describe('validateCpfCnpj', () => {
        it('should validate CPF correctly', () => {
            expect(() => service['validateCpfCnpj']('11144477735', 'INDIVIDUAL'))
                .not.toThrow();
            expect(() => service['validateCpfCnpj']('12345678901', 'INDIVIDUAL'))
                .toThrow(common_1.BadRequestException);
        });
        it('should validate CNPJ correctly', () => {
            expect(() => service['validateCpfCnpj']('11222333000181', 'COMPANY'))
                .not.toThrow();
            expect(() => service['validateCpfCnpj']('12345678000199', 'COMPANY'))
                .toThrow(common_1.BadRequestException);
        });
        it('should validate CPF length', () => {
            expect(() => service['validateCpfCnpj']('123', 'INDIVIDUAL'))
                .toThrow(common_1.BadRequestException);
        });
        it('should validate CNPJ length', () => {
            expect(() => service['validateCpfCnpj']('123', 'COMPANY'))
                .toThrow(common_1.BadRequestException);
        });
    });
});
//# sourceMappingURL=producers.service.spec.js.map