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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dashboard_service_1 = require("../services/dashboard.service");
let DashboardController = class DashboardController {
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    getDashboard() {
        return this.dashboardService.getDashboardStatistics();
    }
    getRecentActivity() {
        return this.dashboardService.getRecentActivity();
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Obter dados completos do dashboard',
        description: 'Retorna todas as estatísticas consolidadas para o dashboard principal'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Dados do dashboard retornados com sucesso.',
        schema: {
            type: 'object',
            properties: {
                summary: {
                    type: 'object',
                    properties: {
                        totalProducers: { type: 'number', example: 10 },
                        totalFarms: { type: 'number', example: 25 },
                        totalHectares: { type: 'number', example: 5000 },
                        totalProductivity: { type: 'number', example: 15000 },
                    }
                },
                landUse: {
                    type: 'object',
                    properties: {
                        totalArea: { type: 'number', example: 5000 },
                        cultivableArea: { type: 'number', example: 4000 },
                        vegetationArea: { type: 'number', example: 1000 },
                        cultivablePercentage: { type: 'number', example: 80 },
                        vegetationPercentage: { type: 'number', example: 20 },
                    }
                },
                distributions: {
                    type: 'object',
                    properties: {
                        farmsByState: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    label: { type: 'string', example: 'SP' },
                                    value: { type: 'number', example: 15 },
                                    percentage: { type: 'number', example: 60 },
                                }
                            }
                        },
                        cultureTypes: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    label: { type: 'string', example: 'Soja' },
                                    value: { type: 'number', example: 10 },
                                    totalArea: { type: 'number', example: 500 },
                                    percentage: { type: 'number', example: 50 },
                                }
                            }
                        },
                        landUseChart: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    label: { type: 'string', example: 'Área Agricultável' },
                                    value: { type: 'number', example: 4000 },
                                    percentage: { type: 'number', example: 80 },
                                }
                            }
                        }
                    }
                }
            }
        }
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('activity'),
    (0, swagger_1.ApiOperation)({
        summary: 'Obter atividade recente',
        description: 'Retorna as últimas atividades registradas no sistema'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Atividade recente retornada com sucesso.'
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getRecentActivity", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('dashboard'),
    (0, common_1.Controller)('dashboard'),
    __metadata("design:paramtypes", [dashboard_service_1.DashboardService])
], DashboardController);
//# sourceMappingURL=dashboard.controller.js.map