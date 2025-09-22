"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CropsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const crop_entity_1 = require("./entities/crop.entity");
const farm_entity_1 = require("../farms/entities/farm.entity");
const crops_controller_1 = require("./controllers/crops.controller");
const crops_service_1 = require("./services/crops.service");
let CropsModule = class CropsModule {
};
exports.CropsModule = CropsModule;
exports.CropsModule = CropsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([crop_entity_1.Crop, farm_entity_1.Farm])],
        controllers: [crops_controller_1.CropsController],
        providers: [crops_service_1.CropsService],
        exports: [crops_service_1.CropsService],
    })
], CropsModule);
//# sourceMappingURL=crops.module.js.map