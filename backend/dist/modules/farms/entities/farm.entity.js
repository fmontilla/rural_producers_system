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
exports.Farm = void 0;
const typeorm_1 = require("typeorm");
const producer_entity_1 = require("../../producers/entities/producer.entity");
const crop_entity_1 = require("../../crops/entities/crop.entity");
let Farm = class Farm {
};
exports.Farm = Farm;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Farm.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], Farm.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100 }),
    __metadata("design:type", String)
], Farm.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 2 }),
    __metadata("design:type", String)
], Farm.prototype, "state", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'total_area',
        type: 'decimal',
        precision: 10,
        scale: 2,
    }),
    __metadata("design:type", Number)
], Farm.prototype, "totalArea", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'cultivable_area',
        type: 'decimal',
        precision: 10,
        scale: 2,
    }),
    __metadata("design:type", Number)
], Farm.prototype, "cultivableArea", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'vegetation_area',
        type: 'decimal',
        precision: 10,
        scale: 2,
    }),
    __metadata("design:type", Number)
], Farm.prototype, "vegetationArea", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'producer_id' }),
    __metadata("design:type", String)
], Farm.prototype, "producerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => producer_entity_1.Producer, (producer) => producer.farms, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'producer_id' }),
    __metadata("design:type", producer_entity_1.Producer)
], Farm.prototype, "producer", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => crop_entity_1.Crop, (crop) => crop.farm, {
        cascade: true,
        eager: false,
    }),
    __metadata("design:type", Array)
], Farm.prototype, "crops", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Farm.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Farm.prototype, "updatedAt", void 0);
exports.Farm = Farm = __decorate([
    (0, typeorm_1.Entity)('farms'),
    (0, typeorm_1.Check)('area_validation', '"cultivable_area" + "vegetation_area" <= "total_area"')
], Farm);
//# sourceMappingURL=farm.entity.js.map