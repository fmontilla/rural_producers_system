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
exports.FarmsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const farms_service_1 = require("../services/farms.service");
const create_farm_dto_1 = require("../dto/create-farm.dto");
const update_farm_dto_1 = require("../dto/update-farm.dto");
let FarmsController = class FarmsController {
    constructor(farmsService) {
        this.farmsService = farmsService;
    }
    create(createFarmDto) {
        return this.farmsService.create(createFarmDto);
    }
    findAll(page, limit, search, producerId) {
        return this.farmsService.findAll({ page, limit, search, producerId });
    }
    async getStatistics() {
        const [totalFarms, totalHectares, areaStats, farmsByState] = await Promise.all([
            this.farmsService.getTotalFarmsCount(),
            this.farmsService.getTotalHectares(),
            this.farmsService.getAreaStatistics(),
            this.farmsService.getFarmsByState(),
        ]);
        return {
            totalFarms,
            totalHectares,
            areaStatistics: areaStats,
            farmsByState,
        };
    }
    findByProducer(producerId) {
        return this.farmsService.findByProducer(producerId);
    }
    findOne(id) {
        return this.farmsService.findOne(id);
    }
    update(id, updateFarmDto) {
        return this.farmsService.update(id, updateFarmDto);
    }
    remove(id) {
        return this.farmsService.remove(id);
    }
};
exports.FarmsController = FarmsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar uma nova fazenda/propriedade' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Fazenda criada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou área inválida.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Produtor não encontrado.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_farm_dto_1.CreateFarmDto]),
    __metadata("design:returntype", void 0)
], FarmsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as fazendas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de fazendas retornada com sucesso.' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, description: 'Número da página' }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, description: 'Itens por página' }),
    (0, swagger_1.ApiQuery)({ name: 'search', required: false, description: 'Buscar por nome, cidade ou estado' }),
    (0, swagger_1.ApiQuery)({ name: 'producerId', required: false, description: 'Filtrar por produtor' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __param(3, (0, common_1.Query)('producerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String, String]),
    __metadata("design:returntype", void 0)
], FarmsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('statistics'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter estatísticas das fazendas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Estatísticas das fazendas.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FarmsController.prototype, "getStatistics", null);
__decorate([
    (0, common_1.Get)('by-producer/:producerId'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar fazendas de um produtor específico' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Fazendas do produtor listadas.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Produtor não encontrado.' }),
    __param(0, (0, common_1.Param)('producerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FarmsController.prototype, "findByProducer", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar fazenda por ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Fazenda encontrada.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Fazenda não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FarmsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar dados da fazenda' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Fazenda atualizada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou área inválida.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Fazenda ou produtor não encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_farm_dto_1.UpdateFarmDto]),
    __metadata("design:returntype", void 0)
], FarmsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover fazenda' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Fazenda removida com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Fazenda não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FarmsController.prototype, "remove", null);
exports.FarmsController = FarmsController = __decorate([
    (0, swagger_1.ApiTags)('farms'),
    (0, common_1.Controller)('farms'),
    __metadata("design:paramtypes", [farms_service_1.FarmsService])
], FarmsController);
//# sourceMappingURL=farms.controller.js.map