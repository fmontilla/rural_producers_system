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
exports.CropsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const crops_service_1 = require("../services/crops.service");
const create_crop_dto_1 = require("../dto/create-crop.dto");
const update_crop_dto_1 = require("../dto/update-crop.dto");
let CropsController = class CropsController {
    constructor(cropsService) {
        this.cropsService = cropsService;
    }
    create(createCropDto) {
        return this.cropsService.create(createCropDto);
    }
    findAll(page, limit, search, farmId, harvestYear, cultureType) {
        return this.cropsService.findAll({
            page,
            limit,
            search,
            farmId,
            harvestYear: harvestYear ? Number(harvestYear) : undefined,
            cultureType
        });
    }
    async getStatistics() {
        const [cultureStats, yearStats, totalProductivity] = await Promise.all([
            this.cropsService.getCultureStatistics(),
            this.cropsService.getHarvestYearStatistics(),
            this.cropsService.getTotalProductivity(),
        ]);
        return {
            cultureStatistics: cultureStats,
            harvestYearStatistics: yearStats,
            totalProductivity,
        };
    }
    findByFarm(farmId) {
        return this.cropsService.findByFarm(farmId);
    }
    findByHarvestYear(year) {
        return this.cropsService.findByHarvestYear(Number(year));
    }
    findOne(id) {
        return this.cropsService.findOne(id);
    }
    update(id, updateCropDto) {
        return this.cropsService.update(id, updateCropDto);
    }
    remove(id) {
        return this.cropsService.remove(id);
    }
};
exports.CropsController = CropsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Registrar uma nova cultura/safra' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Cultura registrada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou área excede limite.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Fazenda não encontrada.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_crop_dto_1.CreateCropDto]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as culturas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de culturas retornada com sucesso.' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, description: 'Número da página' }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, description: 'Itens por página' }),
    (0, swagger_1.ApiQuery)({ name: 'search', required: false, description: 'Buscar por tipo de cultura' }),
    (0, swagger_1.ApiQuery)({ name: 'farmId', required: false, description: 'Filtrar por fazenda' }),
    (0, swagger_1.ApiQuery)({ name: 'harvestYear', required: false, description: 'Filtrar por ano da safra' }),
    (0, swagger_1.ApiQuery)({ name: 'cultureType', required: false, description: 'Filtrar por tipo de cultura' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __param(3, (0, common_1.Query)('farmId')),
    __param(4, (0, common_1.Query)('harvestYear')),
    __param(5, (0, common_1.Query)('cultureType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String, String, Number, String]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('statistics'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter estatísticas das culturas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Estatísticas das culturas.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CropsController.prototype, "getStatistics", null);
__decorate([
    (0, common_1.Get)('by-farm/:farmId'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar culturas de uma fazenda específica' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Culturas da fazenda listadas.' }),
    __param(0, (0, common_1.Param)('farmId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "findByFarm", null);
__decorate([
    (0, common_1.Get)('by-year/:year'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar culturas de um ano específico' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Culturas do ano listadas.' }),
    __param(0, (0, common_1.Param)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "findByHarvestYear", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar cultura por ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Cultura encontrada.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cultura não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar dados da cultura' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Cultura atualizada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou área excede limite.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cultura ou fazenda não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_crop_dto_1.UpdateCropDto]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover registro de cultura' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Cultura removida com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cultura não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CropsController.prototype, "remove", null);
exports.CropsController = CropsController = __decorate([
    (0, swagger_1.ApiTags)('crops'),
    (0, common_1.Controller)('crops'),
    __metadata("design:paramtypes", [crops_service_1.CropsService])
], CropsController);
//# sourceMappingURL=crops.controller.js.map