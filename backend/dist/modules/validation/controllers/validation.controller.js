"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const validation_service_1 = require("../services/validation.service");
let ValidationController = class ValidationController {
    constructor(validationService) {
        this.validationService = validationService;
    }
    async validateCpf(cpf) {
        if (!cpf) {
            throw new common_1.HttpException('CPF é obrigatório', common_1.HttpStatus.BAD_REQUEST);
        }
        return this.validationService.validateCpf(cpf);
    }
    async validateCnpj(cnpj) {
        if (!cnpj) {
            throw new common_1.HttpException('CNPJ é obrigatório', common_1.HttpStatus.BAD_REQUEST);
        }
        return this.validationService.validateCnpj(cnpj);
    }
};
exports.ValidationController = ValidationController;
__decorate([
    (0, common_1.Get)('cpf/:cpf'),
    (0, swagger_1.ApiOperation)({
        summary: 'Valida CPF',
        description: 'Valida um CPF usando algoritmos locais e retorna informações de formatação'
    }),
    (0, swagger_1.ApiParam)({
        name: 'cpf',
        description: 'CPF a ser validado (com ou sem formatação)',
        example: '12345678901'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'CPF validado com sucesso',
        schema: {
            type: 'object',
            properties: {
                valid: { type: 'boolean' },
                formatted: { type: 'string', example: '123.456.789-01' },
                error: { type: 'string' }
            }
        }
    }),
    __param(0, (0, common_1.Param)('cpf')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ValidationController.prototype, "validateCpf", null);
__decorate([
    (0, common_1.Get)('cnpj/:cnpj'),
    (0, swagger_1.ApiOperation)({
        summary: 'Valida CNPJ',
        description: 'Valida um CNPJ usando algoritmos locais e APIs externas para obter dados da empresa'
    }),
    (0, swagger_1.ApiParam)({
        name: 'cnpj',
        description: 'CNPJ a ser validado (com ou sem formatação)',
        example: '12345678000199'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'CNPJ validado com sucesso',
        schema: {
            type: 'object',
            properties: {
                valid: { type: 'boolean' },
                formatted: { type: 'string', example: '12.345.678/0001-99' },
                companyName: { type: 'string', example: 'Empresa Exemplo LTDA' },
                situation: { type: 'string', example: 'ATIVA' },
                type: { type: 'string', example: 'Sociedade Empresária Limitada' },
                error: { type: 'string' }
            }
        }
    }),
    __param(0, (0, common_1.Param)('cnpj')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ValidationController.prototype, "validateCnpj", null);
exports.ValidationController = ValidationController = __decorate([
    (0, swagger_1.ApiTags)('validation'),
    (0, common_1.Controller)('validation'),
    __metadata("design:paramtypes", [validation_service_1.ValidationService])
], ValidationController);
//# sourceMappingURL=validation.controller.js.map