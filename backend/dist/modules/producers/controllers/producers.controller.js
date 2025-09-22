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
exports.ProducersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const producers_service_1 = require("../services/producers.service");
const create_producer_dto_1 = require("../dto/create-producer.dto");
const update_producer_dto_1 = require("../dto/update-producer.dto");
let ProducersController = class ProducersController {
    constructor(producersService) {
        this.producersService = producersService;
    }
    create(createProducerDto) {
        return this.producersService.create(createProducerDto);
    }
    findAll(page, limit, search) {
        const pageNum = page ? parseInt(page, 10) : undefined;
        const limitNum = limit ? parseInt(limit, 10) : undefined;
        return this.producersService.findAll({ page: pageNum, limit: limitNum, search });
    }
    findOne(id) {
        return this.producersService.findOne(id);
    }
    update(id, updateProducerDto) {
        return this.producersService.update(id, updateProducerDto);
    }
    remove(id) {
        return this.producersService.remove(id);
    }
};
exports.ProducersController = ProducersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar um novo produtor rural' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Produtor criado com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_producer_dto_1.CreateProducerDto]),
    __metadata("design:returntype", void 0)
], ProducersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os produtores rurais' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de produtores retornada com sucesso.' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ProducersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar produtor por ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Produtor encontrado.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Produtor não encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProducersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar dados do produtor' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Produtor atualizado com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Produtor não encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_producer_dto_1.UpdateProducerDto]),
    __metadata("design:returntype", void 0)
], ProducersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover produtor' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Produtor removido com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Produtor não encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProducersController.prototype, "remove", null);
exports.ProducersController = ProducersController = __decorate([
    (0, swagger_1.ApiTags)('producers'),
    (0, common_1.Controller)('producers'),
    __metadata("design:paramtypes", [producers_service_1.ProducersService])
], ProducersController);
//# sourceMappingURL=producers.controller.js.map