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
exports.Crop = void 0;
const typeorm_1 = require("typeorm");
const farm_entity_1 = require("../../farms/entities/farm.entity");
let Crop = class Crop {
};
exports.Crop = Crop;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Crop.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'harvest_year',
        type: 'int',
    }),
    __metadata("design:type", Number)
], Crop.prototype, "harvestYear", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'culture_type',
        length: 100,
    }),
    __metadata("design:type", String)
], Crop.prototype, "cultureType", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'planted_area',
        type: 'decimal',
        precision: 10,
        scale: 2,
    }),
    __metadata("design:type", Number)
], Crop.prototype, "plantedArea", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'planted_date',
        type: 'date',
        nullable: true,
    }),
    __metadata("design:type", Date)
], Crop.prototype, "plantedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'harvest_date',
        type: 'date',
        nullable: true,
    }),
    __metadata("design:type", Date)
], Crop.prototype, "harvestDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'decimal',
        precision: 10,
        scale: 2,
        nullable: true,
        comment: 'Produtividade estimada em toneladas'
    }),
    __metadata("design:type", Number)
], Crop.prototype, "productivity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'farm_id' }),
    __metadata("design:type", String)
], Crop.prototype, "farmId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => farm_entity_1.Farm, (farm) => farm.crops, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'farm_id' }),
    __metadata("design:type", farm_entity_1.Farm)
], Crop.prototype, "farm", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Crop.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Crop.prototype, "updatedAt", void 0);
exports.Crop = Crop = __decorate([
    (0, typeorm_1.Entity)('crops')
], Crop);
//# sourceMappingURL=crop.entity.js.map