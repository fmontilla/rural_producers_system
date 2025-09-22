"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const axios_1 = require("@nestjs/axios");
const validation_service_1 = require("./services/validation.service");
const rxjs_1 = require("rxjs");
describe('ValidationService', () => {
    let service;
    let httpService;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                validation_service_1.ValidationService,
                {
                    provide: axios_1.HttpService,
                    useValue: {
                        get: jest.fn(),
                    },
                },
            ],
        }).compile();
        service = module.get(validation_service_1.ValidationService);
        httpService = module.get(axios_1.HttpService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('validateCpf', () => {
        it('should validate a correct CPF', async () => {
            const result = await service.validateCpf('11144477735');
            expect(result.valid).toBe(true);
            expect(result.formatted).toBe('111.444.777-35');
        });
        it('should reject an invalid CPF', async () => {
            const result = await service.validateCpf('12345678901');
            expect(result.valid).toBe(false);
            expect(result.error).toBeDefined();
        });
        it('should reject CPF with wrong length', async () => {
            const result = await service.validateCpf('123456789');
            expect(result.valid).toBe(false);
            expect(result.error).toBe('CPF deve ter 11 dígitos');
        });
        it('should reject CPF with all same digits', async () => {
            const result = await service.validateCpf('11111111111');
            expect(result.valid).toBe(false);
            expect(result.error).toBe('CPF inválido');
        });
    });
    describe('validateCnpj', () => {
        it('should validate a correct CNPJ locally', async () => {
            jest.spyOn(httpService, 'get').mockImplementation(() => {
                throw new Error('Network error');
            });
            const result = await service.validateCnpj('11222333000181');
            expect(result.valid).toBe(true);
            expect(result.formatted).toBe('11.222.333/0001-81');
        });
        it('should reject an invalid CNPJ', async () => {
            const result = await service.validateCnpj('12345678000199');
            expect(result.valid).toBe(false);
            expect(result.error).toBeDefined();
        });
        it('should reject CNPJ with wrong length', async () => {
            const result = await service.validateCnpj('123456789');
            expect(result.valid).toBe(false);
            expect(result.error).toBe('CNPJ deve ter 14 dígitos');
        });
        it('should reject CNPJ with all same digits', async () => {
            const result = await service.validateCnpj('11111111111111');
            expect(result.valid).toBe(false);
            expect(result.error).toBe('CNPJ inválido');
        });
        it('should fetch company data from external API', async () => {
            const mockResponse = {
                data: {
                    nome_fantasia: 'Empresa Teste',
                    razao_social: 'Empresa Teste LTDA',
                    descricao_situacao_cadastral: 'ATIVA',
                    natureza_juridica: 'Sociedade Limitada',
                },
                status: 200,
                statusText: 'OK',
                headers: {},
                config: {},
            };
            jest.spyOn(httpService, 'get').mockReturnValue((0, rxjs_1.of)(mockResponse));
            const result = await service.validateCnpj('11222333000181');
            expect(result.valid).toBe(true);
            expect(result.companyName).toBe('Empresa Teste');
            expect(result.situation).toBe('ATIVA');
            expect(result.type).toBe('Sociedade Limitada');
        });
    });
});
//# sourceMappingURL=validation.service.spec.js.map