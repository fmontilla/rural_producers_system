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
exports.Producer = void 0;
const typeorm_1 = require("typeorm");
const farm_entity_1 = require("../../farms/entities/farm.entity");
let Producer = class Producer {
};
exports.Producer = Producer;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Producer.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cpf_cnpj', unique: true, length: 14 }),
    __metadata("design:type", String)
], Producer.prototype, "cpfCnpj", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], Producer.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: true }),
    __metadata("design:type", String)
], Producer.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20, nullable: true }),
    __metadata("design:type", String)
], Producer.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['INDIVIDUAL', 'COMPANY'],
        default: 'INDIVIDUAL',
    }),
    __metadata("design:type", String)
], Producer.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => farm_entity_1.Farm, (farm) => farm.producer, {
        cascade: true,
        eager: false,
    }),
    __metadata("design:type", Array)
], Producer.prototype, "farms", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Producer.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Producer.prototype, "updatedAt", void 0);
exports.Producer = Producer = __decorate([
    (0, typeorm_1.Entity)('producers')
], Producer);
//# sourceMappingURL=producer.entity.js.map